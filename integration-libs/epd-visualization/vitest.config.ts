/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { nxViteTsPaths } from '@nx/vite/plugins/nx-tsconfig-paths.plugin';
import { defineConfig } from 'vitest/config';
import angular from '@analogjs/vite-plugin-angular';

export default defineConfig({
  root: import.meta.dirname,
  plugins: [angular(), nxViteTsPaths()],
  resolve: {
    alias: {
      // Resolve this library's entry points to source. Let nxViteTsPaths
      // resolve core and storefront consistently with dependent libraries.
      '@spartacus/epd-visualization/root': `${import.meta.dirname}/root/public_api.ts`,
      '@spartacus/epd-visualization/core': `${import.meta.dirname}/core/public_api.ts`,
      '@spartacus/epd-visualization/components': `${import.meta.dirname}/components/public_api.ts`,
      '@spartacus/epd-visualization/epd-visualization-api': `${import.meta.dirname}/epd-visualization-api/public_api.ts`,
    },
  },
  test: {
    pool: 'forks',
    watch: false,
    globals: true,
    environment: 'jsdom',
    restoreMocks: true,
    setupFiles: ['../../testing/setup-vitest.ts'],
    include: ['**/*.spec.ts'],
    typecheck: {
      tsconfig: `${import.meta.dirname}/tsconfig.spec.json`,
    },
    coverage: {
      provider: 'v8',
      reporter: ['lcov', 'text-summary'],
      reportsDirectory: `${import.meta.dirname}/../../coverage/epd-visualization`,
      exclude: [
        '**/*.spec.ts',
        '**/public_api.ts',
        '**/index.ts',
        '**/*.module.ts',
        '**/vitest.config.ts',
        '**/assets/**',
        '**/testing/**',
        '**/schematics/**',
        '../../testing/setup-test.ts',
      ],
      thresholds: {
        statements: 80,
        lines: 80,
        branches: 70,
        functions: 80,
      },
    },
    reporters: [
      'default',
      [
        'junit',
        {
          outputFile: `${import.meta.dirname}/../../unit-tests-reports/unit-test-epd-visualization.xml`,
        },
      ],
    ],
  },
});
