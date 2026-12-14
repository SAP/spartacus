/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { _CdkPrivateStyleLoader } from '@angular/cdk/private';
import { OverlayContainer } from '@angular/cdk/overlay';
import { Provider } from '@angular/core';
import { ConfiguratorCdkOverlayContainer } from './configurator-cdk-overlay-container';
import { ConfiguratorCdkPrivateStyleLoader } from './configurator-cdk-private-style-loader';

/**
 * CDK overlay providers for {@link ConfiguratorAttributeDropDownComponent}.
 *
 * `CdkConnectedOverlay` creates overlays with the host component injector, so these
 * replace root CDK services only for the attribute drop-down without storefront wiring.
 * Overlay base styles must be present in `product-configurator.css`
 * (`@include cdk.overlay()`).
 */
export const CONFIGURATOR_CDK_OVERLAY_PROVIDERS: Provider[] = [
  {
    provide: _CdkPrivateStyleLoader,
    useClass: ConfiguratorCdkPrivateStyleLoader,
  },
  {
    provide: OverlayContainer,
    useClass: ConfiguratorCdkOverlayContainer,
  },
];
