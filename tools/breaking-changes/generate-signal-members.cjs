/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Generates the data for the `signal-member-access` migration.
 *
 * Compares the public type declarations of a baseline release with the
 * current build and lists every public or protected class member that
 * changed from a plain value to a signal (`input()`, `model()` or a signal
 * query). Inherited members are listed for every exported subclass.
 *
 * Usage:
 *   node tools/breaking-changes/generate-signal-members.cjs <baseline-root> [current-root]
 *
 * - <baseline-root>: folder with one extracted npm package per sub-folder,
 *   for example `<baseline-root>/storefront/package/package.json`.
 * - [current-root]: folder with the built packages, defaults to `dist`.
 */
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const { execFileSync } = require('node:child_process');

const repoRoot = path.resolve(__dirname, '../..');
const OUTPUT = path.join(
  repoRoot,
  'core-libs/schematics/src/migrations/221121_24/signal-member-access/data/generated-signal-members.ts'
);

function findPackages(root) {
  const result = [];
  for (const dir of fs.readdirSync(root).sort()) {
    for (const candidate of [
      path.join(root, dir, 'package.json'),
      path.join(root, dir, 'package', 'package.json'),
    ]) {
      if (!fs.existsSync(candidate)) continue;
      const manifest = JSON.parse(fs.readFileSync(candidate, 'utf8'));
      if (!manifest.name?.startsWith('@spartacus/') || !manifest.exports) {
        continue;
      }
      result.push({ dir: path.dirname(candidate), manifest });
      break;
    }
  }
  return result;
}

function entryPoints(root) {
  const entries = [];
  for (const { dir, manifest } of findPackages(root)) {
    for (const [subpath, target] of Object.entries(manifest.exports)) {
      if (!target || typeof target !== 'object' || !target.types) continue;
      const importPath =
        subpath === '.' ? manifest.name : manifest.name + subpath.slice(1);
      entries.push({ importPath, file: path.join(dir, target.types) });
    }
  }
  return entries;
}

function classify(typeText) {
  if (/^(import\("@angular\/core"\)\.)?ModelSignal</.test(typeText)) {
    return 'model';
  }
  if (
    /^(import\("@angular\/core"\)\.)?InputSignal(WithTransform)?</.test(
      typeText
    )
  ) {
    return 'input';
  }
  if (/^(import\("@angular\/core"\)\.)?Signal</.test(typeText)) {
    return 'query';
  }
  return undefined;
}

function collectMembers(root) {
  const entries = entryPoints(root);
  const paths = {};
  for (const entry of entries) paths[entry.importPath] = [entry.file];
  const program = ts.createProgram(
    entries.map((e) => e.file),
    {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.ES2022,
      moduleResolution: ts.ModuleResolutionKind.Bundler,
      baseUrl: root,
      paths,
      skipLibCheck: true,
      noEmit: true,
      types: [],
    }
  );
  const checker = program.getTypeChecker();
  const members = new Map();
  for (const entry of entries) {
    const source = program.getSourceFile(entry.file);
    const moduleSymbol = source && checker.getSymbolAtLocation(source);
    if (!moduleSymbol) continue;
    for (let symbol of checker.getExportsOfModule(moduleSymbol)) {
      const exportName = symbol.name;
      if (symbol.flags & ts.SymbolFlags.Alias) {
        symbol = checker.getAliasedSymbol(symbol);
      }
      const declaration = symbol.declarations?.find(ts.isClassDeclaration);
      if (!declaration) continue;
      const instanceType = checker.getDeclaredTypeOfSymbol(symbol);
      for (const property of checker.getPropertiesOfType(instanceType)) {
        const propertyDeclaration = property.valueDeclaration;
        if (!propertyDeclaration) continue;
        const flags = ts.getCombinedModifierFlags(propertyDeclaration);
        if (flags & ts.ModifierFlags.Private) continue;
        if (property.name.startsWith('#') || property.name.startsWith('ɵ')) {
          continue;
        }
        const type = checker.getTypeOfSymbolAtLocation(
          property,
          propertyDeclaration
        );
        const text = checker.typeToString(
          type,
          undefined,
          ts.TypeFormatFlags.NoTruncation
        );
        members.set(`${entry.importPath}#${exportName}#${property.name}`, {
          importPath: entry.importPath,
          className: exportName,
          member: property.name,
          type: text,
          isMethod: !!(property.flags & ts.SymbolFlags.Method),
        });
      }
    }
  }
  return members;
}

function main() {
  const [baselineArg, currentArg] = process.argv.slice(2);
  if (!baselineArg) {
    console.error(
      'Usage: node tools/breaking-changes/generate-signal-members.cjs <baseline-root> [current-root]'
    );
    process.exit(1);
  }
  const baseline = collectMembers(path.resolve(baselineArg));
  const current = collectMembers(path.resolve(currentArg ?? 'dist'));

  const classes = new Map();
  for (const [key, item] of current) {
    const kind = classify(item.type);
    if (!kind || item.isMethod) continue;
    const before = baseline.get(key);
    // Only members that existed before as plain values change behavior.
    if (!before || before.isMethod || classify(before.type)) continue;
    if (/Signal</.test(before.type)) continue;
    const classKey = `${item.importPath}#${item.className}`;
    if (!classes.has(classKey)) {
      classes.set(classKey, {
        class: item.className,
        importPath: item.importPath,
        members: [],
      });
    }
    classes.get(classKey).members.push({ name: item.member, kind });
  }

  const data = [...classes.values()]
    .map((c) => ({
      ...c,
      members: c.members.sort((a, b) => a.name.localeCompare(b.name)),
    }))
    .sort(
      (a, b) =>
        a.importPath.localeCompare(b.importPath) ||
        a.class.localeCompare(b.class)
    );

  const header = `/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

//
// Generated file, don't update manually.
// Regenerate with tools/breaking-changes/generate-signal-members.cjs.
// Public and protected members that changed from plain values to signals
// (input(), model() or signal queries) in 221121.24, including members
// inherited by exported subclasses.
//
import { SignalMemberClass } from '../signal-member-access';

export const GENERATED_SIGNAL_MEMBERS: SignalMemberClass[] = `;
  fs.mkdirSync(path.dirname(OUTPUT), { recursive: true });
  fs.writeFileSync(OUTPUT, header + JSON.stringify(data, null, 2) + ';\n');
  execFileSync(path.join(repoRoot, 'node_modules/.bin/prettier'), [
    '--write',
    OUTPUT,
  ]);
  const counts = { input: 0, model: 0, query: 0 };
  data.forEach((c) => c.members.forEach((m) => counts[m.kind]++));
  console.info(
    JSON.stringify({ classes: data.length, ...counts, output: OUTPUT })
  );
}

main();
