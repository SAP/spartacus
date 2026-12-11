/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  EnvironmentProviders,
  inject,
  provideAppInitializer,
  Provider,
} from '@angular/core';
import { lastValueFrom } from 'rxjs';
import { ConfigInitializerService } from '../../config/config-initializer/config-initializer.service';
import { i18nextBackendProviders } from './i18next-backend/i18next-backend.providers';
import { I18nextInitializer } from './i18next-initializer';

export const i18nextProviders: (Provider | EnvironmentProviders)[] = [
  provideAppInitializer(() => {
    const configInitializerService = inject(ConfigInitializerService);
    const i18nextInitializer = inject(I18nextInitializer);
    return lastValueFrom(configInitializerService.getStable('i18n')).then(() =>
      i18nextInitializer.initialize()
    );
  }),

  ...i18nextBackendProviders,
];
