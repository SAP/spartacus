/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { getSystemPath } from '@angular-devkit/core';
import { TempScopedNodeJsSyncHost } from '@angular-devkit/core/node/testing';
import { HostTree, Tree } from '@angular-devkit/schematics';
import {
  SchematicTestRunner,
  UnitTestTree,
} from '@angular-devkit/schematics/testing';
import * as shx from 'shelljs';
import ts from 'typescript';
import { runMigration, writeFile } from '../../../shared/utils/test-utils';

const MIGRATION_SCRIPT_NAME = 'migration-v221121_24-constructor-deprecations';

/**
 * A customer class extending a Spartacus component that was migrated to
 * inject() in Angular 22. Its super() passes exactly the deps the base used
 * to declare, so the migration should strip them from super() (and the
 * constructor params, which are only used to pass through to super()).
 */
const CUSTOMER_EXTENDS_ADD_TO_CART = `
import { ChangeDetectorRef } from '@angular/core';
import {
  AddToCartComponent,
} from '@spartacus/cart/base/components/add-to-cart';
import { ActiveCartFacade } from '@spartacus/cart/base/root';
import {
  CmsComponentData,
  CurrentProductService,
  ProductListItemContext,
} from '@spartacus/storefront';
import { EventService } from '@spartacus/core';
export class MyAddToCart extends AddToCartComponent {
  constructor(
    currentProductService: CurrentProductService,
    cd: ChangeDetectorRef,
    activeCartFacade: ActiveCartFacade,
    component: CmsComponentData<any>,
    eventService: EventService,
    productListItemContext: ProductListItemContext
  ) {
    super(
      currentProductService,
      cd,
      activeCartFacade,
      component,
      eventService,
      productListItemContext
    );
  }
}
`;

/**
 * A customer subclass that ALSO injects its own extra dependency, but still
 * passes exactly the base's deps to super(). The migration strips the base
 * params from super() + the constructor and KEEPS the customer's own dep.
 */
const CUSTOMER_WITH_OWN_EXTRA_DEP = `
import { ChangeDetectorRef } from '@angular/core';
import {
  AddToCartComponent,
} from '@spartacus/cart/base/components/add-to-cart';
import { ActiveCartFacade } from '@spartacus/cart/base/root';
import {
  CmsComponentData,
  CurrentProductService,
  ProductListItemContext,
} from '@spartacus/storefront';
import { EventService } from '@spartacus/core';
import { MyOwnService } from './my-own.service';
export class MyAddToCart extends AddToCartComponent {
  constructor(
    currentProductService: CurrentProductService,
    cd: ChangeDetectorRef,
    activeCartFacade: ActiveCartFacade,
    component: CmsComponentData<any>,
    eventService: EventService,
    productListItemContext: ProductListItemContext,
    protected myOwnService: MyOwnService
  ) {
    super(
      currentProductService,
      cd,
      activeCartFacade,
      component,
      eventService,
      productListItemContext
    );
  }
}
`;

/**
 * A customer subclass whose super() passes a DIFFERENT number of args than
 * the base used to declare (here: only 2). The arg count doesn't match the
 * deprecated-params fingerprint, so the migration SAFELY SKIPS it — no risky
 * auto-edit; the customer resolves it manually per the migration guide.
 */
const CUSTOMER_ARG_COUNT_MISMATCH = `
import { ChangeDetectorRef } from '@angular/core';
import {
  AddToCartComponent,
} from '@spartacus/cart/base/components/add-to-cart';
import { CurrentProductService } from '@spartacus/storefront';
export class MyAddToCart extends AddToCartComponent {
  constructor(
    currentProductService: CurrentProductService,
    cd: ChangeDetectorRef
  ) {
    super(currentProductService, cd);
  }
}
`;

const NOT_EXTENDING_SPARTACUS = `
export class Standalone {
  constructor(private foo: unknown) {}
}
`;

describe('Angular 22 inject() constructor migration (221121_24)', () => {
  let host: TempScopedNodeJsSyncHost;
  let appTree = Tree.empty() as UnitTestTree;
  let schematicRunner: SchematicTestRunner;
  let tmpDirPath: string;
  let previousWorkingDir: string;

  beforeEach(() => {
    schematicRunner = new SchematicTestRunner(
      'test',
      require.resolve('../../test/migrations-test.json')
    );
    host = new TempScopedNodeJsSyncHost();
    appTree = new UnitTestTree(new HostTree(host));

    writeFile(
      host,
      '/tsconfig.json',
      JSON.stringify({ compilerOptions: { lib: ['es2015'] } })
    );
    writeFile(
      host,
      '/angular.json',
      JSON.stringify({
        projects: {
          'spartacus-test': {
            sourceRoot: 'src',
            test: {
              architect: {
                build: { options: { tsConfig: './tsconfig.json' } },
              },
            },
          },
        },
      })
    );

    previousWorkingDir = shx.pwd();
    tmpDirPath = getSystemPath(host.root);
    shx.cd(tmpDirPath);
  });

  afterEach(() => {
    shx.cd(previousWorkingDir);
    shx.rm('-r', tmpDirPath);
  });

  it('strips super() args + constructor params when a customer extends a migrated class', async () => {
    writeFile(host, '/src/index.ts', CUSTOMER_EXTENDS_ADD_TO_CART);

    await runMigration(appTree, schematicRunner, MIGRATION_SCRIPT_NAME);

    const content = appTree.readContent('/src/index.ts');
    // all six pass-through params are gone from super()
    expect(content).not.toContain('currentProductService');
    expect(content).not.toContain('activeCartFacade');
    expect(content).not.toContain('productListItemContext');
    // super() is now empty
    expect(content).toMatch(/super\(\s*\)/);
  });

  it('migrates a subclass that also has its own dependency, keeping the own dep', async () => {
    writeFile(host, '/src/index.ts', CUSTOMER_WITH_OWN_EXTRA_DEP);

    await runMigration(appTree, schematicRunner, MIGRATION_SCRIPT_NAME);

    const content = appTree.readContent('/src/index.ts');
    // base deps stripped from super()
    expect(content).not.toContain('currentProductService');
    expect(content).not.toContain('productListItemContext');
    // customer's own dependency is preserved
    expect(content).toContain('myOwnService: MyOwnService');
    expect(content).toMatch(/super\(\s*\)/);
  });

  it('produces valid TypeScript when all constructor parameters have a trailing comma', async () => {
    writeFile(
      host,
      '/src/index.ts',
      CUSTOMER_EXTENDS_ADD_TO_CART.replace(
        'productListItemContext: ProductListItemContext\n',
        'productListItemContext: ProductListItemContext,\n'
      )
    );

    await runMigration(appTree, schematicRunner, MIGRATION_SCRIPT_NAME);

    const content = appTree.readContent('/src/index.ts');
    expect(
      ts.transpileModule(content, { reportDiagnostics: true }).diagnostics
    ).toEqual([]);
    expect(content).not.toContain('productListItemContext');
    expect(content).toMatch(/constructor\(\s*\)/);
  });

  it('keeps a trailing comma on a remaining customer dependency', async () => {
    writeFile(
      host,
      '/src/index.ts',
      CUSTOMER_WITH_OWN_EXTRA_DEP.replace(
        'protected myOwnService: MyOwnService\n',
        'protected myOwnService: MyOwnService,\n'
      )
    );

    await runMigration(appTree, schematicRunner, MIGRATION_SCRIPT_NAME);

    const content = appTree.readContent('/src/index.ts');
    expect(
      ts.transpileModule(content, { reportDiagnostics: true }).diagnostics
    ).toEqual([]);
    expect(content).toContain('myOwnService: MyOwnService');
    expect(content).not.toContain('currentProductService');
  });

  it.each(['public', 'protected'])(
    'preserves customer dependencies in a %s constructor with trailing commas',
    async (modifier) => {
      writeFile(
        host,
        '/src/index.ts',
        CUSTOMER_WITH_OWN_EXTRA_DEP.replace(
          'constructor(',
          `${modifier} constructor(`
        ).replace(
          'protected myOwnService: MyOwnService\n',
          'protected myOwnService: MyOwnService,\n'
        )
      );

      await runMigration(appTree, schematicRunner, MIGRATION_SCRIPT_NAME);

      const content = appTree.readContent('/src/index.ts');
      expect(
        ts.transpileModule(content, { reportDiagnostics: true }).diagnostics
      ).toEqual([]);
      expect(content).toContain(`${modifier} constructor(`);
      expect(content).toContain('protected myOwnService: MyOwnService,');
      expect(content).not.toContain('currentProductService');
      expect(content).toMatch(/super\(\s*\)/);
    }
  );

  it('safely skips a subclass whose super() arg count does not match', async () => {
    writeFile(host, '/src/index.ts', CUSTOMER_ARG_COUNT_MISMATCH);

    await runMigration(appTree, schematicRunner, MIGRATION_SCRIPT_NAME);

    const content = appTree.readContent('/src/index.ts');
    // unchanged — arg count didn't match the deprecated fingerprint
    expect(content).toEqual(CUSTOMER_ARG_COUNT_MISMATCH);
  });

  it('skips classes that do not extend a Spartacus class', async () => {
    writeFile(host, '/src/index.ts', NOT_EXTENDING_SPARTACUS);

    await runMigration(appTree, schematicRunner, MIGRATION_SCRIPT_NAME);

    const content = appTree.readContent('/src/index.ts');
    expect(content).toEqual(NOT_EXTENDING_SPARTACUS);
  });

  it('migrates the matching class when an unrelated class appears first', async () => {
    writeFile(
      host,
      '/src/index.ts',
      NOT_EXTENDING_SPARTACUS + CUSTOMER_EXTENDS_ADD_TO_CART
    );
    await runMigration(appTree, schematicRunner, MIGRATION_SCRIPT_NAME);
    const content = appTree.readContent('/src/index.ts');
    expect(content).toContain(NOT_EXTENDING_SPARTACUS);
    expect(content).toMatch(/super\(\s*\)/);
    expect(content).not.toContain('currentProductService');
  });

  it('migrates two direct customer subclasses in the same file', async () => {
    const secondClass = CUSTOMER_WITH_OWN_EXTRA_DEP.slice(
      CUSTOMER_WITH_OWN_EXTRA_DEP.indexOf('export class')
    ).replace('MyAddToCart', 'AnotherAddToCart');
    writeFile(host, '/src/index.ts', CUSTOMER_WITH_OWN_EXTRA_DEP + secondClass);
    await runMigration(appTree, schematicRunner, MIGRATION_SCRIPT_NAME);
    const content = appTree.readContent('/src/index.ts');
    expect(content.match(/super\(\s*\)/g)).toHaveLength(2);
    expect(content.match(/myOwnService: MyOwnService/g)).toHaveLength(2);
    expect(content).not.toContain('currentProductService');
  });

  it('recognizes an aliased public base-class import', async () => {
    const fixture = CUSTOMER_EXTENDS_ADD_TO_CART.replace(
      'AddToCartComponent,',
      'AddToCartComponent as BaseCart,'
    ).replace('extends AddToCartComponent', 'extends BaseCart');
    writeFile(host, '/src/index.ts', fixture);
    await runMigration(appTree, schematicRunner, MIGRATION_SCRIPT_NAME);
    const content = appTree.readContent('/src/index.ts');
    expect(content).toContain('extends BaseCart');
    expect(content).toMatch(/super\(\s*\)/);
    expect(content).not.toContain('currentProductService');
  });

  it('keeps a customer dependency with the same type as a removed base dependency', async () => {
    const fixture = CUSTOMER_EXTENDS_ADD_TO_CART.replace(
      'productListItemContext: ProductListItemContext',
      'productListItemContext: ProductListItemContext, protected ownEvents: EventService'
    );
    writeFile(host, '/src/index.ts', fixture);
    await runMigration(appTree, schematicRunner, MIGRATION_SCRIPT_NAME);
    const content = appTree.readContent('/src/index.ts');
    expect(content).toContain('ownEvents: EventService');
    expect(content).toMatch(/super\(\s*\)/);
    expect(content).toContain('import { EventService }');
  });

  it('retains constructor-body references while removing base super arguments', async () => {
    const fixture = CUSTOMER_EXTENDS_ADD_TO_CART.replace(
      '    );',
      '    ); console.log(eventService);'
    );
    writeFile(host, '/src/index.ts', fixture);
    await runMigration(appTree, schematicRunner, MIGRATION_SCRIPT_NAME);
    const content = appTree.readContent('/src/index.ts');
    expect(content).toContain('eventService: EventService');
    expect(content).toContain('console.log(eventService)');
    expect(content).toMatch(/super\(\s*\)/);
  });

  it('is idempotent', async () => {
    writeFile(host, '/src/index.ts', CUSTOMER_WITH_OWN_EXTRA_DEP);
    await runMigration(appTree, schematicRunner, MIGRATION_SCRIPT_NAME);
    const once = appTree.readContent('/src/index.ts');
    await runMigration(appTree, schematicRunner, MIGRATION_SCRIPT_NAME);
    expect(appTree.readContent('/src/index.ts')).toEqual(once);
  });

  it('preserves shared dependency imports used by a non-migrated class', async () => {
    const other =
      'export class Other { constructor(private events: EventService) {} }';
    writeFile(host, '/src/index.ts', CUSTOMER_EXTENDS_ADD_TO_CART + other);
    await runMigration(appTree, schematicRunner, MIGRATION_SCRIPT_NAME);
    const content = appTree.readContent('/src/index.ts');
    expect(content).toContain(other);
    expect(content).toContain('import { EventService }');
    expect(content).toMatch(/super\(\s*\)/);
  });

  it('removes the pass-through parameter when a customer parameter of the same type appears first', async () => {
    const fixture = CUSTOMER_EXTENDS_ADD_TO_CART.replace(
      'constructor(',
      'constructor(protected ownEvents: EventService,'
    );
    writeFile(host, '/src/index.ts', fixture);
    await runMigration(appTree, schematicRunner, MIGRATION_SCRIPT_NAME);
    const content = appTree.readContent('/src/index.ts');
    expect(content).toContain('ownEvents: EventService');
    expect(content).not.toContain('eventService: EventService');
    expect(content).toMatch(/super\(\s*\)/);
  });

  it('recognizes aliased dependency types and removes their unused imports', async () => {
    const fixture = CUSTOMER_EXTENDS_ADD_TO_CART.replace(
      '{ EventService }',
      '{ EventService as Events }'
    ).replace('eventService: EventService', 'eventService: Events');
    writeFile(host, '/src/index.ts', fixture);
    await runMigration(appTree, schematicRunner, MIGRATION_SCRIPT_NAME);
    const content = appTree.readContent('/src/index.ts');
    expect(content).not.toContain('Events');
    expect(content).toMatch(/super\(\s*\)/);
  });

  it.each([
    ['reordered arguments', 'cd, currentProductService'],
    ['argument expressions', 'currentProductService, getDetector(cd)'],
  ])('leaves %s for manual review', async (_, replacement) => {
    const fixture = CUSTOMER_EXTENDS_ADD_TO_CART.replace(
      'currentProductService,\n      cd',
      replacement
    );
    writeFile(host, '/src/index.ts', fixture);
    await runMigration(appTree, schematicRunner, MIGRATION_SCRIPT_NAME);
    expect(appTree.readContent('/src/index.ts')).toEqual(fixture);
  });

  it('keeps a parameter property used by a customer method', async () => {
    const fixture = CUSTOMER_EXTENDS_ADD_TO_CART.replace(
      'eventService: EventService',
      'protected eventService: EventService'
    );
    const withMethod = fixture.replace(
      /\n}\s*$/,
      '\n  publish() { return this.eventService; }\n}\n'
    );
    writeFile(host, '/src/index.ts', withMethod);
    await runMigration(appTree, schematicRunner, MIGRATION_SCRIPT_NAME);
    const content = appTree.readContent('/src/index.ts');
    expect(content).toContain('protected eventService: EventService');
    expect(content).toContain('return this.eventService');
    expect(content).toMatch(/super\(\s*\)/);
  });

  it.each(['public', 'protected', 'private', 'readonly'])(
    'preserves a %s customer parameter property used outside this class',
    async (modifier) => {
      const fixture = CUSTOMER_EXTENDS_ADD_TO_CART.replace(
        'eventService: EventService',
        modifier + ' eventService: EventService'
      );
      writeFile(host, '/src/index.ts', fixture);
      await runMigration(appTree, schematicRunner, MIGRATION_SCRIPT_NAME);
      const once = appTree.readContent('/src/index.ts');
      expect(once).toContain(modifier + ' eventService: EventService');
      expect(once).toContain('import { EventService }');
      expect(once).toMatch(/super\(\s*\)/);
      await runMigration(appTree, schematicRunner, MIGRATION_SCRIPT_NAME);
      expect(appTree.readContent('/src/index.ts')).toEqual(once);
    }
  );

  it('preserves provider overrides and initialization after super', async () => {
    const providers =
      'export const providers = [MyAddToCart, { provide: AddToCartComponent, useExisting: MyAddToCart }];';
    const fixture =
      CUSTOMER_WITH_OWN_EXTRA_DEP.replace(
        '    );',
        '    ); this.myOwnService.initialize();'
      ) + providers;
    writeFile(host, '/src/index.ts', fixture);
    await runMigration(appTree, schematicRunner, MIGRATION_SCRIPT_NAME);
    const content = appTree.readContent('/src/index.ts');
    expect(content).toContain(providers);
    expect(content).toContain('protected myOwnService: MyOwnService');
    expect(content).toMatch(/super\(\s*\); this.myOwnService.initialize\(\);/);
  });

  it.each([
    [
      'customer barrel',
      CUSTOMER_EXTENDS_ADD_TO_CART.replace(
        '@spartacus/cart/base/components/add-to-cart',
        './barrel'
      ),
    ],
    [
      'namespace base',
      CUSTOMER_EXTENDS_ADD_TO_CART.replace(
        'import {\n  AddToCartComponent,\n} from',
        'import * as cart from'
      ).replace(
        'extends AddToCartComponent',
        'extends cart.AddToCartComponent'
      ),
    ],
    [
      'narrowed dependency',
      CUSTOMER_EXTENDS_ADD_TO_CART.replace(
        'eventService: EventService',
        'eventService: CustomEvents'
      ),
    ],
    [
      'indirect inheritance',
      CUSTOMER_EXTENDS_ADD_TO_CART.replace(
        'export class MyAddToCart extends AddToCartComponent',
        'export class Intermediate extends AddToCartComponent {}\nexport class MyAddToCart extends Intermediate'
      ),
    ],
  ])(
    'leaves %s unchanged for the documented manual recipe',
    async (_, fixture) => {
      writeFile(host, '/src/index.ts', fixture);
      await runMigration(appTree, schematicRunner, MIGRATION_SCRIPT_NAME);
      expect(appTree.readContent('/src/index.ts')).toEqual(fixture);
    }
  );

  it.each([
    [
      'customer type with a framework name',
      CUSTOMER_EXTENDS_ADD_TO_CART.replace(
        "{ EventService } from '@spartacus/core'",
        "{ EventService } from './customer-events'"
      ),
    ],
    [
      'local class with a framework name',
      CUSTOMER_EXTENDS_ADD_TO_CART.replace(
        "import { EventService } from '@spartacus/core';",
        "import { EventService as FrameworkEvents } from '@spartacus/core';\nclass EventService extends FrameworkEvents {}"
      ),
    ],
    [
      'custom DI token',
      CUSTOMER_EXTENDS_ADD_TO_CART.replace(
        '{ ChangeDetectorRef }',
        '{ ChangeDetectorRef, Inject, InjectionToken }'
      )
        .replace(
          'export class MyAddToCart',
          "const CUSTOM_EVENTS = new InjectionToken<EventService>('customer events');\nexport class MyAddToCart"
        )
        .replace(
          'eventService: EventService',
          '@Inject(CUSTOM_EVENTS) eventService: EventService'
        ),
    ],
    [
      'customer injector scope',
      CUSTOMER_EXTENDS_ADD_TO_CART.replace(
        '{ ChangeDetectorRef }',
        '{ ChangeDetectorRef, SkipSelf }'
      ).replace(
        'eventService: EventService',
        '@SkipSelf() eventService: EventService'
      ),
    ],
  ])(
    'preserves %s for explicit provider identity review',
    async (_, fixture) => {
      writeFile(host, '/src/index.ts', fixture);
      await runMigration(appTree, schematicRunner, MIGRATION_SCRIPT_NAME);
      expect(appTree.readContent('/src/index.ts')).toEqual(fixture);
    }
  );
  it('warns and preserves constructor overload signatures for manual review', async () => {
    const fixture = CUSTOMER_EXTENDS_ADD_TO_CART.replace(
      '  constructor(',
      '  constructor(...args: unknown[]);\n  constructor('
    );
    writeFile(host, '/src/index.ts', fixture);
    const warnings: string[] = [];
    const subscription = schematicRunner.logger.subscribe((entry) =>
      warnings.push(entry.message)
    );
    await runMigration(appTree, schematicRunner, MIGRATION_SCRIPT_NAME);
    expect(appTree.readContent('/src/index.ts')).toBe(fixture);
    expect(
      warnings.some((message) => message.includes('constructor overloads'))
    ).toBe(true);
    subscription.unsubscribe();
  });

  it('preserves a same-named dependency imported from another framework module', async () => {
    const fixture = CUSTOMER_EXTENDS_ADD_TO_CART.replace(
      "import { EventService } from '@spartacus/core';",
      "import { EventService } from '@spartacus/customer-events';"
    );
    expect(fixture).not.toBe(CUSTOMER_EXTENDS_ADD_TO_CART);
    writeFile(host, '/src/index.ts', fixture);
    await runMigration(appTree, schematicRunner, MIGRATION_SCRIPT_NAME);
    expect(appTree.readContent('/src/index.ts')).toBe(fixture);
  });
});
