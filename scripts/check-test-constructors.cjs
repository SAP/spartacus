/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 * SPDX-License-Identifier: Apache-2.0
 */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const root = path.resolve(__dirname, '..');
function specs(directory) {
  return fs
    .readdirSync(directory, { withFileTypes: true })
    .flatMap((entry) =>
      ['node_modules', 'dist'].includes(entry.name)
        ? []
        : entry.isDirectory()
          ? specs(path.join(directory, entry.name))
          : entry.name.endsWith('.spec.ts')
            ? [path.join(directory, entry.name)]
            : []
    );
}
const files = ['core-libs', 'feature-libs', 'integration-libs'].flatMap(
  (group) => specs(path.join(root, group))
);
const config = ts.readConfigFile(
  path.join(root, 'tsconfig.json'),
  ts.sys.readFile
);
const parsed = ts.parseJsonConfigFileContent(config.config, ts.sys, root, {
  noEmit: true,
  types: [],
  strict: false,
  module: ts.ModuleKind.Preserve,
});
const program = ts.createProgram(files, parsed.options);
const configurationErrors = program.getOptionsDiagnostics();
if (configurationErrors.length) {
  throw new Error(
    configurationErrors
      .map((error) => ts.flattenDiagnosticMessageText(error.messageText, ' '))
      .join('\n')
  );
}
const failures = [];
function constructorCall(node) {
  return (
    ts.isNewExpression(node) ||
    (ts.isCallExpression(node) &&
      node.expression.kind === ts.SyntaxKind.SuperKeyword)
  );
}
for (const file of files) {
  const source = program.getSourceFile(file);
  for (const diagnostic of program.getSemanticDiagnostics(source)) {
    // This gate checks constructor migration, not unrelated legacy matcher/mock typing.
    if (![2554, 2345, 2558, 2769].includes(diagnostic.code)) continue;
    let node = ts.getTokenAtPosition(source, diagnostic.start);
    while (node && !constructorCall(node)) node = node.parent;
    if (!node) continue;
    const position = source.getLineAndCharacterOfPosition(diagnostic.start);
    failures.push(
      path.relative(root, file) +
        ':' +
        (position.line + 1) +
        ' TS' +
        diagnostic.code +
        ' ' +
        ts.flattenDiagnosticMessageText(diagnostic.messageText, ' ')
    );
  }
}
if (process.argv.includes('--json'))
  console.info(JSON.stringify(failures, null, 2));
else failures.forEach((failure) => console.error(failure));
console.info(
  'Checked constructors in ' +
    files.length +
    ' spec files; ' +
    failures.length +
    ' errors.'
);
process.exitCode = failures.length ? 1 : 0;
