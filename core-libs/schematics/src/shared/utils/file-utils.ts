/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { SchematicsException, strings, Tree } from '@angular-devkit/schematics';
import type { Element, Node } from '@angular/compiler';
import {
  findNode,
  findNodes,
  getSourceNodes,
  insertImport,
  isImported,
} from '@schematics/angular/utility/ast-utils';
import {
  Change,
  InsertChange,
  NoopChange,
  RemoveChange,
  ReplaceChange,
} from '@schematics/angular/utility/change';
import { join } from 'path';
import ts from 'typescript';
import {
  ANGULAR_CORE,
  INJECT_DECORATOR,
  TODO_SPARTACUS,
  UTF_8,
} from '../constants';
import {
  getAngularJsonFile,
  getDefaultProjectNameFromWorkspace,
} from './workspace-utils';

export enum InsertDirection {
  LEFT,
  RIGHT,
}

export interface ClassType {
  className: string;
  importPath?: string;
  /** Equivalent public entrypoints exporting the same original type. */
  importPaths?: string[];
  literalInference?: string;
  injectionToken?: {
    token: string;
    importPath?: string;
    isArray?: boolean;
  };
}

interface InjectServiceConfiguration {
  constructorNode: ts.Node | undefined;
  path: string;
  serviceName: string;
  modifier: 'private' | 'protected' | 'public' | 'no-modifier';
  propertyName?: string;
  propertyType?: string;
  injectionToken?: string;
  isArray?: boolean;
}

export interface ComponentProperty {
  /** property name */
  name: string;
  /** comment describing the change to the property */
  comment: string;
}

export interface ComponentData {
  /** a component's selector, e.g. cx-start-rating */
  selector: string;
  /** a component.ts' class name */
  componentClassName: string;
  /** only `@Input` and `@Output` properties should be listed here */
  removedInputOutputProperties?: ComponentProperty[];
  /** all other removed component properties should be listed here */
  removedProperties?: ComponentProperty[];
}

export interface ConstructorDeprecation {
  class: string;
  importPath: string;
  deprecatedParams: ClassType[];

  /** The list of constructor parameters that are _added_ for the given version. */
  addParams?: ClassType[];

  /** The list of constructor parameters that are _removed_ for the given version. */
  removeParams?: ClassType[];
}

export interface MethodPropertyDeprecation {
  class: string;
  importPath: string;
  deprecatedNode: string;
  newNode?: string;
  comment?: string;
}

export interface DeprecatedNode {
  node: string;
  importPath: string;
  comment?: string;
}

export interface ConfigDeprecation {
  propertyName: string;
  comment: string;
}

export interface RenamedSymbol {
  previousNode: string;
  previousImportPath: string;
  newNode?: string;
  newImportPath?: string;
}

export function getTsSourceFile(tree: Tree, path: string): ts.SourceFile {
  const buffer = tree.read(path);
  if (!buffer) {
    throw new SchematicsException(`Could not read file (${path}).`);
  }
  const content = buffer.toString(UTF_8);
  const source = ts.createSourceFile(
    path,
    content,
    ts.ScriptTarget.Latest,
    true
  );

  return source;
}

export function getAllTsSourceFiles(
  tree: Tree,
  basePath: string
): ts.SourceFile[] {
  const results: string[] = [];
  tree.getDir(basePath).visit((filePath) => {
    if (filePath.endsWith('.ts')) {
      results.push(filePath);
    }
  });

  return results.map((f) => getTsSourceFile(tree, f));
}

export function getIndexHtmlPath(tree: Tree): string {
  const projectName = getDefaultProjectNameFromWorkspace(tree);
  const angularJson = getAngularJsonFile(tree);
  const project = angularJson.projects[projectName];
  // angular.json no longer contains info about the index file. For more, see: https://github.com/angular/angular-cli/pull/30192
  const projectSourceRoot = project.sourceRoot ?? join(project.root, 'src');
  const indexHtml = join(projectSourceRoot, 'index.html');
  if (!tree.exists(indexHtml)) {
    throw new SchematicsException('"index.html" file not found.');
  }

  return indexHtml;
}

export function getPathResultsForFile(
  tree: Tree,
  file: string,
  directory?: string
): string[] {
  const results: string[] = [];
  const dir = directory || '/';

  tree.getDir(dir).visit((filePath) => {
    if (filePath.endsWith(file)) {
      results.push(filePath);
    }
  });

  return results;
}

export function getHtmlFiles(
  tree: Tree,
  fileName = '.html',
  directory?: string
): string[] {
  return getPathResultsForFile(tree, fileName || '.html', directory);
}

export function insertComponentSelectorComment(
  content: string,
  componentSelector: string,
  componentProperty: ComponentProperty
): string | undefined {
  const selector = buildSelector(componentSelector);
  const comment = buildHtmlComment(componentProperty.comment);

  let index: number | undefined = 0;
  let newContent = content;
  while (true) {
    index = getTextPosition(newContent, selector, index);
    if (index == null) {
      break;
    }

    newContent = newContent.slice(0, index) + comment + newContent.slice(index);
    index += comment.length + componentSelector.length;
  }

  return newContent;
}

function getTextPosition(
  content: string,
  text: string,
  startingPosition = 0
): number | undefined {
  const index = content.indexOf(text, startingPosition);
  return index !== -1 ? index : undefined;
}

function buildSelector(selector: string): string {
  return `<${selector}`;
}

function visitHtmlNodesRecursively(
  angularCompiler: typeof import('@angular/compiler'),
  nodes: Node[],
  propertyName: string,
  resultingElements: Node[] = [],
  parentElement?: Element
): void {
  const { Attribute, Element } = angularCompiler;
  nodes.forEach((node) => {
    if (node instanceof Attribute && parentElement) {
      if (
        node.name.includes(propertyName) ||
        node.value.includes(propertyName)
      ) {
        resultingElements.push(parentElement);
      }
    }
    if (node instanceof Element) {
      visitHtmlNodesRecursively(
        angularCompiler,
        node.attrs,
        propertyName,
        resultingElements,
        node
      );
      visitHtmlNodesRecursively(
        angularCompiler,
        node.children,
        propertyName,
        resultingElements,
        node
      );
    }
  });
}

export function insertHtmlComment(
  content: string,
  componentProperty: ComponentProperty,
  angularCompiler: typeof import('@angular/compiler')
): string | undefined {
  const { HtmlParser } = angularCompiler;
  const comment = buildHtmlComment(componentProperty.comment);
  const result = new HtmlParser().parse(content, '');

  const resultingElements: Node[] = [];
  visitHtmlNodesRecursively(
    angularCompiler,
    result.rootNodes,
    componentProperty.name,
    resultingElements
  );

  resultingElements
    .map((node: Node) => node.sourceSpan.start.line)
    .forEach((line, i) => {
      const split = content.split('\n');
      split.splice(line + i, 0, comment);
      content = split.join('\n');
    });

  return content;
}

function buildHtmlComment(commentText: string): string {
  return `<!-- ${TODO_SPARTACUS} ${commentText} -->`;
}

export function commitChanges(
  host: Tree,
  path: string,
  changes: Change[] | null,
  insertDirection: InsertDirection = InsertDirection.RIGHT
): void {
  if (!changes || changes.length === 0) {
    return;
  }

  const recorder = host.beginUpdate(path);
  changes.forEach((change) => {
    if (change instanceof InsertChange) {
      const pos = change.pos;
      const toAdd = change.toAdd;
      if (insertDirection === InsertDirection.LEFT) {
        recorder.insertLeft(pos, toAdd);
      } else {
        recorder.insertRight(pos, toAdd);
      }
    } else if (change instanceof RemoveChange) {
      const pos = change['pos'];
      const length = change['toRemove'].length;
      recorder.remove(pos, length);
    } else if (change instanceof NoopChange) {
      // nothing to do here...
    } else {
      const pos = (change as ReplaceChange)['pos'];
      const oldText = (change as ReplaceChange)['oldText'];
      const newText = (change as ReplaceChange)['newText'];

      recorder.remove(pos, oldText.length);
      if (insertDirection === InsertDirection.LEFT) {
        recorder.insertLeft(pos, newText);
      } else {
        recorder.insertRight(pos, newText);
      }
    }
  });
  host.commitUpdate(recorder);
}

export function findConstructor(nodes: ts.Node[]): ts.Node | undefined {
  return nodes.find((n) => n.kind === ts.SyntaxKind.Constructor);
}

export function defineProperty(
  nodes: ts.Node[],
  path: string,
  toAdd: string
): InsertChange {
  const constructorNode = findConstructor(nodes);

  if (!constructorNode) {
    throw new SchematicsException(`No constructor found in ${path}.`);
  }

  return new InsertChange(path, constructorNode.pos + 1, toAdd);
}

/**
 *
 * Method performs the following checks on the provided `source` file:
 * - is the file inheriting the provided `constructorDeprecation.class`
 * - is the `constructorDeprecation.class` imported from the specified `constructorDeprecation.importPath`
 * - is the file importing all the provided `parameterClassTypes` from the expected import path
 * - does the provided file contain a constructor
 * - does the `super()` call exist in the constructor
 * - does the param number passed to `super()` match the expected number
 * - does the order and the type of the constructor parameters match the expected `parameterClassTypes`
 *
 * If only once condition is not satisfied, the method returns `false`. Otherwise, it returns `true`.
 *
 * @param source a ts source file
 * @param inheritedClass a class which customers might have extended
 * @param parameterClassTypes a list of parameter class types. Must be provided in the order in which they appear in the deprecated constructor.
 */
export function isCandidateForConstructorDeprecation(
  source: ts.SourceFile,
  constructorDeprecation: ConstructorDeprecation
): boolean {
  const nodes = getSourceNodes(source);

  if (!isInheriting(nodes, constructorDeprecation.class)) {
    return false;
  }

  if (
    !isImported(
      source,
      constructorDeprecation.class,
      constructorDeprecation.importPath
    )
  ) {
    return false;
  }

  if (!checkImports(source, constructorDeprecation.deprecatedParams)) {
    return false;
  }

  const constructorNode = findConstructor(nodes);
  if (!constructorNode) {
    return false;
  }

  if (
    !checkConstructorParameters(
      constructorNode,
      constructorDeprecation.deprecatedParams
    )
  ) {
    return false;
  }

  if (!checkSuper(constructorNode, constructorDeprecation.deprecatedParams)) {
    return false;
  }

  return true;
}

export function isInheriting(
  nodes: ts.Node[],
  inheritedClass: string
): boolean {
  const heritageClauseNodes = nodes.filter(
    (node) => node.kind === ts.SyntaxKind.HeritageClause
  );
  const heritageNodes = findMultiLevelNodesByTextAndKind(
    heritageClauseNodes,
    inheritedClass,
    ts.SyntaxKind.Identifier
  );
  return heritageNodes.length !== 0;
}

function checkImports(
  source: ts.SourceFile,
  parameterClassTypes: ClassType[]
): boolean {
  for (const classImport of parameterClassTypes) {
    if (
      classImport.importPath &&
      !isImported(source, classImport.className, classImport.importPath)
    ) {
      return false;
    }
  }
  return true;
}

function checkConstructorParameters(
  constructorNode: ts.Node,
  parameterClassTypes: ClassType[]
): boolean {
  const constructorParameters = findNodes(
    constructorNode,
    ts.SyntaxKind.Parameter
  );

  const foundClassTypes: ClassType[] = [];
  for (const parameterClassType of parameterClassTypes) {
    for (const constructorParameter of constructorParameters) {
      const constructorParameterType = findNodes(
        constructorParameter,
        ts.SyntaxKind.Identifier
      ).filter((node) => node.getText() === parameterClassType.className);

      if (constructorParameterType.length !== 0) {
        foundClassTypes.push(parameterClassType);
        /*
        the break is needed to cope with multiple parameters of one type,
        e.g. constructor migrations for
       constructor(
          protected cartStore: Store<StateWithMultiCart>,
          protected store: Store<StateWithConfigurator>,
          protected configuratorUtilsService: ConfiguratorUtilsService
        ) {}    */
        break;
      }
    }
  }

  return foundClassTypes.length === parameterClassTypes.length;
}

function isInjected(
  constructorNode: ts.Node,
  parameterClassType: ClassType
): boolean {
  const constructorParameters = findNodes(
    constructorNode,
    ts.SyntaxKind.Parameter
  );

  for (const constructorParameter of constructorParameters) {
    const constructorParameterType = findNodes(
      constructorParameter,
      ts.SyntaxKind.Identifier
    ).filter((node) => node.getText() === parameterClassType.className);

    if (constructorParameterType.length > 0) {
      return true;
    }
  }

  return false;
}

function checkSuper(
  constructorNode: ts.Node,
  parameterClassTypes: ClassType[]
): boolean {
  const constructorBlock = findNodes(constructorNode, ts.SyntaxKind.Block)[0];
  const callExpressions = findNodes(
    constructorBlock,
    ts.SyntaxKind.CallExpression
  );
  if (callExpressions.length === 0) {
    return false;
  }
  // super has to be the first expression in constructor
  const firstCallExpression = callExpressions[0];
  const superKeyword = findNodes(
    firstCallExpression,
    ts.SyntaxKind.SuperKeyword
  );
  if (superKeyword && superKeyword.length === 0) {
    return false;
  }

  const params = findNodes(firstCallExpression, ts.SyntaxKind.Identifier);
  if (params.length !== parameterClassTypes.length) {
    return false;
  }

  return true;
}

export function addConstructorParam(
  source: ts.SourceFile,
  sourcePath: string,
  constructorNode: ts.Node | undefined,
  paramToAdd: ClassType
): Change[] {
  if (!constructorNode) {
    throw new SchematicsException(`No constructor found in ${sourcePath}.`);
  }
  const changes: Change[] = [];
  if (!isInjected(constructorNode, paramToAdd)) {
    changes.push(
      injectService({
        constructorNode,
        path: sourcePath,
        serviceName: paramToAdd.className,
        modifier: 'no-modifier',
        propertyType: paramToAdd.literalInference,
        injectionToken: paramToAdd.injectionToken?.token,
        isArray: paramToAdd.injectionToken?.isArray,
      })
    );
  }

  if (
    paramToAdd.importPath &&
    !isImported(source, paramToAdd.className, paramToAdd.importPath)
  ) {
    changes.push(
      insertImport(
        source,
        sourcePath,
        paramToAdd.className,
        paramToAdd.importPath
      )
    );
  }
  if (paramToAdd.injectionToken?.token) {
    if (!isImported(source, INJECT_DECORATOR, ANGULAR_CORE)) {
      changes.push(
        insertImport(source, sourcePath, INJECT_DECORATOR, ANGULAR_CORE)
      );
    }

    /**
     * This is for the case when an injection token is the same as the import's type.
     * In this case we don't want to add two imports.
     * Ex: `@Inject(LaunchRenderStrategy) launchRenderStrategy: LaunchRenderStrategy[]`
     */
    if (
      paramToAdd.injectionToken.importPath &&
      paramToAdd.injectionToken.token !== paramToAdd.className &&
      !isImported(
        source,
        paramToAdd.injectionToken.token,
        paramToAdd.injectionToken.importPath
      )
    ) {
      changes.push(
        insertImport(
          source,
          sourcePath,
          paramToAdd.injectionToken.token,
          paramToAdd.injectionToken.importPath
        )
      );
    }
  }

  const paramName = getParamName(source, constructorNode, paramToAdd);
  changes.push(
    updateConstructorSuperNode(
      sourcePath,
      constructorNode,
      paramName || paramToAdd.className
    )
  );

  return changes;
}

export function removeConstructorParam(
  source: ts.SourceFile,
  sourcePath: string,
  constructorNode: ts.Node | undefined,
  paramToRemove: ClassType
): Change[] {
  if (!constructorNode) {
    throw new SchematicsException(`No constructor found in ${sourcePath}.`);
  }

  const changes: Change[] = [];

  if (shouldRemoveImportAndParam(source, paramToRemove)) {
    const importRemovalChange = removeImport(source, {
      className: paramToRemove.className,
      importPath: paramToRemove.importPath || '',
    });
    const injectImportRemovalChange = removeInjectImports(
      source,
      constructorNode,
      paramToRemove
    );
    const constructorParamRemovalChanges = removeConstructorParamInternal(
      sourcePath,
      constructorNode,
      paramToRemove
    );

    changes.push(
      importRemovalChange,
      ...constructorParamRemovalChanges,
      ...injectImportRemovalChange
    );
  }
  const paramName = getParamName(source, constructorNode, paramToRemove);
  if (!paramName) {
    return [new NoopChange()];
  }

  const superRemoval = removeParamFromSuper(
    sourcePath,
    constructorNode,
    paramName
  );
  changes.push(...superRemoval);

  return changes;
}

export function shouldRemoveDecorator(
  constructorNode: ts.Node,
  decoratorIdentifier: string
): boolean {
  const decoratorParameters = findNodes(
    constructorNode,
    ts.SyntaxKind.Decorator
  ).filter((x) => x.getText().includes(decoratorIdentifier));

  // if there are 0, or exactly 1 usage of the `decoratorIdentifier` in the whole class, we can safely remove it.
  return decoratorParameters.length < 2;
}

function getParamName(
  source: ts.SourceFile,
  constructorNode: ts.Node,
  classType: ClassType
): string | undefined {
  const nodes = getSourceNodes(source);

  const constructorParameters = findNodes(
    constructorNode,
    ts.SyntaxKind.Parameter
  );
  const classDeclarationNode = nodes.find(
    (node) => node.kind === ts.SyntaxKind.ClassDeclaration
  );
  if (!classDeclarationNode) {
    return undefined;
  }

  for (const constructorParameter of constructorParameters) {
    if (getClassName(constructorParameter) === classType.className) {
      const paramVariableNode = constructorParameter
        .getChildren()
        .find((node) => node.kind === ts.SyntaxKind.Identifier);
      const paramName = paramVariableNode
        ? paramVariableNode.getText()
        : undefined;
      return paramName;
    }
  }

  return undefined;
}

function getClassName(constructorParameter: ts.Node): string | undefined {
  const identifierNode = constructorParameter
    .getChildren()
    .find((node) => node.kind === ts.SyntaxKind.TypeReference)
    ?.getChildren()
    .find((node) => node.kind === ts.SyntaxKind.Identifier);

  return identifierNode ? identifierNode.getText() : undefined;
}

function shouldRemoveImportAndParam(
  source: ts.SourceFile,
  importToRemove: ClassType
): boolean {
  const nodes = getSourceNodes(source);
  const constructorNode = findConstructor(nodes);
  if (!constructorNode) {
    return true;
  }

  const classDeclarationNode = nodes.find(
    (node) => node.kind === ts.SyntaxKind.ClassDeclaration
  );
  if (!classDeclarationNode) {
    return true;
  }

  const constructorParameters = getConstructorParameterList(constructorNode);
  for (const constructorParameter of constructorParameters) {
    if (constructorParameter.getText().includes(importToRemove.className)) {
      const paramVariableNode = constructorParameter
        .getChildren()
        .find((node) => node.kind === ts.SyntaxKind.Identifier);
      const paramName = paramVariableNode ? paramVariableNode.getText() : '';

      const paramUsages = findNodes(
        classDeclarationNode,
        ts.SyntaxKind.Identifier
      ).filter((node) => node.getText() === paramName);
      // if there are more than two usages (injection and passing to super), then the param is used elsewhere in the class
      if (paramUsages.length > 2) {
        return false;
      }

      return true;
    }
  }

  return true;
}

export function removeInjectImports(
  source: ts.SourceFile,
  constructorNode: ts.Node,
  paramToRemove: ClassType
): Change[] {
  if (!paramToRemove.injectionToken) {
    return [new NoopChange()];
  }

  const importRemovalChange: Change[] = [];

  if (shouldRemoveDecorator(constructorNode, INJECT_DECORATOR)) {
    importRemovalChange.push(
      removeImport(source, {
        className: INJECT_DECORATOR,
        importPath: ANGULAR_CORE,
      })
    );
  }

  /**
   * This is for the case when an injection token is the same as the import's type.
   * In this case we don't want to have two import removal changes.
   * Ex: `@Inject(LaunchRenderStrategy) launchRenderStrategy: LaunchRenderStrategy[]`
   */
  if (
    paramToRemove.injectionToken.importPath &&
    paramToRemove.injectionToken.token !== paramToRemove.className
  ) {
    importRemovalChange.push(
      removeImport(source, {
        className: paramToRemove.injectionToken.token,
        importPath: paramToRemove.injectionToken.importPath,
      })
    );
  }

  return importRemovalChange;
}

export function removeImport(
  source: ts.SourceFile,
  importToRemove: { className?: string; importPath: string }
): Change {
  const importDeclarationNode = getImportDeclarationNode(
    source,
    importToRemove
  );
  if (!importDeclarationNode) {
    return new NoopChange();
  }

  // Handle cases where we want to remove the whole import,
  // not only a specific item (e.g. `import 'zone.js/node'`).
  if (!importToRemove.className) {
    return new RemoveChange(
      source.fileName,
      importDeclarationNode.getStart(),
      importDeclarationNode.getText()
    );
  }

  let position: number;
  const className = importToRemove.className;
  let toRemove = className;

  // Handle cases where we want to remove a namespace import (e.g. `import * as 'express'`).
  const namespaceImports = findNodes(
    importDeclarationNode,
    ts.SyntaxKind.NamespaceImport
  );
  if (namespaceImports.length > 0) {
    const namespaceImport = namespaceImports[0];
    const nameNode = findNode(
      namespaceImport,
      ts.SyntaxKind.Identifier,
      className
    );
    if (nameNode) {
      // If we found a matching namespace import, remove the whole import declaration
      position = importDeclarationNode.getStart();
      toRemove = importDeclarationNode.getText();
      return new RemoveChange(source.fileName, position, toRemove);
    }
  }

  // Handle cases where we want to remove a named import
  // (e.g. `import { join } from 'path'`).
  const importSpecifierNodes = findNodes(
    importDeclarationNode,
    ts.SyntaxKind.ImportSpecifier
  );
  if (importSpecifierNodes.length === 1) {
    // delete the whole import line
    position = importDeclarationNode.getStart();
    toRemove = importDeclarationNode.getText();
  } else {
    // delete only the specified import, and leave the rest
    const importSpecifier = importSpecifierNodes
      .map((node, i) => {
        const importNode = findNode(node, ts.SyntaxKind.Identifier, className);
        return {
          importNode,
          i,
        };
      })
      .filter((result) => result.importNode)[0];

    if (!importSpecifier.importNode) {
      return new NoopChange();
    }

    // in case the import that needs to be removed is in the middle, we need to remove the ',' that follows the found import
    if (importSpecifier.i !== importSpecifierNodes.length - 1) {
      toRemove += ',';
    }

    position = importSpecifier.importNode.getStart();
  }
  return new RemoveChange(source.fileName, position, toRemove);
}

export function removeImportUsingTsMorph(
  fileSource: import('ts-morph').SourceFile,
  { importPath, importName }: { importPath: string; importName: string }
): void {
  const importDeclaration = fileSource
    .getImportDeclarations()
    .find((imp) => imp.getModuleSpecifierValue() === importPath);

  if (importDeclaration) {
    const namedImports = importDeclaration.getNamedImports();
    const targetImport = namedImports.find(
      (imp) => imp.getName() === importName
    );

    if (targetImport) {
      targetImport.remove();

      // If no named imports left, remove the entire import declaration
      if (importDeclaration.getNamedImports().length === 0) {
        importDeclaration.remove();
      }
    }
  }
}

export function removeImportFromContent(
  updatedContent: string,
  importToRemove: { symbolName?: string; importPath: string }
): string {
  try {
    const sourceFile = parseTsFileContent(updatedContent);

    const change = removeImport(sourceFile, {
      className: importToRemove.symbolName,
      importPath: importToRemove.importPath,
    });

    if (change instanceof RemoveChange) {
      const searchText = change.toRemove;
      const searchIndex = updatedContent.indexOf(searchText);
      if (searchIndex !== -1) {
        updatedContent =
          updatedContent.slice(0, searchIndex) +
          updatedContent.slice(searchIndex + searchText.length);
      }
    }
  } catch (error) {
    throw new Error(
      `Could not remove the import declaration for ${importToRemove.symbolName} from ${importToRemove.importPath} - ERROR: ${error}`
    );
  }

  return updatedContent;
}

function getImportDeclarationNode(
  source: ts.SourceFile,
  importToCheck: { className?: string; importPath: string }
): ts.Node | undefined {
  if (!importToCheck.importPath) {
    return undefined;
  }

  // collect al the import declarations
  const importDeclarationNodes = getImportDeclarations(
    source,
    importToCheck.importPath
  );

  if (importDeclarationNodes.length === 0) {
    return undefined;
  }

  // find the one that contains the specified `importToCheck.className`
  let importDeclarationNode = importDeclarationNodes[0];
  for (const currentImportDeclaration of importDeclarationNodes) {
    const importIdentifiers = findNodes(
      currentImportDeclaration,
      ts.SyntaxKind.Identifier
    );
    const found = importIdentifiers.find(
      (node) => node.getText() === importToCheck.className
    );
    if (found) {
      importDeclarationNode = currentImportDeclaration;
      break;
    }
  }

  return importDeclarationNode;
}

function getConstructorParameterList(constructorNode: ts.Node): ts.Node[] {
  return ts.isConstructorDeclaration(constructorNode)
    ? Array.from(constructorNode.parameters)
    : [];
}

function removeConstructorParamInternal(
  sourcePath: string,
  constructorNode: ts.Node,
  importToRemove: ClassType
): Change[] {
  const constructorParameters = getConstructorParameterList(constructorNode);

  for (let i = 0; i < constructorParameters.length; i++) {
    const constructorParameter = constructorParameters[i];
    if (constructorParameter.getText().includes(importToRemove.className)) {
      const changes: RemoveChange[] = [];
      const parameterList = constructorNode
        .getChildren()
        .find(
          (node, index, children) =>
            node.kind === ts.SyntaxKind.SyntaxList &&
            children[index - 1]?.kind === ts.SyntaxKind.OpenParenToken
        );
      const commas =
        parameterList
          ?.getChildren()
          .filter((node) => node.kind === ts.SyntaxKind.CommaToken) ?? [];
      // Prefer the following comma, including a trailing comma on the only
      // remaining parameter. For a last parameter without one, remove the
      // preceding separator instead. Only inspect the parameter list itself.
      const comma = commas[i] ?? commas[i - 1];
      if (comma) {
        changes.push(new RemoveChange(sourcePath, comma.getStart(), ','));
      }

      changes.push(
        new RemoveChange(
          sourcePath,
          constructorParameter.getStart(),
          constructorParameter.getText()
        )
      );
      return changes;
    }
  }
  return [];
}

function removeParamFromSuper(
  sourcePath: string,
  constructorNode: ts.Node,
  paramName: string
): Change[] {
  const constructorBlock = findNodes(constructorNode, ts.SyntaxKind.Block)[0];
  const callExpressions = findNodes(
    constructorBlock,
    ts.SyntaxKind.CallExpression
  );
  if (callExpressions.length === 0) {
    throw new SchematicsException('No super() call found.');
  }

  const changes: Change[] = [];

  // `super()` has to be the first expression in constructor
  const firstCallExpression = callExpressions[0];
  const params = findNodes(firstCallExpression, ts.SyntaxKind.Identifier);
  const commas = findNodes(firstCallExpression, ts.SyntaxKind.CommaToken);
  for (let i = 0; i < params.length; i++) {
    const param = params[i];

    if (param.getText() === paramName) {
      if (i !== 0) {
        const previousCommaPosition = commas[i - 1].getStart();
        changes.push(new RemoveChange(sourcePath, previousCommaPosition, ','));
        // if removing the first param, cleanup the comma after it
      } else if (i === 0 && commas[i]) {
        // get the comma that matches the constructor parameter's position.
        // guarded with `commas[i]`: when this is the only remaining super()
        // argument (e.g. when every param is being removed) there is no
        // trailing comma to clean up.
        const comma = commas[i];
        changes.push(new RemoveChange(sourcePath, comma.getStart(), ','));
      }

      changes.push(new RemoveChange(sourcePath, param.getStart(), paramName));

      break;
    }
  }

  return changes;
}

function updateConstructorSuperNode(
  sourcePath: string,
  constructorNode: ts.Node,
  propertyName: string
): InsertChange {
  const callBlock = findNodes(constructorNode, ts.SyntaxKind.Block);
  propertyName = strings.camelize(propertyName);

  if (callBlock.length === 0) {
    throw new SchematicsException('No constructor body found.');
  }

  const callExpression = findNodes(callBlock[0], ts.SyntaxKind.CallExpression);

  // super has to be the first expression in constructor
  const firstCallExpression = callExpression[0];
  const superKeyword = findNodes(
    firstCallExpression,
    ts.SyntaxKind.SuperKeyword
  );

  if (superKeyword && superKeyword.length === 0) {
    throw new SchematicsException('No super() call found.');
  }

  let toInsert = '';
  let position: number;
  const params = findNodes(firstCallExpression, ts.SyntaxKind.Identifier);
  // just an empty super() call, without any params passed to it
  if (params.length === 0) {
    position = superKeyword[0].end + 1;
  } else {
    const lastParam = params[params.length - 1];
    toInsert += ', ';
    position = lastParam.end;
  }

  toInsert += propertyName;
  return new InsertChange(sourcePath, position, toInsert);
}

export function injectService(
  config: InjectServiceConfiguration
): InsertChange {
  if (!config.constructorNode) {
    throw new SchematicsException(`No constructor found in ${config.path}.`);
  }

  const constructorParameters = getConstructorParameterList(
    config.constructorNode
  );

  let toInsert = '';
  let position = config.constructorNode.getStart() + 'constructor('.length;
  if (constructorParameters.length > 0) {
    toInsert += ', ';
    const lastParam = constructorParameters[constructorParameters.length - 1];
    position = lastParam.end;
  }

  config.propertyName = config.propertyName
    ? strings.camelize(config.propertyName)
    : strings.camelize(config.serviceName);

  config.propertyType =
    config.propertyType ?? strings.classify(config.serviceName);

  if (config.injectionToken) {
    toInsert += `@Inject(${config.injectionToken}) `;
  }
  if (config.modifier !== 'no-modifier') {
    toInsert += `${config.modifier} `;
  }
  toInsert += `${config.propertyName}: ${config.propertyType}`;

  if (config.isArray) {
    toInsert += '[]';
  }

  return new InsertChange(config.path, position, toInsert);
}

export function buildSpartacusComment(comment: string): string {
  return `// ${TODO_SPARTACUS} ${comment}\n`;
}

export function insertCommentAboveConfigProperty(
  sourcePath: string,
  source: ts.SourceFile,
  identifierName: string,
  comment: string
): Change[] {
  const identifierNodes = new Set<ts.Node>();
  getSourceNodes(source)
    .filter((node) => node.kind === ts.SyntaxKind.ObjectLiteralExpression)
    .forEach((objectLiteralNode) =>
      findNodes(objectLiteralNode, ts.SyntaxKind.Identifier)
        .filter((node) => node.getText() === identifierName)
        .forEach((idNode) => identifierNodes.add(idNode))
    );

  const changes: Change[] = [];
  identifierNodes.forEach((n) =>
    changes.push(
      new InsertChange(
        sourcePath,
        getLineStartFromTSFile(source, n.getStart()),
        `${comment}`
      )
    )
  );
  return changes;
}

export function insertCommentAboveIdentifier(
  sourcePath: string,
  source: ts.SourceFile,
  identifierName: string,
  comment: string,
  identifierType = ts.SyntaxKind.Identifier
): Change[] {
  const identifierNodes: ts.Node[] = [];

  getSourceNodes(source).forEach((node) => {
    if (node.kind !== ts.SyntaxKind.ClassDeclaration) {
      return;
    }

    identifierNodes.push(
      ...findNodes(node, identifierType).filter(
        (identifierNode) => identifierNode.getText() === identifierName
      )
    );
  });

  return insertCommentsAboveNodes(sourcePath, source, identifierNodes, comment);
}

function insertCommentsAboveNodes(
  sourcePath: string,
  source: ts.SourceFile,
  nodes: readonly ts.Node[],
  comment: string
): InsertChange[] {
  if (nodes.length === 0) {
    return [];
  }

  const existingComments = getLeadingCommentsByLine(source);
  const positions = new Set<number>();
  const changes: InsertChange[] = [];
  const expectedComment = `\n${normalizeComment(comment)}\n`;

  for (const node of nodes) {
    const position = getCommentInsertionPosition(source, node);
    if (positions.has(position)) {
      continue;
    }
    positions.add(position);

    const precedingComments = `\n${existingComments.get(position) ?? ''}\n`;
    if (!precedingComments.includes(expectedComment)) {
      const content =
        position === getLineStartFromTSFile(source, position)
          ? comment
          : `\n${comment}`;
      changes.push(new InsertChange(sourcePath, position, content));
    }
  }

  return changes;
}

function getCommentInsertionPosition(
  source: ts.SourceFile,
  node: ts.Node
): number {
  let anchor = node;
  while (
    anchor.parent &&
    !ts.isStatement(anchor) &&
    !ts.isClassElement(anchor)
  ) {
    anchor = anchor.parent;
  }

  if (ts.isClassDeclaration(anchor)) {
    return getLineStartFromTSFile(source, node.getStart());
  }

  const position = anchor.getStart();
  const lineStart = getLineStartFromTSFile(source, position);
  // Split inline statements so formatting keeps the comment with its reference.
  return source.text.slice(lineStart, position).trim() ? position : lineStart;
}

function normalizeComment(comment: string): string {
  return comment
    .trim()
    .split(/\r?\n/)
    .map((line) => line.trim())
    .join('\n');
}

/** Associates leading comments with their next code line, excluding trailing comments. */
function getLeadingCommentsByLine(source: ts.SourceFile): Map<number, string> {
  const scanner = ts.createScanner(
    ts.ScriptTarget.Latest,
    false,
    source.languageVariant,
    source.text
  );
  const result = new Map<number, string>();
  let comments: string[] = [];
  let lineHasCode = false;

  for (
    let token = scanner.scan();
    token !== ts.SyntaxKind.EndOfFileToken;
    token = scanner.scan()
  ) {
    switch (token) {
      case ts.SyntaxKind.NewLineTrivia:
        lineHasCode = false;
        break;
      case ts.SyntaxKind.WhitespaceTrivia:
        break;
      case ts.SyntaxKind.SingleLineCommentTrivia:
      case ts.SyntaxKind.MultiLineCommentTrivia:
        if (lineHasCode) {
          comments = [];
        } else {
          comments.push(scanner.getTokenText());
        }
        if (scanner.getTokenText().includes('\n')) {
          lineHasCode = false;
        }
        break;
      default:
        if (comments.length > 0) {
          result.set(
            getLineStartFromTSFile(source, scanner.getTokenStart()),
            normalizeComment(comments.join('\n'))
          );
        }
        comments = [];
        lineHasCode = true;
    }
  }

  return result;
}

function getImportDeclarations(
  source: ts.SourceFile,
  importPath: string
): ts.ImportDeclaration[] {
  const imports = getSourceNodes(source).filter(
    (node) => node.kind === ts.SyntaxKind.ImportDeclaration
  );
  return imports.filter((imp) =>
    ((imp as ts.ImportDeclaration).moduleSpecifier as ts.StringLiteral)
      .getText()
      .includes(importPath)
  ) as ts.ImportDeclaration[];
}

function filterNamespacedImports(
  imports: ts.ImportDeclaration[]
): ts.ImportDeclaration[] {
  return imports
    .filter((imp) => (imp.importClause?.namedBindings as any)?.name)
    .filter(Boolean);
}

function filterNamedImports(
  imports: ts.ImportDeclaration[]
): ts.ImportDeclaration[] {
  return imports
    .filter((imp) => (imp.importClause?.namedBindings as any)?.elements)
    .filter(Boolean);
}

export function insertCommentAboveImportIdentifier(
  sourcePath: string,
  source: ts.SourceFile,
  identifierName: string,
  importPath: string,
  comment: string
): Change[] {
  const imports = getImportDeclarations(source, importPath);
  const namedImports = filterNamedImports(imports);
  const namespacedImports = filterNamespacedImports(imports);

  const namespacedIdentifiers = namespacedImports
    .map((imp) => (imp.importClause?.namedBindings as any)?.name?.escapedText)
    .filter(Boolean);
  const namedImportsWithIdentifierName = namedImports.filter((imp) =>
    findNodes(imp, ts.SyntaxKind.ImportSpecifier).find(
      (node) => (node as any).name.escapedText === identifierName
    )
  );

  const propertyAccessExpressions = getSourceNodes(source).filter(
    (node) => node.kind === ts.SyntaxKind.PropertyAccessExpression
  );

  const accessPropertiesToIdentifierName = propertyAccessExpressions
    .filter((member) =>
      namespacedIdentifiers.includes((member as any)?.expression?.escapedText)
    )
    .filter((member) => identifierName === (member as any)?.name?.escapedText)
    .filter(Boolean);

  return insertCommentsAboveNodes(
    sourcePath,
    source,
    [...namedImportsWithIdentifierName, ...accessPropertiesToIdentifierName],
    comment
  );
}

export function findMultiLevelNodesByTextAndKind(
  nodes: ts.Node[],
  text: string,
  syntaxKind: ts.SyntaxKind
): ts.Node[] {
  const result: ts.Node[] = [];
  for (const node of nodes) {
    result.push(
      ...findNodes(node, syntaxKind).filter((n) => n.getText() === text)
    );
  }
  return result;
}

function getLineStartFromTSFile(
  source: ts.SourceFile,
  position: number
): number {
  const lac = source.getLineAndCharacterOfPosition(position);
  return source.getPositionOfLineAndCharacter(lac.line, 0);
}

// as this is copied from https://github.com/angular/angular-cli/blob/master/packages/schematics/angular/app-shell/index.ts#L211, no need to test Angular's code
export function getMetadataProperty(
  metadata: ts.Node,
  propertyName: string
): ts.PropertyAssignment {
  const properties = (metadata as ts.ObjectLiteralExpression).properties;
  const property = properties.filter((prop) => {
    if (!ts.isPropertyAssignment(prop)) {
      return false;
    }
    const name = prop.name;
    switch (name.kind) {
      case ts.SyntaxKind.Identifier:
        return (name as ts.Identifier).getText() === propertyName;
      case ts.SyntaxKind.StringLiteral:
        return (name as ts.StringLiteral).text === propertyName;
    }

    return false;
  })[0];

  return property as ts.PropertyAssignment;
}

export function getServerTsPath(host: Tree): string | undefined {
  const projectName = getDefaultProjectNameFromWorkspace(host);
  const angularJson = getAngularJsonFile(host);

  return angularJson.projects[projectName].architect?.server?.options?.main;
}

/**
 * Takes a string of content and returns a ts.SourceFile object.
 * This is useful for creating a temporary source file for AST operations.
 */
export function parseTsFileContent(fileContent: string): ts.SourceFile {
  return ts.createSourceFile('', fileContent, ts.ScriptTarget.Latest, true);
}
