/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  OnDestroy,
  ViewChild,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ActiveCartFacade, PaymentType } from '@spartacus/cart/base/root';
import {
  B2BPaymentTypeEnum,
  CheckoutPaymentTypeFacade,
} from '@spartacus/checkout/b2b/root';
import {
  CheckoutStepService,
  FiscalIdFormComponent,
} from '@spartacus/checkout/base/components';
import { CheckoutStepType } from '@spartacus/checkout/base/root';
import {
  getLastValueSync,
  GlobalMessageService,
  GlobalMessageType,
  HttpErrorModel,
  isNotUndefined,
  OccHttpErrorType,
  TranslatePipe,
} from '@spartacus/core';
import { SpinnerComponent } from '@spartacus/storefront';
import {
  BehaviorSubject,
  combineLatest,
  Observable,
  of,
  Subscription,
} from 'rxjs';
import {
  catchError,
  distinctUntilChanged,
  filter,
  finalize,
  map,
  tap,
} from 'rxjs/operators';

@Component({
  selector: 'cx-payment-type',
  templateUrl: './checkout-payment-type.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    NgIf,
    NgFor,
    SpinnerComponent,
    AsyncPipe,
    TranslatePipe,
    FiscalIdFormComponent,
  ],
})
export class CheckoutPaymentTypeComponent implements OnDestroy {
  @ViewChild(FiscalIdFormComponent)
  fiscalIdForm?: FiscalIdFormComponent;

  protected subscriptions = new Subscription();
  @ViewChild('poNumber', { static: false })
  private poNumberInputElement: ElementRef<HTMLInputElement>;

  protected busy$ = new BehaviorSubject<boolean>(false);

  readonly accountPaymentType = B2BPaymentTypeEnum.ACCOUNT_PAYMENT;
  typeSelected?: string;
  paymentTypesError = false;

  isUpdating$ = combineLatest([
    this.busy$,
    this.checkoutPaymentTypeFacade
      .getSelectedPaymentTypeState()
      .pipe(map((state) => state.loading)),
  ]).pipe(
    map(([busy, loading]) => busy || loading),
    distinctUntilChanged()
  );

  paymentTypes$: Observable<PaymentType[]> = this.checkoutPaymentTypeFacade
    .getPaymentTypes()
    .pipe(
      tap(() => (this.paymentTypesError = false)),
      catchError((error: HttpErrorModel) => {
        if (
          error.details?.[0]?.type === OccHttpErrorType.CLASS_MISMATCH_ERROR
        ) {
          this.globalMessageService.add(
            { key: 'httpHandlers.forbidden' },
            GlobalMessageType.MSG_TYPE_ERROR
          );
          this.paymentTypesError = true;
        }
        return of([]);
      })
    );

  typeSelected$: Observable<PaymentType> = combineLatest([
    this.checkoutPaymentTypeFacade.getSelectedPaymentTypeState().pipe(
      filter((state) => !state.loading),
      map((state) => state.data)
    ),
    this.paymentTypes$,
  ]).pipe(
    map(
      ([selectedPaymentType, availablePaymentTypes]: [
        PaymentType | undefined,
        PaymentType[],
      ]) => {
        if (
          selectedPaymentType &&
          availablePaymentTypes.find((availablePaymentType) => {
            return availablePaymentType.code === selectedPaymentType.code;
          })
        ) {
          return selectedPaymentType;
        }
        if (availablePaymentTypes.length) {
          this.busy$.next(true);
          this.checkoutPaymentTypeFacade
            .setPaymentType(
              availablePaymentTypes[0].code as string,
              this.poNumberInputElement?.nativeElement?.value
            )
            .subscribe({
              complete: () => this.onSuccess(),
              error: () => this.onError(),
            });
          return availablePaymentTypes[0];
        }
        return undefined;
      }
    ),
    filter(isNotUndefined),
    distinctUntilChanged(),
    tap((selected) => {
      this.typeSelected = selected?.code;
      this.checkoutStepService.disableEnableStep(
        CheckoutStepType.PAYMENT_DETAILS,
        selected?.code === B2BPaymentTypeEnum.ACCOUNT_PAYMENT
      );
    })
  );

  cartPoNumber$: Observable<string> = this.checkoutPaymentTypeFacade
    .getPurchaseOrderNumberState()
    .pipe(
      filter((state) => !state.loading),
      map((state) => state.data),
      filter(isNotUndefined),
      distinctUntilChanged()
    );

  activeCartFacade: ActiveCartFacade = inject(ActiveCartFacade);
  isPONumberEditable$: Observable<boolean> = this.activeCartFacade
    .getActive()
    .pipe(map((cart) => !cart?.quotePurchaseOrderNumber));

  constructor(
    protected checkoutPaymentTypeFacade: CheckoutPaymentTypeFacade,
    protected checkoutStepService: CheckoutStepService,
    protected activatedRoute: ActivatedRoute,
    protected globalMessageService: GlobalMessageService
  ) {}

  changeType(code: string): void {
    this.busy$.next(true);
    this.typeSelected = code;

    this.checkoutPaymentTypeFacade
      .setPaymentType(code, this.poNumberInputElement.nativeElement.value)
      .subscribe({
        complete: () => this.onSuccess(),
        error: (error) => {
          if (error.details?.[0]?.message) {
            this.globalMessageService.add(
              error.details?.[0]?.message,
              GlobalMessageType.MSG_TYPE_ERROR
            );
          }
          this.onError();
        },
      });
  }

  next(): void {
    if (
      this.busy$.value ||
      !this.typeSelected ||
      (this.typeSelected === this.accountPaymentType &&
        this.fiscalIdForm &&
        !this.fiscalIdForm.validate())
    ) {
      return;
    }

    const poNumberInput = this.poNumberInputElement.nativeElement.value;
    // if the PO number didn't change
    if (poNumberInput === getLastValueSync(this.cartPoNumber$)) {
      this.submitFiscalId();
      return;
    }

    this.busy$.next(true);
    this.subscriptions.add(
      this.checkoutPaymentTypeFacade
        .setPaymentType(this.typeSelected, poNumberInput)
        .subscribe({
          // we don't call onSuccess here, because it can cause a spinner flickering
          complete: () => this.submitFiscalId(),
          error: (error) => {
            if (error.details?.[0]?.message) {
              this.globalMessageService.add(
                error.details?.[0]?.message,
                GlobalMessageType.MSG_TYPE_ERROR
              );
            }
            this.onError();
          },
        })
    );
  }

  protected submitFiscalId(): void {
    this.busy$.next(true);
    this.subscriptions.add(
      (this.typeSelected === this.accountPaymentType
        ? (this.fiscalIdForm?.submit() ?? of(true))
        : of(true)
      )
        .pipe(finalize(() => this.onSuccess()))
        .subscribe((success) => {
          if (success) {
            this.checkoutStepService.next(this.activatedRoute);
          }
        })
    );
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }

  back(): void {
    this.checkoutStepService.back(this.activatedRoute);
  }

  protected onSuccess(): void {
    this.busy$.next(false);
  }

  protected onError(): void {
    this.busy$.next(false);
  }
}
