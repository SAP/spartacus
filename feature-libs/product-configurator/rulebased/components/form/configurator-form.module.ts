/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { NgSelectModule } from '@ng-select/ng-select';
import { Config, I18nModule, provideDefaultConfig } from '@spartacus/core';
import { ConfiguratorMessageConfig } from '../config/configurator-message.config';
import { defaultConfiguratorMessageConfig } from '../config/default-configurator-message.config';
import { ConfiguratorGroupModule } from '../group/configurator-group.module';
import { ConfiguratorFormComponent } from './configurator-form.component';

@NgModule({
  imports: [
    CommonModule,
    I18nModule,
    NgSelectModule,
    ConfiguratorGroupModule,
    ConfiguratorFormComponent,
  ],
  providers: [
    provideDefaultConfig(defaultConfiguratorMessageConfig),
    { provide: ConfiguratorMessageConfig, useExisting: Config },
    provideDefaultConfig({
      cmsComponents: {
        ConfiguratorForm: {
          component: ConfiguratorFormComponent,
        },
      },
    }),
  ],
  exports: [ConfiguratorFormComponent],
})
export class ConfiguratorFormModule {}
