/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { defineVitestConfig } from '../../vitest.base.config.mts';

export default defineVitestConfig({
  root: import.meta.dirname,
  test: {
    typecheck: {
      tsconfig: `${import.meta.dirname}/tsconfig.spec.json`,
    },
    coverage: {
      enabled: true,
      provider: 'v8',
      reporter: ['text-summary', 'html', 'lcov'],
      include: ['**/*.ts'],
      reportsDirectory: `${import.meta.dirname}/../../coverage/s4om`,
      exclude: [
        '**/public_api.ts',
        '**/index.ts',
        '**/*.module.ts',
        '**/*.spec.ts',
        '*/setup-jest.ts',
        '*/default-*.ts',
        '*/feature-name.ts',
        '../../testing/setup-test.ts',
        '**/schematics/**',
        '**/assets/**',
      ],
      thresholds: {
        statements: 90,
        lines: 90,
        branches: 75,
        functions: 90,
      },
    },
    reporters: [
      'default',
      [
        'junit',
        {
          outputFile: `${import.meta.dirname}/../../unit-tests-reports/unit-test-s4om.xml`,
        },
      ],
    ],
  },
});
