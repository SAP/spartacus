/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { Injectable } from '@angular/core';
import { OverlayContainer } from '@angular/cdk/overlay';

/**
 * CDK {@link OverlayContainer} that does not inject overlay base styles at runtime.
 *
 * Base overlay styles are bundled in `product-configurator.css` via
 * `@include cdk.overlay()` in the configurator drop-down overlay stylesheet.
 */
@Injectable()
export class ConfiguratorCdkOverlayContainer extends OverlayContainer {
  protected override _loadStyles(): void {
    // Intentionally empty — styles are loaded from the product-configurator CSS bundle.
  }
}
