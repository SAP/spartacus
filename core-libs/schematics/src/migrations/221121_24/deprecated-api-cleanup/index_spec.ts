/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { Tree } from '@angular-devkit/schematics';
import { SchematicTestRunner } from '@angular-devkit/schematics/testing';
import { join } from 'path';
import ts from 'typescript';

describe('Deprecated API cleanup migration', () => {
  it('reports removed API usage and EPD retirement while preserving feature toggles', async () => {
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
    const source = `
import { layoutConfig } from '@spartacus/storefront';
import { provideFeatureToggles } from '@spartacus/core';
import { CartItemListComponent } from '@spartacus/cart/base/components';
import { EpdVisualizationModule } from '@spartacus/epd-visualization';
class CustomCart extends CartItemListComponent {
  update() { this.setLoading = true; }
}
provideFeatureToggles({ productConfiguratorCPQContainer: false });
`;
    tree.create('/src/app.ts', source);
    const runner = new SchematicTestRunner(
      'migrations',
      join(__dirname, '../../migrations.json')
    );
    const result = await runner.runSchematic(
      '12-migration-v221121_24-deprecated-api-cleanup',
      {},
      tree
    );
    const migrated = result.readText('/src/app.ts');
    expect(migrated).toContain('layoutConfigFactory');
    expect(migrated).toContain('cartIsLoading');
    expect(migrated).toContain('EPD Visualization was retired');
    expect(migrated).toContain(
      'provideFeatureToggles({ productConfiguratorCPQContainer: false });'
    );
    expect(migrated).toContain('this.setLoading = true');
  });

  it('reports removed feature level APIs and the auth switch', async () => {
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
    tree.create(
      '/src/app.ts',
      `
import { NgModule } from '@angular/core';
import {
  FeatureConfigService,
  FeatureLevelDirective,
  USE_AUTHORIZATION_CODE_FLOW_BY_DEFAULT,
  isFeatureLevel,
  provideFeatureToggles,
} from '@spartacus/core';
@NgModule({
  providers: [
    provideFeatureToggles({
      productConfiguratorCPQContainer: false,
    }),
  ],
})
export class SpartacusFeaturesModule {}
`
    );
    const runner = new SchematicTestRunner(
      'migrations',
      join(__dirname, '../../migrations.json')
    );
    const result = await runner.runSchematic(
      '12-migration-v221121_24-deprecated-api-cleanup',
      {},
      tree
    );
    const migrated = result.readText('/src/app.ts');
    expect(migrated).toContain('FeatureConfigService was removed');
    expect(migrated).toContain('FeatureLevelDirective (*cxFeatureLevel)');
    expect(migrated).toContain('isFeatureLevel was removed');
    expect(migrated).toContain(
      'USE_AUTHORIZATION_CODE_FLOW_BY_DEFAULT was removed'
    );
    expect(migrated).toContain('productConfiguratorCPQContainer: false');
    expect(migrated).not.toMatch(
      /productConfiguratorCPQContainer feature toggle was removed/
    );
  });

  it.each(['\n', '\r\n'])(
    'keeps one review comment per source line when the cleanup is repeated (%j)',
    async (lineEnding) => {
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
      tree.create(
        '/src/app.ts',
        `
import { layoutConfig } from '@spartacus/storefront';
import * as storefront from '@spartacus/storefront';
import { CartItemListComponent } from '@spartacus/cart/base/components';
import { newBudgetTableConfig, newCostCenterTableConfig } from '@spartacus/organization/administration/components';
import { EpdVisualizationModule, addEpdVisualizationFeature } from '@spartacus/epd-visualization';

const first = [storefront.layoutConfig, storefront.layoutConfig];
const second = storefront.layoutConfig;

class CustomCart extends CartItemListComponent {
  update() {
    // Customer explanation.
    /* Keep this behavior. */
    this.setLoading = this.setLoading;
    this.setLoading = false;
  }
  inlineUpdate() { this.setLoading = this.setLoading; }
}
`.replace(/\n/g, lineEnding)
      );
      const runner = new SchematicTestRunner(
        'migrations',
        join(__dirname, '../../migrations.json')
      );
      const migration = '12-migration-v221121_24-deprecated-api-cleanup';
      const firstRun = await runner.runSchematic(migration, {}, tree);
      const migrated = firstRun.readText('/src/app.ts');

      expect(migrated.match(/layoutConfig was removed/g)).toHaveLength(3);
      expect(migrated.match(/cartIsLoading/g)).toHaveLength(3);
      expect(migrated.match(/EPD Visualization was retired/g)).toHaveLength(1);
      expect(migrated).toContain('newBudgetTableConfig was removed');
      expect(migrated).toContain('newCostCenterTableConfig was removed');
      expect(migrated).toContain('// Customer explanation.');
      expect(migrated).toContain('/* Keep this behavior. */');

      const secondRun = await runner.runSchematic(migration, {}, firstRun);
      const thirdRun = await runner.runSchematic(migration, {}, secondRun);
      expect(secondRun.readText('/src/app.ts')).toBe(migrated);
      expect(thirdRun.readText('/src/app.ts')).toBe(migrated);

      const formatted = ts
        .createPrinter({
          newLine:
            lineEnding === '\r\n'
              ? ts.NewLineKind.CarriageReturnLineFeed
              : ts.NewLineKind.LineFeed,
        })
        .printFile(
          ts.createSourceFile(
            '/src/app.ts',
            migrated,
            ts.ScriptTarget.Latest,
            true
          )
        );
      thirdRun.overwrite('/src/app.ts', formatted);
      const formattedRun = await runner.runSchematic(migration, {}, thirdRun);
      expect(formattedRun.readText('/src/app.ts')).toBe(formatted);

      formattedRun.overwrite(
        '/src/app.ts',
        formatted +
          lineEnding +
          'const addedLater = storefront.layoutConfig;' +
          lineEnding
      );
      const fourthRun = await runner.runSchematic(migration, {}, formattedRun);
      const extended = fourthRun.readText('/src/app.ts');
      expect(extended.startsWith(formatted)).toBe(true);
      expect(extended.match(/layoutConfig was removed/g)).toHaveLength(4);

      const fifthRun = await runner.runSchematic(migration, {}, fourthRun);
      expect(fifthRun.readText('/src/app.ts')).toBe(extended);
    }
  );
});
