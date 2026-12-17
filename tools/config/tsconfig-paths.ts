/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Purpose of this script is to check/set correctly all required paths in `compilerOptions.paths` property in all our `tsconfig` files.
 * Use after adding new library or new entry point, or moving libraries in file system.
 *
 * This script is based on number of assumptions:
 * - libraries live in `core-libs`, `feature-libs`, `integration-libs` and `projects` directories (not in subdirectories!)
 * - libraries have all dependencies specified in their `package.json`
 * - all dependencies to other spartacus libs are peerDependencies
 * - script is run from the root project directory `ts-node ./tools/tsconfig-paths/index.ts`
 * - each entry point have it's own `ng-package.json` file
 * - we have `prettier:fix` script for formatting files
 * - libraries have `tsconfig.lib.json` files for configuration
 * - libraries have `tsconfig.schematics.json` files for schematics configuration
 * - all entry points are `.ts` files
 */

import { assign, parse, stringify } from 'comment-json';
import fs from 'fs';
import { globSync } from 'glob';
import path from 'path';
import { SPARTACUS_SCHEMATICS, SPARTACUS_SCOPE } from './const';
import {
  Library,
  ProgramOptions,
  Repository,
  error,
  logUpdatedFile,
  reportProgress,
  success,
} from './index';
import { chalk } from '../chalk';

/**
 * Root `tsconfig.spec.json` is the base config of all vitest `tsconfig.spec.json` files.
 * It is only used for type checking specs. It lives in the repository root, so it is never
 * part of a published package (libraries are published from `dist/<lib>`).
 */
const VITEST_SPEC_TSCONFIG = 'tsconfig.spec.json';

/**
 * Test-only path aliases imported by vitest specs. They are added to the root
 * `tsconfig.spec.json` only, and never to the root `tsconfig.json`.
 * Targets are relative to the repository root (`baseUrl`).
 * Keep in sync with `resolve.alias` in `vitest.base.config.mts` and the libraries' `vitest.config.mts`.
 */
const VITEST_TEST_PATHS: Record<string, string[]> = {
  '@spartacus/core/occ/testing': [
    'core-libs/core/src/occ/adapters/user/unit-test.helper.ts',
  ],
  '@spartacus/core/process/store/reducers': [
    'core-libs/core/src/process/store/reducers/index.ts',
  ],
  '@spartacus/core/routing/testing': [
    'core-libs/core/src/routing/configurable-routes/url-translation/testing/mock-url.pipe.ts',
  ],
  '@spartacus/core/testing/client-auth-reducers': [
    'core-libs/core/src/auth/client-auth/store/reducers/index.ts',
  ],
  '@spartacus/core/testing/i18n': ['core-libs/core/src/i18n/testing/index.ts'],
  '@spartacus/core/testing/mock-feature-toggles': [
    'core-libs/core/src/features-config/feature-toggles/testing/index.ts',
  ],
  '@spartacus/core/testing/mock-occ-endpoints': [
    'core-libs/core/src/occ/adapters/user/unit-test.helper.ts',
  ],
  '@spartacus/core/testing/mock-url-pipe': [
    'core-libs/core/src/routing/configurable-routes/url-translation/testing/mock-url.pipe.ts',
  ],
  '@spartacus/core/testing/process-reducers': [
    'core-libs/core/src/process/store/reducers/index.ts',
  ],
  '@spartacus/core/testing/url-testing': [
    'core-libs/core/src/routing/configurable-routes/url-translation/testing/url-testing.module.ts',
  ],
  '@spartacus/core/testing/user-reducers': [
    'core-libs/core/src/user/store/reducers/index.ts',
  ],
  '@spartacus/storefront/keyboard-focus/testing': [
    'core-libs/storefront/layout/a11y/keyboard-focus/focus-testing.module.ts',
  ],
  '@spartacus/storefront/testing': [
    'core-libs/storefront/shared/test/index.ts',
  ],
  '@spartacus/storefront/testing/icon-testing-module': [
    'core-libs/storefront/cms-components/misc/icon/testing/icon-testing.module.ts',
  ],
  '@spartacus/storefront/testing/mock-feature-directive': [
    'core-libs/storefront/shared/test/mock-feature-directive.ts',
  ],
  '@spartacus/storefront/testing/mock-feature-level-directive': [
    'core-libs/storefront/shared/test/mock-feature-level-directive.ts',
  ],
};
function readTsConfigFile(path: string): any {
  return parse(fs.readFileSync(path, 'utf-8'));
}

function setCompilerOptionsPaths(tsconfigPath: string, paths: Object) {
  const tsConfigContent = readTsConfigFile(tsconfigPath);
  assign(tsConfigContent.compilerOptions, { paths });
  fs.writeFileSync(tsconfigPath, stringify(tsConfigContent, null, 2));
}

function joinPaths(...parts: string[]) {
  return path.join(...parts).replace(/\\/g, '/');
}

interface LibraryWithSpartacusDeps extends Library {
  /**
   * All spartacus packages that this library depend on.
   */
  spartacusDependencies: string[];
}

/**
 * Checks and updates tsconfig files across repository.
 */
export function manageTsConfigs(
  repository: Repository,
  options: ProgramOptions
) {
  const libraries: Record<string, LibraryWithSpartacusDeps> = Object.values(
    repository
  )
    .map((lib) => {
      return {
        ...lib,
        spartacusDependencies: Object.keys(lib.peerDependencies ?? {}).filter(
          (dep) => dep.startsWith(`${SPARTACUS_SCOPE}/`)
        ),
      };
    })
    .reduce((acc: Record<string, LibraryWithSpartacusDeps>, lib) => {
      acc[lib.name] = lib;
      return acc;
    }, {});

  handleTestConfigs(libraries, options);
  handleLibConfigs(libraries, options);
  handleRootConfigs(libraries, options);
  handleAppConfigs(libraries, options);
}

/**
 * Compare target paths with current paths and reports extra or missing entries.
 *
 * @param targetPaths paths that should be in the file
 * @param tsConfigPath path to targeted config
 * @param silent set to tru if you don't want to output errors (eg. in fix mode)
 *
 * @returns true when there were some errors
 */
function comparePathsConfigs(
  targetPaths: Record<string, string[]>,
  tsConfigPath: string,
  silent = false
): boolean {
  const tsConfig = readTsConfigFile(tsConfigPath);
  const currentPaths: Record<string, string[]> =
    tsConfig?.compilerOptions?.paths ?? {};
  const errors: string[] = [];
  Object.keys(currentPaths).forEach((key) => {
    if (typeof targetPaths[key] === 'undefined') {
      errors.push(
        `Key ${chalk.bold(key)} should not be present in ${chalk.bold(
          `compilerOptions.paths`
        )}.`
      );
    }
  });
  Object.entries(targetPaths).forEach(([key, value]) => {
    if (typeof currentPaths[key] === 'undefined') {
      errors.push(
        `Property ${chalk.bold(
          `"${key}": ["${value[0]}"]`
        )} is missing in ${chalk.bold('compilerOptions.paths')}.`
      );
    } else if (value[0] !== currentPaths[key][0]) {
      errors.push(
        `Key ${chalk.bold(key)} should have value ${chalk.bold(
          `[${value[0]}]`
        )} in ${chalk.bold('compilerOptions.paths')}.`
      );
    }
  });
  if (!silent && errors.length > 0) {
    error(tsConfigPath, errors, [
      `This can be automatically fixed by running \`${chalk.bold(
        `npm run config:update`
      )}\`.`,
    ]);
  }
  return errors.length > 0;
}

/**
 * Compares paths and reports errors or updates configs.
 *
 * @returns true when there were some errors
 */
function handleConfigUpdate(
  targetPaths: any,
  file: string,
  options: ProgramOptions
): boolean {
  const errorsPresent = comparePathsConfigs(targetPaths, file, options.fix);
  if (errorsPresent && options.fix) {
    setCompilerOptionsPaths(file, targetPaths);
    logUpdatedFile(file);
  }
  return errorsPresent;
}

/**
 * When library have its own schematics ts config (tsconfig.schematics.json exists) and have
 * schematics as peerDependency we add path to `@spartacus/schematics` lib.
 */
function handleTestConfigs(
  libraries: Record<string, LibraryWithSpartacusDeps>,
  options: ProgramOptions
): void {
  if (options.fix) {
    reportProgress('Updating test tsconfig json files');
  } else {
    reportProgress('Checking test tsconfig json files');
  }
  let showAllGood = true;

  const entryPoints = Object.values(libraries)
    .filter((lib) => lib.name !== SPARTACUS_SCHEMATICS)
    .reduce(
      (acc, curr) => {
        curr.entryPoints.forEach((entryPoint) => {
          // We need relative paths, which is why we are adding `../..`
          acc[entryPoint.entryPoint] = [
            joinPaths(
              '../..',
              curr.directory,
              entryPoint.directory,
              entryPoint.entryFile
            ),
          ];
        });
        return acc;
      },
      { [SPARTACUS_SCHEMATICS]: ['../../core-libs/schematics/index'] } as {
        [key: string]: [string];
      }
    );

  Object.values(libraries).forEach((library) => {
    if (library.name === SPARTACUS_SCHEMATICS) {
      return;
    }

    const tsConfigPaths =
      library.name === `@spartacus/setup`
        ? 'core-libs/setup/tsconfig.spec.json'
        : `${library.directory}/tsconfig.schematics.json`;

    const hadErrors = updateTestTsConfig(tsConfigPaths, entryPoints, options);
    if (hadErrors) {
      showAllGood = false;
    }
  });

  if (showAllGood) {
    success();
  }
}

function updateTestTsConfig(
  path: string,
  entryPoints: Record<string, string[]>,
  options: ProgramOptions
): boolean {
  const schematicsTsConfigPaths = globSync(path);
  if (!schematicsTsConfigPaths.length) {
    return false;
  }

  return handleConfigUpdate(entryPoints, schematicsTsConfigPaths[0], options);
}

/**
 * Adds paths to spartacus dependencies in `tsconfig.lib.json` and `tsconfig.schematics.json` files.
 * We grab all spartacus dependencies and add for all of them all entry points.
 */
function handleLibConfigs(
  libraries: Record<string, LibraryWithSpartacusDeps>,
  options: ProgramOptions
): void {
  if (options.fix) {
    reportProgress('Updating tsconfig.lib.json files');
  } else {
    reportProgress('Checking tsconfig.lib.json files');
  }
  let showAllGood = true;
  Object.values(libraries).forEach((library) => {
    const libraryTsConfigPaths = globSync(
      `${library.directory}/tsconfig.lib.json`
    );
    if (libraryTsConfigPaths.length) {
      // Collect all spartacus dependencies for this lib (also dependencies of dependencies)
      let previousSize = 0;
      const dependencies = new Set(library.spartacusDependencies);
      // We collect the dependencies till we have keep adding.
      while (dependencies.size !== previousSize) {
        previousSize = dependencies.size;
        const subDependencies = new Set<string>();
        dependencies.forEach((dependency) => {
          libraries[dependency].spartacusDependencies.forEach(
            (subDependency) => {
              subDependencies.add(subDependency);
            }
          );
        });
        subDependencies.forEach((subDependency) => {
          dependencies.add(subDependency);
        });
      }
      const dependenciesEntryPoints = Array.from(dependencies)
        // @spartacus/schematics library should be used only in `tsconfig.schematics.json` file.
        .filter((dependency) => dependency !== SPARTACUS_SCHEMATICS)
        .map((library) => libraries[library])
        .reduce((entryPoints, dependency) => {
          const dependencyEntryPoints = dependency.entryPoints.reduce(
            (acc, entry) => {
              return {
                ...acc,
                // In tsconfig.lib.json files we reference built paths. eg. `@spartacus/storefront`: ['dist/storefront/public_api']
                [entry.entryPoint]: [
                  joinPaths('dist', dependency.distDir, entry.directory),
                ],
              };
            },
            {}
          );
          return { ...entryPoints, ...dependencyEntryPoints };
        }, {});
      const hadErrors = handleConfigUpdate(
        dependenciesEntryPoints,
        libraryTsConfigPaths[0],
        options
      );
      if (hadErrors) {
        showAllGood = false;
      }
    }
  });
  if (showAllGood) {
    success();
  }
}

/**
 * Add paths to all libraries and all their entry points to root `tsconfig.json`, `tsconfig.compodoc.json`
 * and `tsconfig.spec.json` files.
 */
function handleRootConfigs(
  libraries: Record<string, LibraryWithSpartacusDeps>,
  options: ProgramOptions
): void {
  if (options.fix) {
    reportProgress('Updating root tsconfig files');
  } else {
    reportProgress('Checking root tsconfig files');
  }
  let showAllGood = true;
  const entryPoints = Object.values(libraries).reduce(
    (acc, curr) => {
      curr.entryPoints.forEach((entryPoint) => {
        acc[entryPoint.entryPoint] = [
          // We reference source files entry points in these configs. E.g. `core-libs/storefront/public_api`
          joinPaths(curr.directory, entryPoint.directory, entryPoint.entryFile),
        ];
      });
      return acc;
    },
    { [SPARTACUS_SCHEMATICS]: ['core-libs/schematics/index'] } as {
      [key: string]: [string];
    }
  );

  const hadErrors = handleConfigUpdate(entryPoints, 'tsconfig.json', options);
  const hadErrorsCompodoc = handleConfigUpdate(
    entryPoints,
    'tsconfig.compodoc.json',
    options
  );
  // `paths` is replaced (not merged) when overridden, so the spec base config needs
  // the whole root map plus the test-only aliases.
  const hadErrorsSpec = handleConfigUpdate(
    { ...entryPoints, ...VITEST_TEST_PATHS },
    VITEST_SPEC_TSCONFIG,
    options
  );
  if (hadErrors || hadErrorsCompodoc || hadErrorsSpec) {
    showAllGood = false;
  }
  if (showAllGood) {
    success();
  }
}

function handleAppConfigs(
  libraries: Record<string, LibraryWithSpartacusDeps>,
  options: ProgramOptions
): void {
  if (options.fix) {
    reportProgress('Updating app tsconfig files');
  } else {
    reportProgress('Checking app tsconfig files');
  }
  let showAllGood = true;
  // Add paths to `projects/storefrontapp/tsconfig.app.prod.json` config.
  const appEntryPoints = Object.values(libraries)
    .filter((lib) => lib.name !== SPARTACUS_SCHEMATICS)
    .reduce(
      (acc, curr) => {
        curr.entryPoints.forEach((entryPoint) => {
          acc[entryPoint.entryPoint] = [
            joinPaths('dist', curr.distDir, entryPoint.directory),
          ];
        });
        return acc;
      },
      {} as { [key: string]: [string] }
    );

  const hadErrorsApp = handleConfigUpdate(
    appEntryPoints,
    'projects/storefrontapp/tsconfig.app.prod.json',
    options
  );

  if (hadErrorsApp) {
    showAllGood = false;
  }
  if (showAllGood) {
    success();
  }
}
