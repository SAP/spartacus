/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ProductConfiguratorMessageConfig {
  updateConfigurationMessage?: {
    /**
     * Debounce delay, in milliseconds, between the start of a background
     * configuration update and the moment the "update in progress" banner
     * becomes visible.
     *
     * The banner is intentionally not shown immediately: most updates complete
     * within a few hundred milliseconds, and flashing a banner for every quick
     * update would be distracting. Instead, when an update starts, a timer of
     * `waitingTime` is armed, and the banner is shown only if the update is
     * still in progress once the timer elapses. Updates that finish before then
     * never show the banner at all.
     *
     * Once there are no more pending changes the banner is hidden immediately,
     * so this value only governs the show delay, never the hide behavior.
     */
    waitingTime?: number;
  };
}

export abstract class ConfiguratorMessageConfig {
  productConfigurator?: ProductConfiguratorMessageConfig;
}
