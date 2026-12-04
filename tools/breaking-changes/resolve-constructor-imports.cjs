/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 * SPDX-License-Identifier: Apache-2.0
 */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { execFileSync } = require('node:child_process');
const ts = require('typescript');

// Usage: node tools/breaking-changes/resolve-constructor-imports.cjs <baseline-worktree>
// The baseline must be the release used to generate the constructor fingerprints.
if (!process.argv[2])
  throw new Error('Pass the Spartacus 221121.22.0 baseline worktree.');
const baseline = path.resolve(process.argv[2]);
const baselineSha = execFileSync('git', ['rev-parse', 'HEAD'], {
  cwd: baseline,
  encoding: 'utf8',
}).trim();
if (baselineSha !== '91cbfbae7bb91f23980340d62eec3d2cda4879da')
  throw new Error(
    'Constructor fingerprints require the pinned 221121.22.0 baseline.'
  );
const destination = path.resolve(
  'core-libs/schematics/src/migrations/221121_24/constructor-deprecations/data/generated-constructor.migration.ts'
);
function files(directory) {
  return fs
    .readdirSync(directory, { withFileTypes: true })
    .flatMap((entry) =>
      ['node_modules', 'dist', '.git'].includes(entry.name)
        ? []
        : entry.isDirectory()
          ? files(path.join(directory, entry.name))
          : [path.join(directory, entry.name)]
    );
}
const entries = [];
for (const group of ['core-libs', 'feature-libs', 'integration-libs']) {
  for (const directory of fs.readdirSync(path.join(baseline, group))) {
    const root = path.join(baseline, group, directory);
    const manifest = path.join(root, 'package.json');
    if (!fs.existsSync(manifest)) continue;
    const name = JSON.parse(fs.readFileSync(manifest, 'utf8')).name;
    for (const config of files(root).filter((file) =>
      file.endsWith('/ng-package.json')
    )) {
      const data = JSON.parse(fs.readFileSync(config, 'utf8'));
      const file = path.resolve(
        path.dirname(config),
        data.lib?.entryFile || 'src/public_api.ts'
      );
      if (fs.existsSync(file))
        entries.push({
          file,
          module:
            name +
            (path.dirname(config) === root
              ? ''
              : '/' + path.relative(root, path.dirname(config))),
        });
    }
  }
}
const config = ts.readConfigFile(
  path.join(baseline, 'tsconfig.json'),
  ts.sys.readFile
);
const parsed = ts.parseJsonConfigFileContent(config.config, ts.sys, baseline);
const program = ts.createProgram(
  entries.map((entry) => entry.file),
  parsed.options
);
const checker = program.getTypeChecker();
const originalSymbol = (symbol) =>
  symbol && symbol.flags & ts.SymbolFlags.Alias
    ? checker.getAliasedSymbol(symbol)
    : symbol;
const exportsByKey = new Map();
const modulesBySymbol = new Map();
for (const entry of entries) {
  const module = checker.getSymbolAtLocation(program.getSourceFile(entry.file));
  for (const exported of checker.getExportsOfModule(module)) {
    const symbol = originalSymbol(exported);
    exportsByKey.set(entry.module + '#' + exported.name, symbol);
    const modules = modulesBySymbol.get(symbol) || new Set();
    modules.add(entry.module);
    modulesBySymbol.set(symbol, modules);
  }
}
const compiled = ts.transpileModule(fs.readFileSync(destination, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS },
}).outputText;
const sandbox = { exports: {} };
vm.runInNewContext(compiled, sandbox);
const records = sandbox.exports.GENERATED_CONSTRUCTOR_MIGRATIONS;
let resolved = 0;
for (const record of records) {
  const symbol = exportsByKey.get(record.importPath + '#' + record.class);
  const declaration = symbol?.declarations?.find(ts.isClassDeclaration);
  const constructor = declaration?.members.find(ts.isConstructorDeclaration);
  if (
    !constructor ||
    constructor.parameters.length !== record.deprecatedParams.length
  )
    continue;
  record.deprecatedParams.forEach((expected, index) => {
    const type = constructor.parameters[index].type;
    if (
      !type ||
      !ts.isTypeReferenceNode(type) ||
      !ts.isIdentifier(type.typeName)
    )
      return;
    const imported = checker.getSymbolAtLocation(type.typeName);
    const original = originalSymbol(imported);
    const paths = new Set(modulesBySymbol.get(original) || []);
    const specifier = imported?.declarations?.find(ts.isImportSpecifier);
    const importDeclaration = specifier?.parent.parent.parent;
    if (importDeclaration && ts.isImportDeclaration(importDeclaration)) {
      const name = importDeclaration.moduleSpecifier.text;
      if (!name.startsWith('.')) paths.add(name);
    }
    if (!paths.size) return;
    const identities = [...paths].sort((left, right) =>
      left.localeCompare(right)
    );
    expected.importPath = identities[0];
    if (identities.length > 1) expected.importPaths = identities;
    resolved++;
  });
  record.removeParams = record.deprecatedParams.map((parameter) => ({
    ...parameter,
  }));
}
const header = fs
  .readFileSync(destination, 'utf8')
  .split('export const GENERATED_CONSTRUCTOR_MIGRATIONS')[0];
fs.writeFileSync(
  destination,
  header +
    'export const GENERATED_CONSTRUCTOR_MIGRATIONS: ConstructorDeprecation[] = ' +
    JSON.stringify(records, null, 2) +
    ';\n'
);
console.info(
  'Resolved ' + resolved + ' constructor parameter module identities.'
);
