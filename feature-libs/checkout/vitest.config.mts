/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { defineVitestConfig } from '../../vitest.base.config.mts';

const root = `${import.meta.dirname}/../..`;

export default defineVitestConfig({
  root: import.meta.dirname,
  resolve: {
    alias: {
      '@spartacus/storefront/testing/icon-testing-module': `${root}/core-libs/storefront/cms-components/misc/icon/testing/icon-testing.module.ts`,
    },
  },
  test: {
    typecheck: {
      tsconfig: `${import.meta.dirname}/tsconfig.spec.json`,
    },
    coverage: {
      enabled: true,
      provider: 'v8',
      reporter: ['text-summary', 'html', 'lcov'],
      reportsDirectory: `${import.meta.dirname}/../../coverage/checkout`,
      exclude: ['**/public_api.ts', '**/index.ts', '**/*.module.ts'],
      thresholds: {
        statements: 85,
        lines: 85,
        branches: 65,
        functions: 85,
      },
    },
    reporters: [
      'default',
      [
        'junit',
        {
          outputFile: `${import.meta.dirname}/../../unit-tests-reports/unit-test-checkout.xml`,
        },
      ],
    ],
  },
});
