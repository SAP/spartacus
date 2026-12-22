/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { Injectable, inject } from '@angular/core';
import { ActiveCartFacade, Cart } from '@spartacus/cart/base/root';
import { Observable, combineLatest, forkJoin, of } from 'rxjs';
import {
  OpfActiveConfiguration,
  OpfBaseFacade,
  OpfPaymentProviderType,
} from '@spartacus/opf/base/root';
import {
  OpfGiftCardBalanceRequest,
  OpfGiftCardFacade,
  OpfGiftCardResponse,
} from '@spartacus/opf/gift-card/root';
import { filter, map, startWith, switchMap, take } from 'rxjs/operators';

import { UserIdService } from '@spartacus/core';
import { OpfGiftCardConnector } from '../connectors';

@Injectable()
export class OpfGiftCardService implements OpfGiftCardFacade {
  protected opfBaseFacade = inject(OpfBaseFacade);
  protected opfGiftCardConnector = inject(OpfGiftCardConnector);
  protected activeCartFacade = inject(ActiveCartFacade);
  protected userIdService = inject(UserIdService);

  /**
   * Get gift card payment configuration from active configurations across all pages.
   * Filters by providerType: "STORED_VALUE_PAYMENT".
   *
   * @returns Observable of gift card configuration or undefined if not found
   */
  getGiftCardConfiguration(): Observable<OpfActiveConfiguration | undefined> {
    return this.opfBaseFacade.getActiveConfigurationsState().pipe(
      switchMap((firstPageState) => {
        const firstPageItems = firstPageState?.data?.value ?? [];
        const totalPages = firstPageState?.data?.page?.totalPages ?? 1;

        if (totalPages <= 1) {
          return of(firstPageItems);
        }

        const remainingPageRequests$ = Array.from(
          { length: totalPages - 1 },
          (_, i) =>
            this.opfBaseFacade
              .getActiveConfigurationsState({ pageNumber: i + 2 })
              .pipe(
                filter((state) => !state.loading),
                take(1),
                map((state) => state?.data?.value ?? [])
              )
        );

        return forkJoin(remainingPageRequests$).pipe(
          map((remainingPages) => [...firstPageItems, ...remainingPages.flat()])
        );
      }),
      map((allItems) =>
        allItems.find(
          (item) =>
            item?.providerType === OpfPaymentProviderType.STORED_VALUE_PAYMENT
        )
      )
    );
  }

  isGiftCardEnabled(): Observable<boolean> {
    return this.getGiftCardConfiguration().pipe(
      map((config) => !!config),
      startWith(false)
    );
  }

  isGiftCardCoveredTotalAmount(cart$: Observable<Cart>): Observable<boolean> {
    return cart$.pipe(
      map((cart) => cart?.opfGiftCardSummary?.giftCardsCoverFullAmount ?? false)
    );
  }

  /**
   * Apply a gift card to the active cart.
   *
   * @param request Gift card balance request with card number and security code
   * @returns Observable of the applied gift card response
   */
  applyGiftCard(
    request: OpfGiftCardBalanceRequest
  ): Observable<OpfGiftCardResponse> {
    return combineLatest([
      this.userIdService.getUserId(),
      this.activeCartFacade.getActiveCartId(),
    ]).pipe(
      filter(([userId, cartId]) => Boolean(userId && cartId)),
      take(1),
      switchMap(([userId, cartId]) =>
        this.opfGiftCardConnector.applyGiftCard(userId, cartId, request)
      )
    );
  }

  /**
   * Remove a previously applied gift card from the active cart.
   *
   * @param giftCardId The ID of the gift card to remove
   */
  removeGiftCard(giftCardId: string): Observable<void> {
    return combineLatest([
      this.userIdService.getUserId(),
      this.activeCartFacade.getActiveCartId(),
    ]).pipe(
      filter(([userId, cartId]) => Boolean(userId && cartId)),
      take(1),
      switchMap(([userId, cartId]) =>
        this.opfGiftCardConnector.removeGiftCard(userId, cartId, giftCardId)
      )
    );
  }
}
