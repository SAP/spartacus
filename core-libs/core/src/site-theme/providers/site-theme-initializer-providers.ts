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
import { SiteThemeInitializer } from '../services/site-theme-initializer';

export function initializeTheme(): () => void {
  const siteThemeInitializer = inject(SiteThemeInitializer);
  return () => {
    siteThemeInitializer.initialize();
  };
}

export const siteThemeInitializerProviders: (
  Provider | EnvironmentProviders
)[] = [provideAppInitializer(() => initializeTheme()())];
