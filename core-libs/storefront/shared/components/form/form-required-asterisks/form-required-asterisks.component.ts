/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { I18nModule } from '@spartacus/core';

/**
 * Renders translated form required asteriks component.
 */
@Component({
  selector: 'cx-form-required-asterisks',
  templateUrl: './form-required-asterisks.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [I18nModule],
})
export class FormRequiredAsterisksComponent {
  /**
   * Component Title translation (defaulted to common.required)
   */
  readonly titleTranslation = input<string | undefined>('common.required');
}
