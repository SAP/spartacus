/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { AsyncPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
  OnInit,
  input,
  model,
} from '@angular/core';
import { TranslatePipe } from '@spartacus/core';
import { OpfMetadataStoreService } from '@spartacus/opf/base/root';
import { ICON_TYPE, IconComponent } from '@spartacus/storefront';
import { filter, take } from 'rxjs';
import { OpfCheckoutBillingAddressFormService } from '../opf-checkout-billing-address-form';

@Component({
  selector: 'cx-opf-checkout-terms-and-conditions-alert',
  templateUrl: './opf-checkout-terms-and-conditions-alert.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent, TranslatePipe, AsyncPipe],
})
export class OpfCheckoutTermsAndConditionsAlertComponent implements OnInit {
  protected opfMetadataStoreService = inject(OpfMetadataStoreService);
  protected opfCheckoutBillingAddressFormService = inject(
    OpfCheckoutBillingAddressFormService
  );
  protected cdr = inject(ChangeDetectorRef);

  iconTypes = ICON_TYPE;
  protected paymentDisabled$ =
    this.opfCheckoutBillingAddressFormService.paymentOptionsDisabled$;

  /**
   * Defines if alert could be dismissed or not
   */
  readonly isDismissible = input<boolean>();

  readonly isVisible = model<boolean>();
  /**
   * Explicit Terms and Conditions (isExplicit true) requires user to accept T&C to see and select payments options.
   * Implicit Terms and Conditions (isExplicit false) only displays the T&C message without checkbox, payment options are always enabled.
   */
  readonly isExplicit = input<boolean | null>();

  close() {
    this.isVisible.set(false);
    this.opfMetadataStoreService.updateOpfMetadata({
      isTermsAndConditionsAlertClosed: true,
    });
  }

  ngOnInit(): void {
    this.opfMetadataStoreService
      .getOpfMetadataState()
      .pipe(
        take(1),
        filter(
          ({ isTermsAndConditionsAlertClosed }) =>
            isTermsAndConditionsAlertClosed
        )
      )
      .subscribe(() => {
        this.isVisible.set(false);
        this.cdr.markForCheck();
      });
  }
}
