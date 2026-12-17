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
  const libRoot = config.root ?? process.cwd();
  // Create separate plugin instances for each library's Vite root.
  return mergeConfig(
    {
      plugins: [
        angular({
          tsconfig: `${libRoot}/tsconfig.spec.json`,
          // Report TypeScript and Angular template diagnostics as test failures.
          // The plugin defaults this to `true`, which silently skips type checking.
          disableTypeChecking: false,
        }),
        nxViteTsPaths(),
      ],
      resolve: {
        alias: {
          '@spartacus/core/testing/mock-feature-toggles': `${import.meta.dirname}/core-libs/core/src/features-config/feature-toggles/testing/index.ts`,
          '@spartacus/core/testing/process-reducers': `${import.meta.dirname}/core-libs/core/src/process/store/reducers/index.ts`,
          '@spartacus/core/testing/mock-url-pipe': `${import.meta.dirname}/core-libs/core/src/routing/configurable-routes/url-translation/testing/mock-url.pipe.ts`,
          '@spartacus/storefront/testing/mock-feature-directive': `${import.meta.dirname}/core-libs/storefront/shared/test/mock-feature-directive.ts`,
          '@spartacus/storefront/testing/mock-feature-level-directive': `${import.meta.dirname}/core-libs/storefront/shared/test/mock-feature-level-directive.ts`,
          'core-libs/core/src/features-config/feature-toggles/testing': `${import.meta.dirname}/core-libs/core/src/features-config/feature-toggles/testing/index.ts`,
          'core-libs/core/src/occ/adapters/user/unit-test.helper': `${import.meta.dirname}/core-libs/core/src/occ/adapters/user/unit-test.helper.ts`,
          'core-libs/core/src/routing/configurable-routes/url-translation/testing/mock-url.pipe': `${import.meta.dirname}/core-libs/core/src/routing/configurable-routes/url-translation/testing/mock-url.pipe.ts`,
          'core-libs/core/src/routing/configurable-routes/url-translation/testing/url-testing.module': `${import.meta.dirname}/core-libs/core/src/routing/configurable-routes/url-translation/testing/url-testing.module.ts`,
          'core-libs/storefront/cms-components/misc/icon/testing/icon-testing.module': `${import.meta.dirname}/core-libs/storefront/cms-components/misc/icon/testing/icon-testing.module.ts`,
          'core-libs/storefront/shared/test/mock-feature-directive': `${import.meta.dirname}/core-libs/storefront/shared/test/mock-feature-directive.ts`,
          'core-libs/storefront/shared/test/mock-window-ref': `${import.meta.dirname}/core-libs/storefront/shared/test/mock-window-ref.ts`,
        },
      },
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
