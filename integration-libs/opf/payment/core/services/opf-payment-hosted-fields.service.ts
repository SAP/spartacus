/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { Injectable, inject } from '@angular/core';
import {
  ActiveCartFacade,
  CartAccessCodeFacade,
} from '@spartacus/cart/base/root';
import {
  AuthStorageService,
  DEFAULT_AUTHORIZATION_ERROR_RETRIES_COUNT,
  GlobalMessageService,
  OAuthLibWrapperService,
  RoutingService,
  UserIdService,
  WindowRef,
  backOff,
  isAuthorizationError,
} from '@spartacus/core';
import { Order, OrderFacade } from '@spartacus/order/root';

import { EMPTY, Observable, combineLatest, from, of, throwError } from 'rxjs';
import {
  catchError,
  concatMap,
  filter,
  map,
  switchMap,
  take,
  tap,
  timeout,
} from 'rxjs/operators';

import {
  OpfPaymentChannel,
  OpfPaymentError,
  OpfPaymentErrorType,
  OpfPaymentMerchantCallback,
  OpfPaymentMethod,
  OpfPaymentSubmitCompleteInput,
  OpfPaymentSubmitCompleteRequest,
  OpfPaymentSubmitCompleteResponse,
  OpfPaymentSubmitInput,
  OpfPaymentSubmitRequest,
  OpfPaymentSubmitResponse,
  OpfPaymentSubmitStatus,
  opfDefaultPaymentError,
} from '@spartacus/opf/payment/root';
import { OpfPaymentConnector } from '../connectors/opf-payment.connector';
import { OpfPaymentErrorHandlerService } from '../services/opf-payment-error-handler.service';

import { OpfGlobalFunctionsFacade } from '@spartacus/opf/global-functions/root';
import { getBrowserInfo } from '../utils/opf-payment-utils';

@Injectable()
export class OpfPaymentHostedFieldsService {
  protected opfPaymentConnector = inject(OpfPaymentConnector);
  protected winRef = inject(WindowRef);
  protected cartAccessCodeFacade = inject(CartAccessCodeFacade);
  protected activeCartFacade = inject(ActiveCartFacade);
  protected userIdService = inject(UserIdService);
  protected routingService = inject(RoutingService);
  protected orderFacade = inject(OrderFacade);
  protected globalMessageService = inject(GlobalMessageService);
  protected opfPaymentErrorHandlerService = inject(
    OpfPaymentErrorHandlerService
  );
  protected globalFunctionsFacade = inject(OpfGlobalFunctionsFacade);
  protected authStorageService = inject(AuthStorageService);
  protected oAuthLibWrapperService = inject(OAuthLibWrapperService);

  /**
   * Proactively refreshes the access token before a payment call when it is
   * close to expiry, so a long payment round-trip (e.g. 3DS redirect or a
   * payment-link return) is not interrupted by a session expiry.
   */
  protected ensureFreshToken(minValiditySeconds = 120): Observable<boolean> {
    if (!this.winRef.isBrowser()) {
      return of(true);
    }
    return this.authStorageService.getToken().pipe(
      take(1),
      switchMap((token) => {
        if (!token?.refresh_token || !token?.expires_at) {
          return of(true);
        }
        const expiresAt = Number(token.expires_at);
        if (
          Number.isNaN(expiresAt) ||
          expiresAt - Date.now() > minValiditySeconds * 1000
        ) {
          return of(true);
        }
        this.oAuthLibWrapperService.refreshToken();
        return this.authStorageService.getToken().pipe(
          filter((t) => !!t?.expires_at && Number(t.expires_at) > expiresAt),
          take(1),
          map(() => true),
          // Bounded: never hold the payment flow if refresh does not land.
          timeout({ first: 10000, with: () => of(true) })
        );
      }),
      catchError(() => of(true))
    );
  }

  submitPayment(submitInput: OpfPaymentSubmitInput): Observable<boolean> {
    return this.ensureFreshToken().pipe(
      switchMap(() => this.submitPaymentInternal(submitInput))
    );
  }

  protected submitPaymentInternal(
    submitInput: OpfPaymentSubmitInput
  ): Observable<boolean> {
    const {
      paymentMethod,
      additionalData,
      paymentSessionId,
      returnPath,
      encryptedToken,
      savePaymentMethod,
      cardNickName,
    } = submitInput;

    const submitRequest: OpfPaymentSubmitRequest = {
      paymentMethod,
      additionalData,
      channel: OpfPaymentChannel.BROWSER,
      browserInfo: getBrowserInfo(this.winRef.nativeWindow),
      savePaymentMethod,
      cardNickName,
    };
    if (paymentMethod !== OpfPaymentMethod.CREDIT_CARD) {
      submitRequest.encryptedToken = '';
    }
    if (encryptedToken) {
      submitRequest.encryptedToken = encryptedToken;
    }

    return this.getCartAccessCode(submitRequest, submitInput.cartId).pipe(
      concatMap(([request, { accessCode: otpKey }]) =>
        this.opfPaymentConnector.submitPayment(
          request,
          otpKey,
          paymentSessionId as string
        )
      ),
      concatMap((response: OpfPaymentSubmitResponse) =>
        this.paymentResponseHandler(
          response,
          submitInput.callbacks,
          submitInput.cartId
        )
      ),
      tap((order: Order) => {
        if (order) {
          this.onPaymentSuccess(order);
        }
      }),
      map((order: Order) => (order ? true : false)),
      catchError((error: OpfPaymentError | undefined) => {
        this.opfPaymentErrorHandlerService.handlePaymentError(
          error,
          returnPath,
          submitInput?.callbacks?.onFailure
        );
        return throwError(() => error);
      }),
      backOff({
        /**
         * We should retry this sequence only if the error is an authorization error.
         * It means that `accessCode` (OTP signature) is not valid or expired and we need to refresh it.
         */
        shouldRetry: isAuthorizationError,
        maxTries: DEFAULT_AUTHORIZATION_ERROR_RETRIES_COUNT,
      })
    );
  }

  submitCompletePayment(
    submitCompleteInput: OpfPaymentSubmitCompleteInput
  ): Observable<boolean> {
    return this.ensureFreshToken().pipe(
      switchMap(() => this.submitCompletePaymentInternal(submitCompleteInput))
    );
  }

  protected submitCompletePaymentInternal(
    submitCompleteInput: OpfPaymentSubmitCompleteInput
  ): Observable<boolean> {
    const {
      additionalData,
      paymentSessionId,
      returnPath,
      savePaymentMethod,
      cardNickName,
    } = submitCompleteInput;

    const submitCompleteRequest: OpfPaymentSubmitCompleteRequest = {
      additionalData,
      paymentSessionId,
      savePaymentMethod,
      cardNickName,
    };
    return this.getCartAccessCode(
      submitCompleteRequest,
      submitCompleteInput.cartId
    ).pipe(
      concatMap(([request, { accessCode: otpKey }]) =>
        this.opfPaymentConnector.submitCompletePayment(
          request,
          otpKey,
          paymentSessionId
        )
      ),
      concatMap((response: OpfPaymentSubmitCompleteResponse) =>
        this.paymentResponseHandler(
          response,
          submitCompleteInput.callbacks,
          submitCompleteInput.cartId
        )
      ),
      tap((order: Order) => {
        if (order) {
          this.onPaymentSuccess(order);
        }
      }),
      map((order: Order) => (order ? true : false)),
      catchError((error: OpfPaymentError | undefined) => {
        this.opfPaymentErrorHandlerService.handlePaymentError(
          error,
          returnPath,
          submitCompleteInput?.callbacks?.onFailure
        );
        return throwError(() => error);
      }),
      backOff({
        /**
         * We should retry this sequence only if the error is an authorization error.
         * It means that `accessCode` (OTP signature) is not valid or expired and we need to refresh it.
         */
        shouldRetry: isAuthorizationError,
        maxTries: DEFAULT_AUTHORIZATION_ERROR_RETRIES_COUNT,
      })
    );
  }

  protected paymentResponseHandler(
    response: OpfPaymentSubmitResponse | OpfPaymentSubmitCompleteResponse,
    callbacks: {
      onSuccess: OpfPaymentMerchantCallback;
      onPending: OpfPaymentMerchantCallback;
      onFailure: OpfPaymentMerchantCallback;
      onCancel?: OpfPaymentMerchantCallback;
    },
    cartId?: string
  ): Observable<Order> {
    if (
      response.status === OpfPaymentSubmitStatus.ACCEPTED ||
      response.status === OpfPaymentSubmitStatus.DELAYED
    ) {
      return from(Promise.resolve(callbacks.onSuccess(response))).pipe(
        concatMap(() => this.placeOrder(cartId))
      );
    } else if (
      callbacks?.onCancel &&
      response.status === OpfPaymentSubmitStatus.CANCELLED
    ) {
      return from(Promise.resolve(callbacks.onCancel(response))).pipe(
        concatMap(() => EMPTY)
      );
    } else if (response.status === OpfPaymentSubmitStatus.PENDING) {
      return from(Promise.resolve(callbacks.onPending(response))).pipe(
        concatMap(() => EMPTY)
      );
    } else if (response.status === OpfPaymentSubmitStatus.REJECTED) {
      return from(Promise.resolve(callbacks.onFailure(response))).pipe(
        concatMap(() =>
          throwError(() => ({
            ...opfDefaultPaymentError,
            type: OpfPaymentErrorType.PAYMENT_REJECTED,
          }))
        )
      );
    } else {
      return from(Promise.resolve(callbacks.onFailure(response))).pipe(
        concatMap(() =>
          throwError(() => ({
            ...opfDefaultPaymentError,
            type: OpfPaymentErrorType.STATUS_NOT_RECOGNIZED,
          }))
        )
      );
    }
  }

  protected placeOrder(cartId?: string): Observable<Order> {
    return this.orderFacade.placePaymentAuthorizedOrder(true, cartId);
  }

  protected onPaymentSuccess(_order: Order): void {
    this.routingService.go({ cxRoute: 'orderConfirmation' });
  }

  protected getCartAccessCode(
    submitRequest: OpfPaymentSubmitRequest | OpfPaymentSubmitCompleteRequest,
    cartId?: string
  ): Observable<
    [
      OpfPaymentSubmitRequest | OpfPaymentSubmitCompleteRequest,
      { accessCode: string },
    ]
  > {
    return combineLatest([
      this.userIdService.takeUserId(),
      cartId ? of(cartId) : this.activeCartFacade.takeActiveCartId(),
    ]).pipe(
      switchMap(([userId, resolvedCartId]: [string, string]) => {
        return combineLatest([
          of(submitRequest),
          this.cartAccessCodeFacade.getCartAccessCode(userId, resolvedCartId),
        ]);
      })
    );
  }
}
