/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  APP_BOOTSTRAP_LISTENER,
  ComponentRef,
  ModuleWithProviders,
  NgModule,
  inject,
} from '@angular/core';
import { FeatureDirective } from './directives/feature.directive';
import { provideDefaultFeatureToggles } from './feature-toggles';
import { defaultFeatureToggles } from './feature-toggles/config/feature-toggles';
import { populateFeatureTogglesToFeaturesConfig } from './feature-toggles/populate-feature-toggles-to-features-config';
import { FeatureStylesService } from './services/feature-styles.service';

@NgModule({
  imports: [FeatureDirective],
  exports: [FeatureDirective],
})
export class FeaturesConfigModule {
  static forRoot(): ModuleWithProviders<FeaturesConfigModule> {
    return {
      ngModule: FeaturesConfigModule,
      providers: [
        provideDefaultFeatureToggles(defaultFeatureToggles),
        ...populateFeatureTogglesToFeaturesConfig, // for backward compatibility with the deprecated FeaturesConfig
        {
          provide: APP_BOOTSTRAP_LISTENER,
          multi: true,
          useFactory: (): ((compRef: ComponentRef<any>) => void) => {
            const featureStylesService = inject(FeatureStylesService);
            return (compRef: ComponentRef<any>) =>
              featureStylesService.init(compRef);
          },
        },
      ],
    };
  }
}
