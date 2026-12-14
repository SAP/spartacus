/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  inject,
  Injector,
  NgModule,
  provideAppInitializer,
} from '@angular/core';
import { addCmsRoute } from './add-cms-route';

@NgModule({
  providers: [provideAppInitializer(() => addCmsRoute(inject(Injector))())],
})
export class CmsRouteModule {}
