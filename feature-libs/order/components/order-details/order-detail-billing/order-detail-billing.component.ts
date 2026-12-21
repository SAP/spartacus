/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { AsyncPipe, NgIf } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CartOutlets } from '@spartacus/cart/base/root';
import {
  FiscalId,
  maskFiscalId,
  PaymentDetails,
  TranslationService,
} from '@spartacus/core';
import {
  Order,
  billingAddressCard,
  paymentMethodCard,
} from '@spartacus/order/root';
import { Card, CardComponent, OutletModule } from '@spartacus/storefront';
import { Observable, combineLatest } from 'rxjs';
import { map } from 'rxjs/operators';
import { OrderDetailsService } from '../order-details.service';

@Component({
  selector: 'cx-order-detail-billing',
  templateUrl: './order-detail-billing.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgIf, CardComponent, AsyncPipe, OutletModule],
})
export class OrderDetailBillingComponent {
  order$: Observable<Order | undefined> =
    this.orderDetailsService.getOrderDetails();
  readonly cartOutlets = CartOutlets;
  constructor(
    protected orderDetailsService: OrderDetailsService,
    protected translationService: TranslationService
  ) {}

  getPaymentMethodCard(
    paymentDetails: PaymentDetails,
    _fiscalId?: FiscalId
  ): Observable<Card> {
    return combineLatest([
      this.translationService.translate('paymentForm.payment'),
      this.translationService.translate('paymentCard.expires', {
        month: paymentDetails.expiryMonth,
        year: paymentDetails.expiryYear,
      }),
    ]).pipe(
      map(([title, expires]) =>
        paymentMethodCard(
          title,
          paymentDetails.cardNumber ? expires : '',
          paymentDetails
        )
      )
    );
  }

  getFiscalIdCard(fiscalId: FiscalId): Observable<Card> {
    return this.translationService.translate('fiscalId.label').pipe(
      map((title) => ({
        title,
        text: [maskFiscalId(fiscalId.sapFiscalIdEntries?.[0]?.sapValue)],
      }))
    );
  }

  getBillingAddressCard(paymentDetails: PaymentDetails): Observable<Card> {
    return combineLatest([
      this.translationService.translate('paymentForm.billingAddress'),
      this.translationService.translate('addressCard.billTo'),
    ]).pipe(
      map(([billingAddress, billTo]) =>
        billingAddressCard(billingAddress, billTo, paymentDetails)
      )
    );
  }

  isPaymentInfoCardFull(payment: PaymentDetails): boolean {
    return (
      !!payment?.cardNumber && !!payment?.expiryMonth && !!payment?.expiryYear
    );
  }
}
