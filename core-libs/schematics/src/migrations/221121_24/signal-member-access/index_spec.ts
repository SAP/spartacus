/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { Tree } from '@angular-devkit/schematics';
import { SchematicTestRunner } from '@angular-devkit/schematics/testing';
import { join } from 'path';
import { GENERATED_SIGNAL_MEMBERS } from './data/generated-signal-members';

const MIGRATION = '14-migration-v221121_24-signal-member-access';
const FILE = '/src/app/custom/custom.ts';

async function migrate(
  source: string,
  extraFiles: Record<string, string> = {}
): Promise<Tree> {
  const tree = Tree.empty();
  tree.create(
    '/angular.json',
    JSON.stringify({
      version: 1,
      projects: {
        app: {
          root: '',
          sourceRoot: 'src',
          projectType: 'application',
          architect: {},
        },
      },
    })
  );
  tree.create(FILE, source);
  for (const [path, content] of Object.entries(extraFiles)) {
    tree.create(path, content);
  }
  const runner = new SchematicTestRunner(
    'migrations',
    join(__dirname, '../../migrations.json')
  );
  return runner.runSchematic(MIGRATION, {}, tree);
}

async function migrateText(source: string): Promise<string> {
  return (await migrate(source)).readText(FILE);
}

describe('Signal member access migration', () => {
  it('has generated data for the known members', () => {
    const navigation = GENERATED_SIGNAL_MEMBERS.find(
      (item) =>
        item.class === 'NavigationUIComponent' &&
        item.importPath === '@spartacus/storefront'
    );
    expect(navigation?.members).toContainEqual({
      name: 'isOpen',
      kind: 'model',
    });
    expect(navigation?.members).toContainEqual({
      name: 'flyout',
      kind: 'input',
    });
    const focus = GENERATED_SIGNAL_MEMBERS.find(
      (item) => item.class === 'FocusDirective'
    );
    expect(focus?.members).toContainEqual({ name: 'tabindex', kind: 'model' });
  });

  it('calls a member read through an injected Spartacus component', async () => {
    const migrated =
      await migrateText(`import { Directive, inject } from '@angular/core';
import { NavigationUIComponent } from '@spartacus/storefront';

@Directive({ selector: '[appDismiss]' })
export class DismissDirective {
  private readonly navigation = inject(NavigationUIComponent);

  onKeydown(event: KeyboardEvent, inside: boolean): void {
    if (event.key !== 'Escape' || (!this.navigation.isOpen && !inside)) return;
    const flyout = this.navigation.flyout ? 'flyout' : 'static';
    console.log(flyout);
  }
}
`);
    expect(migrated).toContain('(!this.navigation.isOpen() && !inside)');
    expect(migrated).toContain('this.navigation.flyout() ?');
  });

  it('updates reads and model writes in a subclass', async () => {
    const migrated =
      await migrateText(`import { Component } from '@angular/core';
import { NavigationUIComponent as Base } from '@spartacus/storefront';

@Component({ selector: 'app-nav', template: '' })
export class CustomNavigationComponent extends Base {
  toggle(): void {
    this.isOpen = !this.isOpen;
    if (super.flyout) {
      this.isOpen = true;
    }
  }
}
`);
    expect(migrated).toContain('this.isOpen.set(!this.isOpen())');
    expect(migrated).toContain('if (super.flyout())');
    expect(migrated).toContain('this.isOpen.set(true)');
  });

  it('comments on writes to read-only inputs', async () => {
    const migrated =
      await migrateText(`import { NavigationUIComponent } from '@spartacus/storefront';

export function setup(component: NavigationUIComponent): void {
  component.flyout = false;
}
`);
    expect(migrated).toContain(
      `  // TODO:Spartacus - 'NavigationUIComponent.flyout' is now a read-only signal input.`
    );
    expect(migrated).toContain('  component.flyout = false;');
  });

  it('handles constructor properties, typed variables and component fixtures', async () => {
    const migrated =
      await migrateText(`import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NavigationUIComponent } from '@spartacus/storefront';

class Helper {
  constructor(private navigation: NavigationUIComponent) {}
  isOpen(): boolean {
    return this.navigation.isOpen;
  }
}

describe('nav', () => {
  let component: NavigationUIComponent;
  let fixture: ComponentFixture<NavigationUIComponent>;

  it('works', () => {
    fixture = TestBed.createComponent(NavigationUIComponent);
    component = fixture.componentInstance;
    const injected = TestBed.inject(NavigationUIComponent);
    expect(component.isOpen).toBe(false);
    expect(fixture.componentInstance.flyout).toBe(true);
    expect(injected.navAriaLabel).toBeUndefined();
  });
});
`);
    expect(migrated).toContain('return this.navigation.isOpen();');
    expect(migrated).toContain('expect(component.isOpen()).toBe(false)');
    expect(migrated).toContain(
      'expect(fixture.componentInstance.flyout()).toBe(true)'
    );
    expect(migrated).toContain('expect(injected.navAriaLabel())');
  });

  it('handles signal queries of a Spartacus component', async () => {
    const migrated =
      await migrateText(`import { Component, viewChild } from '@angular/core';
import { NavigationUIComponent } from '@spartacus/storefront';

@Component({ selector: 'app-host', template: '' })
export class HostComponent {
  readonly navigation = viewChild(NavigationUIComponent);

  get open(): boolean {
    return !!this.navigation()?.isOpen;
  }
}
`);
    expect(migrated).toContain('return !!this.navigation()?.isOpen();');
  });

  it('keeps calls, signal methods and signal consumers unchanged', async () => {
    const source = `import { inject } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { NavigationUIComponent } from '@spartacus/storefront';

export class Service {
  private readonly navigation = inject(NavigationUIComponent);

  run(): void {
    this.navigation.isOpen.set(false);
    this.navigation.isOpen.update((open) => !open);
    const open = this.navigation.isOpen();
    const open$ = toObservable(this.navigation.isOpen);
    console.log(open, open$);
  }
}
`;
    expect(await migrateText(source)).toEqual(source);
  });

  it('is idempotent', async () => {
    const once =
      await migrateText(`import { NavigationUIComponent } from '@spartacus/storefront';

export function write(component: NavigationUIComponent): boolean {
  component.flyout = false;
  component.isOpen = true;
  return component.isOpen;
}
`);
    const tree = await migrate(once);
    expect(tree.readText(FILE)).toEqual(once);
    expect(once.match(/TODO:Spartacus/g)?.length).toBe(1);
  });

  it('ignores unrelated classes, members and shadowed members', async () => {
    const source = `import { Component } from '@angular/core';
import { NavigationUIComponent } from '@spartacus/storefront';
import { NavigationUIComponent as Other } from './local';

export class Unrelated {
  isOpen = false;
  toggle(other: Other): void {
    this.isOpen = !this.isOpen;
    other.isOpen = true;
  }
}

@Component({ selector: 'app-own', template: '' })
export class OwnMember extends NavigationUIComponent {
  override wrapAfter = 2;
  check(): number {
    return this.wrapAfter;
  }
}
`;
    expect(await migrateText(source)).toEqual(source);
  });

  it('comments on own templates of subclasses that read migrated members', async () => {
    const tree = await migrate(
      `import { Component } from '@angular/core';
import { NavigationUIComponent } from '@spartacus/storefront';

@Component({
  selector: 'app-nav',
  templateUrl: './custom.html',
})
export class CustomNavigationComponent extends NavigationUIComponent {}
`,
      {
        '/src/app/custom/custom.html': `@if (isOpen) { <nav [class.flyout]="flyout()"></nav> }`,
      }
    );
    const migrated = tree.readText(FILE);
    expect(migrated).toContain(
      `// TODO:Spartacus - The template reads 'isOpen' of 'NavigationUIComponent', which became signals.`
    );
    expect(migrated).not.toContain(`'flyout'`);
  });

  it('leaves files without Spartacus imports unchanged', async () => {
    const source = `export class Plain {
  isOpen = false;
  toggle(): void {
    this.isOpen = !this.isOpen;
  }
}
`;
    expect(await migrateText(source)).toEqual(source);
  });
});
