/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { Component, output, input } from '@angular/core';
import { TranslatePipe } from '@spartacus/core';
@Component({
  selector: 'cx-progress-button',
  templateUrl: './progress-button.component.html',
  imports: [TranslatePipe],
})
export class ProgressButtonComponent {
  readonly ariaLabel = input<string>('');

  readonly class = input<string>('');

  readonly disabled = input<boolean>(false);

  readonly loading = input<boolean>(false);

  readonly clickEvent = output<void>();

  constructor() {
    // Intentional empty constructor
  }
}
