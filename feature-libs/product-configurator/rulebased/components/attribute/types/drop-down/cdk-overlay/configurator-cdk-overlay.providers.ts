/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { _CdkPrivateStyleLoader } from '@angular/cdk/private';
import { Provider } from '@angular/core';
import { ConfiguratorCdkPrivateStyleLoader } from './configurator-cdk-private-style-loader';

/**
 * CDK overlay providers for {@link ConfiguratorAttributeDropDownComponent}.
 *
 * `CdkConnectedOverlay` creates overlays with the host component injector, so this
 * replaces the root CDK style loader only for the attribute drop-down. Both overlay
 * style-loading paths (`OverlayContainer._loadStyles()` and `createOverlayRef()`)
 * resolve `_CdkPrivateStyleLoader` from this injector, so overriding it is sufficient
 * to suppress runtime injection of the overlay base styles.
 *
 * Overlay base styles must be present in `product-configurator.css`
 * (`@include cdk.overlay()`).
 */
export const CONFIGURATOR_CDK_OVERLAY_PROVIDERS: Provider[] = [
  {
    provide: _CdkPrivateStyleLoader,
    useClass: ConfiguratorCdkPrivateStyleLoader,
  },
];
