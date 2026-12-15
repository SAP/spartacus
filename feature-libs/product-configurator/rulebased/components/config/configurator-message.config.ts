/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ProductConfiguratorMessageConfig {
  updateConfigurationMessage?: {
    /**
     * Milliseconds to wait after a background update starts before the update
     * banner is shown. The banner appears only if the update is still in progress
     * when this delay elapses.
     */
    waitingTime?: number;
    /**
     * Milliseconds to wait after a background update finishes before the update
     * banner is hidden.
     */
    hideWaitingTime?: number;
  };
}

export abstract class ConfiguratorMessageConfig {
  productConfigurator?: ProductConfiguratorMessageConfig;
}
