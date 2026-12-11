/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { inject, NgModule, provideAppInitializer } from '@angular/core';
import { TrackingService } from './tracking.service';

@NgModule({
  providers: [
    provideAppInitializer(() =>
      TrackingService.factory(inject(TrackingService))()
    ),
  ],
})
export class TrackingModule {}
