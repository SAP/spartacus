/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { SchematicContext, Tree } from '@angular-devkit/schematics';
import ts from 'typescript';
import { TODO_SPARTACUS } from '../../../shared/constants';
import { getAllTsSourceFiles } from '../../../shared/utils/file-utils';
import { getSourceRoot } from '../../../shared/utils/workspace-utils';

export type SignalMemberKind = 'input' | 'model' | 'query';

export interface SignalMemberClass {
  class: string;
  importPath: string;
  members: { name: string; kind: SignalMemberKind }[];
}

interface Edit {
  start: number;
  end: number;
  text: string;
  /** Applied before other edits at the same position. */
  first?: boolean;
}

interface ResolvedClass {
  className: string;
  members: Map<string, SignalMemberKind>;
}

const DOCS_LINK =
  'See "Signal Inputs, Outputs and Queries" in the 221121.24 upgrade guide.';

/**
 * Methods that show the member is already used as a signal.
 */
const SIGNAL_METHODS = ['set', 'update', 'asReadonly', 'subscribe'];

/**
 * Functions that expect a signal reference, not its value.
 */
const SIGNAL_CONSUMERS = ['toObservable', 'isSignal', 'outputToObservable'];

const SIGNAL_QUERIES = [
  'viewChild',
  'contentChild',
  'viewChild.required',
  'contentChild.required',
];

/**
 * Updates customer code that reads or writes Spartacus members that became
 * signals in 221121.24.
 *
 * Reading such a member without calling it still compiles, but the value is a
 * function. For example, `!navigation.isOpen` is always `false`. The migration
 * finds members on references whose Spartacus type is known from the source
 * file:
 *
 * - `this.member` and `super.member` in classes extending a Spartacus class,
 * - `this.x.member` for fields typed with or injected as a Spartacus class,
 * - `x.member` for variables and parameters typed with a Spartacus class,
 * - `this.x().member` for signal queries of a Spartacus class.
 *
 * Reads become calls, writes to `model()` members become `.set()` calls.
 * Writes to read-only inputs and queries, and own templates of subclasses
 * that use a migrated member, get a review comment.
 */
export function migrateSignalMemberAccess(
  tree: Tree,
  context: SchematicContext,
  data: SignalMemberClass[]
): Tree {
  context.logger.info('Updating access to members that became signals...');
  const index = buildIndex(data);
  let changedFiles = 0;
  for (const source of getAllTsSourceFiles(tree, getSourceRoot(tree, {}))) {
    const count = migrateFile(tree, source.fileName, index);
    if (count) {
      changedFiles++;
      context.logger.info(
        `  ↳ Updated ${count} signal member access(es) in ${source.fileName}`
      );
    }
  }
  if (!changedFiles) {
    context.logger.info('  ↳ No access to migrated signal members found');
  }
  return tree;
}

function buildIndex(
  data: SignalMemberClass[]
): Map<string, Map<string, SignalMemberKind>> {
  const index = new Map<string, Map<string, SignalMemberKind>>();
  for (const item of data) {
    index.set(
      `${item.importPath}#${item.class}`,
      new Map(item.members.map((m) => [m.name, m.kind]))
    );
  }
  return index;
}

function migrateFile(
  tree: Tree,
  fileName: string,
  index: Map<string, Map<string, SignalMemberKind>>
): number {
  const text = tree.readText(fileName);
  if (!text.includes('@spartacus/')) {
    return 0;
  }
  const source = ts.createSourceFile(
    fileName,
    text,
    ts.ScriptTarget.Latest,
    true
  );
  const imported = getImportedClasses(source, index);
  if (!imported.size) {
    return 0;
  }

  const edits: Edit[] = [];
  const comments = new Map<number, Set<string>>();
  const addComment = (node: ts.Node, message: string) => {
    const statement = findCommentAnchor(node);
    const start = getLineStart(text, statement.getStart(source));
    if (!comments.has(start)) {
      comments.set(start, new Set());
    }
    comments.get(start)?.add(message);
  };

  const visitClass = (classNode: ts.ClassLikeDeclaration) => {
    const scope = buildClassScope(classNode, imported);
    checkOwnTemplate(tree, fileName, classNode, scope.base, addComment);
    const visit = (node: ts.Node): void => {
      if (node !== classNode && ts.isClassLike(node)) {
        visitClass(node);
        return;
      }
      if (ts.isPropertyAccessExpression(node)) {
        handleAccess(node, scope, imported, source, edits, addComment);
      }
      ts.forEachChild(node, visit);
    };
    ts.forEachChild(classNode, visit);
  };

  const visitTop = (node: ts.Node): void => {
    if (ts.isClassLike(node)) {
      visitClass(node);
      return;
    }
    if (ts.isPropertyAccessExpression(node)) {
      handleAccess(
        node,
        { base: undefined, fields: new Map() },
        imported,
        source,
        edits,
        addComment
      );
    }
    ts.forEachChild(node, visitTop);
  };
  ts.forEachChild(source, visitTop);

  for (const [start, messages] of comments) {
    const indent = text.slice(start).match(/^[ \t]*/)?.[0] ?? '';
    const existing = text.slice(Math.max(0, start - 1000), start);
    const lines = [...messages]
      .filter((message) => !existing.includes(message))
      .map((message) => `${indent}// ${TODO_SPARTACUS} ${message}\n`);
    if (lines.length) {
      edits.push({ start, end: start, text: lines.join('') });
    }
  }
  if (!edits.length) {
    return 0;
  }

  let result = text;
  const ordered = edits.sort(
    (a, b) => b.start - a.start || Number(!!b.first) - Number(!!a.first)
  );
  for (const edit of ordered) {
    result = result.slice(0, edit.start) + edit.text + result.slice(edit.end);
  }
  tree.overwrite(fileName, result);
  return edits.length;
}

/**
 * Local names of imported Spartacus classes that have migrated members.
 */
function getImportedClasses(
  source: ts.SourceFile,
  index: Map<string, Map<string, SignalMemberKind>>
): Map<string, ResolvedClass> {
  const result = new Map<string, ResolvedClass>();
  for (const statement of source.statements) {
    if (
      !ts.isImportDeclaration(statement) ||
      !ts.isStringLiteral(statement.moduleSpecifier) ||
      !statement.moduleSpecifier.text.startsWith('@spartacus/')
    ) {
      continue;
    }
    const bindings = statement.importClause?.namedBindings;
    if (!bindings || !ts.isNamedImports(bindings)) {
      continue;
    }
    for (const element of bindings.elements) {
      const className = (element.propertyName ?? element.name).text;
      const members = index.get(
        `${statement.moduleSpecifier.text}#${className}`
      );
      if (members) {
        result.set(element.name.text, { className, members });
      }
    }
  }
  return result;
}

interface ClassScope {
  /** Spartacus class extended by the current class. */
  base: ResolvedClass | undefined;
  /** Fields of the current class with a Spartacus type. */
  fields: Map<string, { resolved: ResolvedClass; viaQuery: boolean }>;
}

function buildClassScope(
  classNode: ts.ClassLikeDeclaration,
  imported: Map<string, ResolvedClass>
): ClassScope {
  let base: ResolvedClass | undefined;
  for (const clause of classNode.heritageClauses ?? []) {
    if (clause.token !== ts.SyntaxKind.ExtendsKeyword) {
      continue;
    }
    const expression = clause.types[0]?.expression;
    if (expression && ts.isIdentifier(expression)) {
      base = imported.get(expression.text);
    }
  }

  const fields: ClassScope['fields'] = new Map();
  for (const member of classNode.members) {
    if (
      ts.isPropertyDeclaration(member) &&
      (ts.isIdentifier(member.name) || ts.isPrivateIdentifier(member.name))
    ) {
      const fromType = resolveTypeNode(member.type, imported);
      const fromInit = resolveInitializer(member.initializer, imported);
      const resolved = fromType ?? fromInit?.resolved;
      if (resolved) {
        fields.set(member.name.text, {
          resolved,
          viaQuery: !fromType && !!fromInit?.viaQuery,
        });
      }
    }
    if (ts.isConstructorDeclaration(member)) {
      for (const parameter of member.parameters) {
        const isProperty = parameter.modifiers?.some(
          (modifier) =>
            modifier.kind === ts.SyntaxKind.PrivateKeyword ||
            modifier.kind === ts.SyntaxKind.ProtectedKeyword ||
            modifier.kind === ts.SyntaxKind.PublicKeyword ||
            modifier.kind === ts.SyntaxKind.ReadonlyKeyword
        );
        const resolved = resolveTypeNode(parameter.type, imported);
        if (isProperty && resolved && ts.isIdentifier(parameter.name)) {
          fields.set(parameter.name.text, { resolved, viaQuery: false });
        }
      }
    }
  }
  return { base, fields };
}

function resolveTypeNode(
  type: ts.TypeNode | undefined,
  imported: Map<string, ResolvedClass>
): ResolvedClass | undefined {
  if (!type) {
    return undefined;
  }
  if (ts.isUnionTypeNode(type)) {
    const resolved = type.types
      .map((t) => resolveTypeNode(t, imported))
      .filter((r): r is ResolvedClass => !!r);
    return resolved.length === 1 ? resolved[0] : undefined;
  }
  if (ts.isTypeReferenceNode(type) && ts.isIdentifier(type.typeName)) {
    return imported.get(type.typeName.text);
  }
  return undefined;
}

function resolveInitializer(
  initializer: ts.Expression | undefined,
  imported: Map<string, ResolvedClass>
): { resolved: ResolvedClass; viaQuery: boolean } | undefined {
  if (!initializer || !ts.isCallExpression(initializer)) {
    return undefined;
  }
  const callee = initializer.expression.getText();
  const firstArgument = initializer.arguments[0];
  const typeArgument = resolveTypeNode(
    initializer.typeArguments?.[0],
    imported
  );
  const fromArgument =
    firstArgument && ts.isIdentifier(firstArgument)
      ? imported.get(firstArgument.text)
      : undefined;
  if (callee === 'inject' || callee === 'TestBed.inject') {
    const resolved = typeArgument ?? fromArgument;
    return resolved ? { resolved, viaQuery: false } : undefined;
  }
  if (SIGNAL_QUERIES.includes(callee)) {
    const resolved = typeArgument ?? fromArgument;
    return resolved ? { resolved, viaQuery: true } : undefined;
  }
  return undefined;
}

/**
 * Finds the Spartacus class of the receiver of a property access.
 */
function resolveReceiver(
  expression: ts.Expression,
  scope: ClassScope,
  imported: Map<string, ResolvedClass>
): ResolvedClass | undefined {
  let receiver = expression;
  while (
    ts.isNonNullExpression(receiver) ||
    ts.isParenthesizedExpression(receiver)
  ) {
    receiver = receiver.expression;
  }

  if (
    receiver.kind === ts.SyntaxKind.ThisKeyword ||
    receiver.kind === ts.SyntaxKind.SuperKeyword
  ) {
    return scope.base;
  }

  // this.x()?.member for signal queries
  if (
    ts.isCallExpression(receiver) &&
    !receiver.arguments.length &&
    ts.isPropertyAccessExpression(receiver.expression) &&
    receiver.expression.expression.kind === ts.SyntaxKind.ThisKeyword
  ) {
    const field = scope.fields.get(receiver.expression.name.text);
    return field?.viaQuery ? field.resolved : undefined;
  }

  // this.x.member
  if (
    ts.isPropertyAccessExpression(receiver) &&
    receiver.expression.kind === ts.SyntaxKind.ThisKeyword
  ) {
    const field = scope.fields.get(receiver.name.text);
    return field && !field.viaQuery ? field.resolved : undefined;
  }

  // fixture.componentInstance.member for ComponentFixture<SpartacusClass>
  if (
    ts.isPropertyAccessExpression(receiver) &&
    receiver.name.text === 'componentInstance' &&
    ts.isIdentifier(receiver.expression)
  ) {
    return resolveFixtureIdentifier(receiver.expression, imported);
  }

  // x.member for typed variables and parameters
  if (ts.isIdentifier(receiver)) {
    return resolveIdentifier(receiver, imported);
  }
  return undefined;
}

function resolveIdentifier(
  identifier: ts.Identifier,
  imported: Map<string, ResolvedClass>
): ResolvedClass | undefined {
  const name = identifier.text;
  let node: ts.Node | undefined = identifier.parent;
  while (node) {
    const declaration = findDeclarationInScope(node, name);
    if (declaration) {
      return (
        resolveTypeNode(declaration.type, imported) ??
        resolveComponentFixture(declaration.type, imported) ??
        (declaration.initializer && !ts.isParameter(declaration)
          ? resolveInitializer(declaration.initializer, imported)?.viaQuery
            ? undefined
            : resolveInitializer(declaration.initializer, imported)?.resolved
          : undefined)
      );
    }
    node = node.parent;
  }
  return undefined;
}

function resolveFixtureIdentifier(
  identifier: ts.Identifier,
  imported: Map<string, ResolvedClass>
): ResolvedClass | undefined {
  let node: ts.Node | undefined = identifier.parent;
  while (node) {
    const declaration = findDeclarationInScope(node, identifier.text);
    if (declaration) {
      return resolveComponentFixture(declaration.type, imported);
    }
    node = node.parent;
  }
  return undefined;
}

function resolveComponentFixture(
  type: ts.TypeNode | undefined,
  imported: Map<string, ResolvedClass>
): ResolvedClass | undefined {
  if (
    type &&
    ts.isTypeReferenceNode(type) &&
    ts.isIdentifier(type.typeName) &&
    type.typeName.text === 'ComponentFixture'
  ) {
    return resolveTypeNode(type.typeArguments?.[0], imported);
  }
  return undefined;
}

function findDeclarationInScope(
  scope: ts.Node,
  name: string
):
  | ts.VariableDeclaration
  | ts.ParameterDeclaration
  | ts.PropertyDeclaration
  | undefined {
  if (ts.isFunctionLike(scope)) {
    for (const parameter of scope.parameters) {
      if (ts.isIdentifier(parameter.name) && parameter.name.text === name) {
        return parameter;
      }
    }
  }
  if (
    !ts.isBlock(scope) &&
    !ts.isSourceFile(scope) &&
    !ts.isModuleBlock(scope) &&
    !ts.isCaseClause(scope) &&
    !ts.isDefaultClause(scope)
  ) {
    return undefined;
  }
  const statements =
    ts.isCaseClause(scope) || ts.isDefaultClause(scope)
      ? scope.statements
      : (scope as ts.Block | ts.SourceFile | ts.ModuleBlock).statements;
  for (const statement of statements) {
    if (ts.isVariableStatement(statement)) {
      for (const declaration of statement.declarationList.declarations) {
        if (
          ts.isIdentifier(declaration.name) &&
          declaration.name.text === name
        ) {
          return declaration;
        }
      }
    }
  }
  return undefined;
}

function handleAccess(
  node: ts.PropertyAccessExpression,
  scope: ClassScope,
  imported: Map<string, ResolvedClass>,
  source: ts.SourceFile,
  edits: Edit[],
  addComment: (node: ts.Node, message: string) => void
): void {
  const name = node.name.text;
  const resolved = resolveReceiver(node.expression, scope, imported);
  const kind = resolved?.members.get(name);
  if (!resolved || !kind) {
    return;
  }
  // A subclass may shadow the member with its own declaration.
  if (
    node.expression.kind === ts.SyntaxKind.ThisKeyword &&
    declaresOwnMember(node, name)
  ) {
    return;
  }

  const parent = node.parent;
  if (ts.isCallExpression(parent) && parent.expression === node) {
    return;
  }
  if (
    ts.isPropertyAccessExpression(parent) &&
    parent.expression === node &&
    SIGNAL_METHODS.includes(parent.name.text)
  ) {
    return;
  }
  if (
    ts.isCallExpression(parent) &&
    parent.arguments.includes(node) &&
    SIGNAL_CONSUMERS.includes(parent.expression.getText())
  ) {
    return;
  }

  const qualified = `${resolved.className}.${name}`;
  if (
    ts.isBinaryExpression(parent) &&
    parent.left === node &&
    isAssignmentOperator(parent.operatorToken.kind)
  ) {
    if (
      kind === 'model' &&
      parent.operatorToken.kind === ts.SyntaxKind.EqualsToken
    ) {
      // Keep the right side in place so that nested edits still apply.
      edits.push({
        start: node.getEnd(),
        end: parent.right.getStart(source),
        text: '.set(',
      });
      edits.push({
        start: parent.right.getEnd(),
        end: parent.right.getEnd(),
        text: ')',
        first: true,
      });
    } else {
      addComment(
        parent,
        `'${qualified}' is now a ${describe(kind)}. ${writeAdvice(kind)} ${DOCS_LINK}`
      );
    }
    return;
  }
  if (
    (ts.isPrefixUnaryExpression(parent) ||
      ts.isPostfixUnaryExpression(parent)) &&
    (parent.operator === ts.SyntaxKind.PlusPlusToken ||
      parent.operator === ts.SyntaxKind.MinusMinusToken)
  ) {
    addComment(
      parent,
      `'${qualified}' is now a ${describe(kind)}. ${writeAdvice(kind)} ${DOCS_LINK}`
    );
    return;
  }
  if (ts.isDeleteExpression(parent)) {
    return;
  }
  edits.push({ start: node.getEnd(), end: node.getEnd(), text: '()' });
}

function declaresOwnMember(node: ts.Node, name: string): boolean {
  let current: ts.Node | undefined = node.parent;
  while (current && !ts.isClassLike(current)) {
    current = current.parent;
  }
  return (
    !!current &&
    current.members.some(
      (member) =>
        !ts.isConstructorDeclaration(member) &&
        member.name !== undefined &&
        ts.isIdentifier(member.name) &&
        member.name.text === name
    )
  );
}

function isAssignmentOperator(kind: ts.SyntaxKind): boolean {
  return (
    kind >= ts.SyntaxKind.FirstAssignment &&
    kind <= ts.SyntaxKind.LastAssignment
  );
}

function describe(kind: SignalMemberKind): string {
  switch (kind) {
    case 'model':
      return 'model() signal';
    case 'input':
      return 'read-only signal input';
    case 'query':
      return 'signal query';
  }
}

function writeAdvice(kind: SignalMemberKind): string {
  switch (kind) {
    case 'model':
      return 'Use .set() or .update() instead of assigning it.';
    case 'input':
      return 'Pass the value through a template binding or ComponentRef.setInput() instead of assigning it.';
    case 'query':
      return 'Do not assign it; Angular sets it.';
  }
}

/**
 * Comments on subclasses with their own template that use a migrated member
 * of the Spartacus base class without calling it.
 */
function checkOwnTemplate(
  tree: Tree,
  fileName: string,
  classNode: ts.ClassLikeDeclaration,
  base: ResolvedClass | undefined,
  addComment: (node: ts.Node, message: string) => void
): void {
  if (!base) {
    return;
  }
  const decorator = ts
    .getDecorators?.(classNode)
    ?.find(
      (d) =>
        ts.isCallExpression(d.expression) &&
        d.expression.expression.getText() === 'Component'
    );
  const metadata =
    decorator && ts.isCallExpression(decorator.expression)
      ? decorator.expression.arguments[0]
      : undefined;
  if (!metadata || !ts.isObjectLiteralExpression(metadata)) {
    return;
  }
  let template: string | undefined;
  for (const property of metadata.properties) {
    if (
      !ts.isPropertyAssignment(property) ||
      !ts.isIdentifier(property.name) ||
      !ts.isStringLiteralLike(property.initializer)
    ) {
      continue;
    }
    if (property.name.text === 'template') {
      template = property.initializer.text;
    }
    if (property.name.text === 'templateUrl') {
      const directory = fileName.slice(0, fileName.lastIndexOf('/') + 1);
      const templatePath = normalizePath(directory + property.initializer.text);
      template = tree.exists(templatePath)
        ? tree.readText(templatePath)
        : undefined;
    }
  }
  if (!template) {
    return;
  }
  const used = [...base.members.keys()].filter((member) =>
    new RegExp(
      `(?<![\\w$.])${member.replace(/\$/g, '\\$')}(?![\\w$])(?!\\s*\\()`
    ).test(template as string)
  );
  if (used.length) {
    addComment(
      decorator as ts.Decorator,
      `The template reads ${used
        .map((member) => `'${member}'`)
        .join(
          ', '
        )} of '${base.className}', which became signals. Call them in the template, for example '${used[0]}()'. ${DOCS_LINK}`
    );
  }
}

function normalizePath(filePath: string): string {
  const parts: string[] = [];
  for (const part of filePath.split('/')) {
    if (part === '..') {
      parts.pop();
    } else if (part !== '.') {
      parts.push(part);
    }
  }
  return parts.join('/');
}

function findCommentAnchor(node: ts.Node): ts.Node {
  let current: ts.Node = node;
  while (
    current.parent &&
    !ts.isSourceFile(current.parent) &&
    !ts.isBlock(current.parent) &&
    !ts.isClassLike(current.parent) &&
    !ts.isCaseClause(current.parent) &&
    !ts.isDefaultClause(current.parent) &&
    !ts.isDecorator(current)
  ) {
    current = current.parent;
  }
  return current;
}

function getLineStart(text: string, position: number): number {
  return text.lastIndexOf('\n', position - 1) + 1;
}
