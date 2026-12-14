/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { Component, OnInit, input } from '@angular/core';
import {
  PointOfService,
  TranslatePipe,
  WeekdayOpeningDay,
} from '@spartacus/core';

@Component({
  selector: 'cx-schedule',
  templateUrl: './schedule.component.html',
  imports: [TranslatePipe],
})
export class ScheduleComponent implements OnInit {
  readonly location = input<PointOfService>(undefined);

  weekDays: WeekdayOpeningDay[];

  constructor() {
    // Intentional empty constructor
  }

  ngOnInit(): void {
    const location = this.location();
    if (location) {
      this.weekDays = location.openingHours
        ?.weekDayOpeningList as WeekdayOpeningDay[];
    }
  }
}
