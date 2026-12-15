/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { Config, I18nModule, provideDefaultConfig } from '@spartacus/core';
import { SpinnerModule } from '@spartacus/storefront';
import { ConfiguratorMessageConfig } from '../config/configurator-message.config';
import { defaultConfiguratorMessageConfig } from '../config/default-configurator-message.config';
import { ConfiguratorUpdateMessageComponent } from './configurator-update-message.component';

/**
 * @deprecated since 221121.24 - Use `ConfiguratorFormModule` global message handling
 * instead. The `ConfiguratorUpdateMessage` CMS component can be removed from page templates.
 */
@NgModule({
  imports: [
    CommonModule,
    SpinnerModule,
    I18nModule,
    ConfiguratorUpdateMessageComponent,
  ],
  providers: [
    provideDefaultConfig({
      cmsComponents: {
        ConfiguratorUpdateMessage: {
          component: ConfiguratorUpdateMessageComponent,
        },
      },
    }),
    provideDefaultConfig(defaultConfiguratorMessageConfig),
    { provide: ConfiguratorMessageConfig, useExisting: Config },
  ],
  exports: [ConfiguratorUpdateMessageComponent],
})
export class ConfiguratorUpdateMessageModule {}
