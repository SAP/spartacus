/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { _CdkPrivateStyleLoader } from '@angular/cdk/private';
import { Injectable, Type } from '@angular/core';

/**
 * Returns whether CDK's internal overlay structural-style component is `loader`.
 *
 * @param loader Loader type passed to {@link _CdkPrivateStyleLoader.load}.
 */
function isCdkOverlayStyleLoader(loader: Type<unknown>): boolean {
  const styles = (loader as { ɵcmp?: { styles?: readonly string[] } }).ɵcmp
    ?.styles;

  return (
    styles?.some((style) => style.includes('.cdk-overlay-container')) ?? false
  );
}

/**
 * Skips runtime injection of CDK overlay base styles when they are already in
 * `product-configurator.css` (`@include cdk.overlay()`).
 */
@Injectable()
export class ConfiguratorCdkPrivateStyleLoader extends _CdkPrivateStyleLoader {
  override load(loader: Type<unknown>): void {
    if (isCdkOverlayStyleLoader(loader)) {
      return;
    }

    super.load(loader);
  }
}
