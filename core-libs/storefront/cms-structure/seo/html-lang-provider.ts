/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  EnvironmentProviders,
  inject,
  provideAppInitializer,
} from '@angular/core';
import { LanguageService, WindowRef } from '@spartacus/core';

export const htmlLangProvider: EnvironmentProviders = provideAppInitializer(
  () => setHtmlLangAttribute(inject(WindowRef), inject(LanguageService))()
);

/**
 * Sets active language in <html lang="">
 */
export function setHtmlLangAttribute(
  winRef: WindowRef,
  languageService: LanguageService
): () => void {
  const result = () => {
    languageService.getActive().subscribe((lang) => {
      winRef.document.documentElement.lang = lang.replace(/_/g, '-');
    });
  };
  return result;
}
