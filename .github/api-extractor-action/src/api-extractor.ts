/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import * as core from '@actions/core';
import * as exec from '@actions/exec';
import { ExecOptions } from '@actions/exec';
import * as glob from '@actions/glob';
import * as io from '@actions/io';
import * as fs from 'fs';
import * as path from 'path';
import { BASE_BRANCH_DIR, BUILD_DIR } from './const.js';

export enum Status {
  Unknown = 'unknown',
  Success = 'success',
  Failed = 'failed',
}

type UnknownStatus = {
  status: Status.Unknown;
};

type SuccessStatus = {
  status: Status.Success;
};

export type FailedStatus = {
  status: Status.Failed;
  errors: string[];
};

type BranchStatus = UnknownStatus | SuccessStatus | FailedStatus;

export interface EntryPointStatus {
  name: string;
  file: string;
  base: BranchStatus;
  head: BranchStatus;
}

export interface EntryPoints {
  [entryPoint: string]: EntryPointStatus;
}

/**
 * Run api-extractor on directory
 *
 * @param entryPointDir Directory with entry point to analyze
 *
 * @returns Array with exit code and errors array as a second element
 */
async function analyzeEntryPoint(
  entryPointDir: string
): Promise<[number, string[]]> {
  let errors: string[] = [];
  const options: ExecOptions = {
    ignoreReturnCode: true,
    delay: 1000,
  };
  options.listeners = {
    errline: (line) => {
      errors.push(line);
    },
  };
  const exitCode = await exec.exec(
    'sh',
    ['./.github/api-extractor-action/api-extractor.sh', entryPointDir],
    options
  );
  return [
    exitCode,
    errors.filter((line: string) => line.startsWith('ERROR: ')),
  ];
}

/**
 * Initialized new empty entry point in the passed object.
 *
 * @param entryPoints Object with entry points to mutate
 * @param name Name of the entry point
 * @param newName New name of the entry point in package.json
 */
function addEntryPoint(
  entryPoints: EntryPoints,
  name: string,
  newName: string
): void {
  if (!entryPoints[name]) {
    entryPoints[name] = {
      name: name,
      head: { status: Status.Unknown },
      base: { status: Status.Unknown },
      file: `${newName.split('/')[1]}.api.md`,
    };
  }
}

/**
 * Get the directory for the package.json file.
 *
 * @param path Path to package.json file
 *
 * @returns directory of the package.json file
 */
function getDirectoryOfPackageJson(path: string): string {
  return path.substring(0, path.length - `/package.json`.length);
}

/**
 * Copies api-extractor config to provided directory
 *
 * @param targetDir Directory to copy config to
 */
async function copyApiExtractorConfig(targetDir: string): Promise<void> {
  const globber = await glob.create(
    '.github/api-extractor-action/api-extractor.json',
    {}
  );
  const configs = await globber.glob();
  if (configs.length) {
    const apiExtractorConfigPath = (await globber.glob())[0];
    await io.cp(apiExtractorConfigPath, targetDir);
  } else {
    throw new Error('Could not find api-extractor.json config');
  }
}

/**
 * Updates name in package.json, so it doesn't have more than 1 `/`.
 *
 * ng-packagr v20+ no longer emits a `"name"` field in secondary entry-point
 * package.json files. When `name` is absent we synthesize it from the directory
 * path (e.g. `dist/asm/core/` → `@spartacus/asm/core`), which always matches
 * the convention used by all named top-level packages.
 *
 * @param packageJsonPath Path to `package.json` file
 * @param distRoot Absolute path to the dist root (used to derive the name when
 *   the package has no `"name"` field)
 *
 * @returns object with name and the newName
 */
function updateNameInPackageJson(
  packageJsonPath: string,
  distRoot: string
): {
  name: string;
  newName: string;
} {
  const packageContent = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));
  // ng-packagr v20+ dropped the "name" field from secondary entry-point packages.
  // Derive it from the directory path so sub-entries are still analyzed.
  let name: string = packageContent.name;
  if (!name) {
    name =
      '@spartacus/' + path.relative(distRoot, path.dirname(packageJsonPath));
    core.debug(
      `Package at ${packageJsonPath} has no "name" field — derived name: ${name}`
    );
  }
  const newName = name.replace(/\//g, '_').replace(/\_/, '/');
  fs.writeFileSync(
    packageJsonPath,
    JSON.stringify({ ...packageContent, name: newName }, undefined, 2)
  );
  return {
    name,
    newName,
  };
}

/**
 * Patches the mainEntryPointFilePath in the copied api-extractor.json to point
 * at the actual bundled .d.ts for this entry point.
 *
 * Since ng-packagr v20, `public_api.d.ts` is no longer emitted. Each entry
 * point's package.json now carries a `typings` field pointing to the correct
 * bundled declaration file (e.g. `types/spartacus-core.d.ts`). We read that
 * path and write it into the api-extractor config so the tool can find the API.
 *
 * @param packageJsonPath Path to the entry-point's package.json
 * @param apiExtractorConfigPath Path to the api-extractor.json that was copied
 *   into the same directory
 * @returns true if the patch was applied, false if `typings` was missing
 */
function patchMainEntryPointFilePath(
  packageJsonPath: string,
  apiExtractorConfigPath: string
): boolean {
  const packageContent = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));
  const typings: string = packageContent.typings;
  if (!typings) {
    // Log and skip rather than throw, consistent with the nameless-package handling.
    // All 314 dist packages currently have a typings field, so this is a safeguard.
    core.warning(
      `Package at ${packageJsonPath} has no "typings" field — skipping api-extractor for this entry point`
    );
    return false;
  }
  const rawConfig = fs.readFileSync(apiExtractorConfigPath, 'utf-8');
  // api-extractor.json is JSONC (JSON with Comments) — strip comments before
  // parsing, since JSON.parse does not handle them.
  const stripped = rawConfig
    .replace(/\/\*[\s\S]*?\*\//g, '')   // block comments
    .replace(/\/\/[^\n]*/g, '');        // line comments
  const configContent = JSON.parse(stripped);
  // typings is relative to the package.json directory, which is also the directory
  // that holds the copied api-extractor.json, so no path manipulation is needed.
  configContent.mainEntryPointFilePath = typings;
  fs.writeFileSync(
    apiExtractorConfigPath,
    JSON.stringify(configContent, undefined, 2)
  );
  return true;
}

export async function analyzeEntryPoints(
  branch: 'head' | 'base',
  entryPoints: EntryPoints
) {
  const distDir = branch === 'head' ? BUILD_DIR : `${BASE_BRANCH_DIR}/${BUILD_DIR}`;
  // Resolve to absolute so path.relative() works correctly when deriving package
  // names for sub-entries that ng-packagr v20+ no longer names (see updateNameInPackageJson).
  const distRoot = path.resolve(distDir);
  const dir = `${distDir}/**/package.json`;
  const globber = await glob.create(dir, {});
  const files = await globber.glob();

  core.info(`\u001b[35mAPI extractor for ${branch} branch`);
  for (let packageJsonPath of files) {
    const { name, newName } = updateNameInPackageJson(packageJsonPath, distRoot);

    addEntryPoint(entryPoints, name, newName);

    const directory = getDirectoryOfPackageJson(packageJsonPath);

    await copyApiExtractorConfig(directory);

    // Patch mainEntryPointFilePath in the copied config to point at the actual
    // bundled .d.ts. Since ng-packagr v20, public_api.d.ts no longer exists;
    // the correct path is in the "typings" field of each entry point's package.json.
    const patched = patchMainEntryPointFilePath(
      packageJsonPath,
      `${directory}/api-extractor.json`
    );
    if (!patched) {
      continue;
    }

    core.startGroup(`${name}`);
    const [exitCode, errors] = await analyzeEntryPoint(directory);
    if (exitCode !== 0) {
      entryPoints[name][branch] = {
        status: Status.Failed,
        errors: errors,
      };
    } else {
      entryPoints[name][branch].status = Status.Success;
    }
    core.endGroup();
  }
}
