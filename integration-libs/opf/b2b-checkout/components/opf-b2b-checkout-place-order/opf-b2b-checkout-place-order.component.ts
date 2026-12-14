/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  ChangeDetectionStrategy,
  Component,
  input,
  OnInit,
} from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CheckoutPlaceOrderComponent } from '@spartacus/checkout/base/components';
import { TranslatePipe } from '@spartacus/core';
import { AtMessageDirective } from '@spartacus/storefront';

@Component({
  selector: 'cx-opf-b2b-checkout-place-order',
  templateUrl: './opf-b2b-checkout-place-order.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    AtMessageDirective,
    TranslatePipe,
  ],
})
export class OpfB2bCheckoutPlaceOrderComponent
  extends CheckoutPlaceOrderComponent
  implements OnInit
{
  readonly isDisabled = input<boolean | undefined>(false);

  ngOnInit(): void {
    this.checkoutSubmitForm
      .get('termsAndConditions')
      ?.setValue(!this.isDisabled());
  }
}
