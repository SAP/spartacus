/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { CommonModule } from '@angular/common';
import {
  inject,
  ModuleWithProviders,
  NgModule,
  Optional,
  provideAppInitializer,
  Type,
} from '@angular/core';
import { MODULE_INITIALIZER } from '@spartacus/core';
import { OutletDirective } from './outlet.directive';
import { OutletPosition } from './outlet.model';
import {
  PROVIDE_OUTLET_OPTIONS,
  ProvideOutletOptions,
} from './outlet.providers';
import { OutletService } from './outlet.service';

/**
 * @private
 */
export function registerOutletsFactory(
  providedOutletOptions: ProvideOutletOptions[],
  outletService: OutletService<Type<any>>
): () => void {
  const result = () => {
    (providedOutletOptions ?? []).forEach((options) => {
      outletService.add(
        options.id,
        options.component,
        options.position ?? OutletPosition.AFTER
      );
    });
  };
  return result;
}

@NgModule({
  imports: [CommonModule, OutletDirective],
  exports: [OutletDirective],
})
export class OutletModule {
  static forRoot(): ModuleWithProviders<OutletModule> {
    return {
      ngModule: OutletModule,
      providers: [
        provideAppInitializer(() =>
          registerOutletsFactory(
            inject(PROVIDE_OUTLET_OPTIONS, {
              optional: true,
            }) as unknown as ProvideOutletOptions[],
            inject(OutletService)
          )()
        ),
      ],
    };
  }

  static forChild(): ModuleWithProviders<OutletModule> {
    return {
      ngModule: OutletModule,
      providers: [
        {
          provide: MODULE_INITIALIZER,
          useFactory: registerOutletsFactory,
          deps: [[new Optional(), PROVIDE_OUTLET_OPTIONS], OutletService],
          multi: true,
        },
      ],
    };
  }
}
