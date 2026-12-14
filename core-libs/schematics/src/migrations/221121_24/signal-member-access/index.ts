/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { Rule, SchematicContext, Tree } from '@angular-devkit/schematics';
import { GENERATED_SIGNAL_MEMBERS } from './data/generated-signal-members';
import { migrateSignalMemberAccess } from './signal-member-access';

export function migrate(): Rule {
  return (tree: Tree, context: SchematicContext) =>
    migrateSignalMemberAccess(tree, context, GENERATED_SIGNAL_MEMBERS);
}
