/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import angular from '@analogjs/vite-plugin-angular';
import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
import { mergeConfig, type ViteUserConfig } from 'vitest/config';

// Use source entry points even when built dependencies exist in dist/.
process.env['NX_TSCONFIG_PATH'] = `${import.meta.dirname}/tsconfig.json`;

export function defineVitestConfig(config: ViteUserConfig): ViteUserConfig {
  // Create separate plugin instances for each library's Vite root.
  return mergeConfig(
    {
      plugins: [angular(), nxViteTsPaths()],
      test: {
        pool: 'forks',
        watch: false,
        globals: true,
        environment: 'jsdom',
        setupFiles: [`${import.meta.dirname}/testing/setup-vitest.ts`],
        include: ['**/*.spec.ts'],
      },
    },
    config
  );
}
