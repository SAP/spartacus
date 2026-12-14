/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { Tree } from '@angular-devkit/schematics';
import { SchematicTestRunner } from '@angular-devkit/schematics/testing';
import { join } from 'path';

const MIGRATION = '13-migration-v221121_24-remove-feature-level';
const FILE = '/src/app/spartacus/spartacus-configuration.module.ts';

async function migrate(source: string): Promise<string> {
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
  const runner = new SchematicTestRunner(
    'migrations',
    join(__dirname, '../../migrations.json')
  );
  const result = await runner.runSchematic(MIGRATION, {}, tree);
  return result.readText(FILE);
}

describe('Remove feature level migration', () => {
  it('removes the generated feature level provider and its import', async () => {
    const migrated = await migrate(`/*
 * License header
 */
import { NgModule } from '@angular/core';
import { FeaturesConfig, I18nConfig, OccConfig, provideConfig } from "@spartacus/core";
import { defaultCmsContentProviders, layoutConfig } from "@spartacus/storefront";

@NgModule({
  declarations: [],
  imports: [],
  providers: [provideConfig(layoutConfig), ...defaultCmsContentProviders, provideConfig(<OccConfig>{
    backend: {
      occ: {
        baseUrl: 'https://localhost:9002',
      }
    },
  }), provideConfig(<I18nConfig>{
    i18n: { fallbackLang: 'en' },
  }), provideConfig(<FeaturesConfig>{
    features: {
      level: '221121.21'
    }
  })]
})
export class SpartacusConfigurationModule { }
`);
    expect(migrated).toContain('License header');
    expect(migrated).not.toContain('FeaturesConfig');
    expect(migrated).not.toContain('level');
    expect(migrated).toContain(
      'import { I18nConfig, OccConfig, provideConfig } from "@spartacus/core";'
    );
    expect(migrated).toContain(`i18n: { fallbackLang: 'en' },
  })]`);
  });

  it('keeps other features and the FeaturesConfig import', async () => {
    const migrated =
      await migrate(`import { FeaturesConfig, provideConfig } from '@spartacus/core';
export const providers = [
  provideConfig(<FeaturesConfig>{
    features: { level: '5.0', consignmentTracking: true },
  }),
];
`);
    expect(migrated).toContain('features: { consignmentTracking: true },');
    expect(migrated).toContain(
      "import { FeaturesConfig, provideConfig } from '@spartacus/core';"
    );
  });

  it('removes only the features key when the config has other keys', async () => {
    const migrated =
      await migrate(`import { provideConfig } from '@spartacus/core';
export const providers = [
  provideConfig({ features: { level: '*' }, context: { baseSite: ['a'] } } as any),
];
`);
    expect(migrated).toContain(
      "provideConfig({ context: { baseSite: ['a'] } } as any),"
    );
  });

  it('handles ConfigModule.withConfig and a lone provider', async () => {
    const migrated = await migrate(`import { NgModule } from '@angular/core';
import { ConfigModule, FeaturesConfig } from '@spartacus/core';
@NgModule({
  imports: [ConfigModule.withConfig({ features: { level: '3.0' } } as FeaturesConfig)],
})
export class AppModule {}
`);
    expect(migrated).toContain('imports: [],');
    expect(migrated).not.toContain('FeaturesConfig');
    expect(migrated).toContain(
      "import { ConfigModule } from '@spartacus/core';"
    );
  });

  it('leaves unrelated level properties untouched', async () => {
    const source = `import { provideConfig } from '@spartacus/core';
const logger = { level: 'debug' };
export const providers = [
  provideConfig({ custom: { level: 2 } }),
  someOtherCall({ features: { level: '1' } }),
];
`;
    expect(await migrate(source)).toBe(source);
  });
  it('replaces a non-array config argument with an empty object', async () => {
    const migrated =
      await migrate(`import { provideConfig } from '@spartacus/core';
export const provider = provideConfig({ features: { level: '1' } });
`);
    expect(migrated).toContain('export const provider = provideConfig({});');
  });

  it('is idempotent', async () => {
    const once =
      await migrate(`import { FeaturesConfig, provideConfig } from '@spartacus/core';
export const p = [provideConfig(<FeaturesConfig>{ features: { level: '1', other: true } })];
`);
    expect(await migrate(once)).toBe(once);
    expect(once).toContain('features: { other: true }');
  });

  it('does not touch feature toggles', async () => {
    const source = `import { provideFeatureToggles } from '@spartacus/core';
export const p = [provideFeatureToggles({ a11yFocusIndicatorContrast: true, level: true } as any)];
`;
    expect(await migrate(source)).toBe(source);
  });
});
