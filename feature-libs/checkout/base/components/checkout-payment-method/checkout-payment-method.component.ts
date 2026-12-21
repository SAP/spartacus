/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnDestroy,
  OnInit,
  Optional,
  ViewChild,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ActiveCartFacade } from '@spartacus/cart/base/root';
import {
  CheckoutDeliveryAddressFacade,
  CheckoutPaymentFacade,
  CheckoutStepType,
} from '@spartacus/checkout/base/root';
import {
  Address,
  FeatureDirective,
  getLastValueSync,
  GlobalMessageService,
  GlobalMessageType,
  PaymentDetails,
  TranslatePipe,
  TranslationService,
  UserPaymentService,
  WindowRef,
} from '@spartacus/core';
import {
  Card,
  CardComponent,
  FocusDirective,
  ICON_TYPE,
  SelectFocusUtility,
  SpinnerComponent,
} from '@spartacus/storefront';
import {
  BehaviorSubject,
  combineLatest,
  Observable,
  of,
  Subscription,
} from 'rxjs';
import {
  distinctUntilChanged,
  filter,
  finalize,
  map,
  switchMap,
  take,
  tap,
} from 'rxjs/operators';
import { FiscalIdFormComponent } from '../fiscal-id-form/fiscal-id-form.component';
import { CheckoutBillingAddressFormComponent } from '../checkout-billing-address/checkout-billing-address-form.component';
import { CheckoutStepService } from '../services/checkout-step.service';
import { CheckoutPaymentFormComponent } from './checkout-payment-form/checkout-payment-form.component';

@Component({
  selector: 'cx-payment-method',
  templateUrl: './checkout-payment-method.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    NgIf,
    NgFor,
    CardComponent,
    CheckoutPaymentFormComponent,
    FiscalIdFormComponent,
    CheckoutBillingAddressFormComponent,
    SpinnerComponent,
    AsyncPipe,
    TranslatePipe,
    FocusDirective,
    FeatureDirective,
  ],
})
export class CheckoutPaymentMethodComponent implements OnInit, OnDestroy {
  @ViewChild(FiscalIdFormComponent)
  fiscalIdForm?: FiscalIdFormComponent;

  @ViewChild(CheckoutPaymentFormComponent)
  paymentForm?: CheckoutPaymentFormComponent;

  validateFiscalId = (): boolean => this.fiscalIdForm?.validate() ?? true;

  get isB2BCheckout(): boolean {
    return !!this.checkoutStepService.getCheckoutStep(
      'paymentType' as CheckoutStepType
    );
  }

  protected subscriptions = new Subscription();
  protected deliveryAddress: Address | undefined;
  protected busy$ = new BehaviorSubject<boolean>(false);
  @Optional() protected focusService = inject(SelectFocusUtility);
  @Optional() protected windowRef = inject(WindowRef);

  cards$: Observable<{ content: Card; paymentMethod: PaymentDetails }[]>;
  iconTypes = ICON_TYPE;
  isGuestCheckout = false;
  newPaymentFormManuallyOpened = false;
  doneAutoSelect = false;
  paymentDetails?: PaymentDetails;

  isUpdating$: Observable<boolean> = combineLatest([
    this.busy$,
    this.userPaymentService.getPaymentMethodsLoading(),
    this.checkoutPaymentFacade
      .getPaymentDetailsState()
      .pipe(map((state) => state.loading)),
  ]).pipe(
    map(
      ([busy, userPaymentLoading, paymentMethodLoading]) =>
        busy || userPaymentLoading || paymentMethodLoading
    ),
    distinctUntilChanged()
  );

  get backBtnText() {
    return this.checkoutStepService.getBackBntText(this.activatedRoute);
  }

  get existingPaymentMethods$(): Observable<PaymentDetails[]> {
    return this.userPaymentService.getPaymentMethods();
  }

  get selectedMethod$(): Observable<PaymentDetails | undefined> {
    return this.checkoutPaymentFacade.getPaymentDetailsState().pipe(
      filter((state) => !state.loading),
      map((state) => state.data),
      distinctUntilChanged((prev, curr) => prev?.id === curr?.id)
    );
  }

  constructor(
    protected userPaymentService: UserPaymentService,
    protected checkoutDeliveryAddressFacade: CheckoutDeliveryAddressFacade,
    protected checkoutPaymentFacade: CheckoutPaymentFacade,
    protected activatedRoute: ActivatedRoute,
    protected translationService: TranslationService,
    protected activeCartFacade: ActiveCartFacade,
    protected checkoutStepService: CheckoutStepService,
    protected globalMessageService: GlobalMessageService
  ) {}

  ngOnInit(): void {
    if (!getLastValueSync(this.activeCartFacade.isGuestCart())) {
      this.userPaymentService.loadPaymentMethods();
    } else {
      this.isGuestCheckout = true;
    }

    this.checkoutDeliveryAddressFacade
      .getDeliveryAddressState()
      .pipe(
        filter((state) => !state.loading),
        take(1),
        map((state) => state.data)
      )
      .subscribe((address) => {
        this.deliveryAddress = address;
      });

    this.cards$ = combineLatest([
      this.existingPaymentMethods$.pipe(
        switchMap((methods) => {
          return !methods?.length
            ? of([])
            : combineLatest(
                methods.map((method) =>
                  combineLatest([
                    of(method),
                    this.translationService.translate('paymentCard.expires', {
                      month: method.expiryMonth,
                      year: method.expiryYear,
                    }),
                  ]).pipe(
                    map(([payment, translation]) => ({
                      payment,
                      expiryTranslation: translation,
                    }))
                  )
                )
              );
        })
      ),
      this.selectedMethod$,
      this.translationService.translate('paymentForm.useThisPayment'),
      this.translationService.translate('paymentCard.defaultPaymentMethod'),
      this.translationService.translate('paymentCard.selectedPayment'),
    ]).pipe(
      tap(([paymentMethods, selectedMethod]) =>
        this.selectDefaultPaymentMethod(paymentMethods, selectedMethod)
      ),
      map(
        ([
          paymentMethods,
          selectedMethod,
          textUseThisPayment,
          textDefaultPaymentMethod,
          textSelected,
        ]) =>
          paymentMethods.map((payment) => ({
            content: this.createCard(
              payment.payment,
              {
                textExpires: payment.expiryTranslation,
                textUseThisPayment,
                textDefaultPaymentMethod,
                textSelected,
              },
              selectedMethod
            ),
            paymentMethod: payment.payment,
          }))
      )
    );
  }

  selectDefaultPaymentMethod(
    paymentMethods: { payment: PaymentDetails; expiryTranslation: string }[],
    selectedMethod: PaymentDetails | undefined
  ) {
    if (
      !this.doneAutoSelect &&
      paymentMethods?.length &&
      (!selectedMethod || Object.keys(selectedMethod).length === 0)
    ) {
      const defaultPaymentMethod = paymentMethods.find(
        (paymentMethod) => paymentMethod.payment.defaultPayment
      );
      if (defaultPaymentMethod) {
        selectedMethod = defaultPaymentMethod.payment;
        this.savePaymentMethod(selectedMethod);
      }
      this.doneAutoSelect = true;
    }
  }

  selectPaymentMethod(paymentDetails: PaymentDetails): void {
    if (paymentDetails?.id === getLastValueSync(this.selectedMethod$)?.id) {
      return;
    }

    this.globalMessageService.add(
      {
        key: 'paymentMethods.paymentMethodSelected',
      },
      GlobalMessageType.MSG_TYPE_INFO
    );

    this.savePaymentMethod(paymentDetails);
    this.focusCardAfterSelecting();
  }

  /**
   * Restores the focus to the Card component after it has been selected and the checkout has finished updating.
   * The focus is lost due to DOM changes making it otherwise impossible to target elements that have been removed.
   */
  focusCardAfterSelecting(): void {
    const cardNodes = Array.from(
      this.windowRef?.document.querySelectorAll('cx-card')
    );
    const triggeredCard =
      this.windowRef?.document.activeElement?.closest('cx-card');

    if (triggeredCard) {
      const selectedCardIndex = cardNodes.indexOf(triggeredCard);
      this.isUpdating$
        .pipe(
          filter((isUpdating) => !isUpdating),
          take(1)
        )
        .subscribe(() => {
          requestAnimationFrame(() => {
            const selectedCard = this.windowRef?.document.querySelectorAll(
              'cx-card'
            )[selectedCardIndex] as HTMLElement;
            this.focusService.findFirstFocusable(selectedCard)?.focus();
          });
        });
    }
  }

  showNewPaymentForm(): void {
    this.newPaymentFormManuallyOpened = true;
  }

  hideNewPaymentForm(): void {
    this.newPaymentFormManuallyOpened = false;
  }

  setPaymentDetails({
    paymentDetails,
    billingAddress,
  }: {
    paymentDetails: PaymentDetails;
    billingAddress?: Address;
  }): void {
    if (this.fiscalIdForm && !this.fiscalIdForm.validate()) {
      return;
    }
    this.paymentDetails = paymentDetails;

    const details: PaymentDetails = { ...paymentDetails };
    details.billingAddress = billingAddress ?? this.deliveryAddress;
    this.busy$.next(true);
    // Save Fiscal ID first so a retry cannot create the same card twice.
    this.subscriptions.add(
      (this.fiscalIdForm?.submit() ?? of(true))
        .pipe(
          filter(Boolean),
          switchMap(() =>
            this.checkoutPaymentFacade.createPaymentDetails(details).pipe(
              tap({
                complete: () =>
                  this.checkoutStepService.next(this.activatedRoute),
              })
            )
          ),
          finalize(() => this.busy$.next(false))
        )
        .subscribe({
          error: () => this.onError(),
        })
    );
  }

  next(): void {
    if (this.busy$.value) {
      return;
    }
    this.busy$.next(true);
    this.subscriptions.add(
      (this.fiscalIdForm?.submit() ?? of(true))
        .pipe(finalize(() => this.busy$.next(false)))
        .subscribe((success) => {
          if (success) {
            this.checkoutStepService.next(this.activatedRoute);
          }
        })
    );
  }

  back(): void {
    this.checkoutStepService.back(this.activatedRoute);
  }

  protected savePaymentMethod(paymentDetails: PaymentDetails): void {
    this.busy$.next(true);
    this.subscriptions.add(
      this.checkoutPaymentFacade.setPaymentDetails(paymentDetails).subscribe({
        complete: () => this.onSuccess(),
        error: () => this.onError(),
      })
    );
  }

  protected getCardIcon(code: string): string {
    let ccIcon: string;
    if (code === 'visa') {
      ccIcon = this.iconTypes.VISA;
    } else if (code === 'master' || code === 'mastercard_eurocard') {
      ccIcon = this.iconTypes.MASTER_CARD;
    } else if (code === 'diners') {
      ccIcon = this.iconTypes.DINERS_CLUB;
    } else if (code === 'amex') {
      ccIcon = this.iconTypes.AMEX;
    } else {
      ccIcon = this.iconTypes.CREDIT_CARD;
    }

    return ccIcon;
  }

  protected createCard(
    paymentDetails: PaymentDetails,
    cardLabels: {
      textDefaultPaymentMethod: string;
      textExpires: string;
      textUseThisPayment: string;
      textSelected: string;
    },
    selected: PaymentDetails | undefined
  ): Card {
    const isSelected = selected?.id === paymentDetails.id;
    const role = !isSelected ? 'button' : 'application';

    return {
      role,
      title: paymentDetails.defaultPayment
        ? cardLabels.textDefaultPaymentMethod
        : '',
      textBold: paymentDetails.accountHolderName,
      text: [paymentDetails.cardNumber ?? '', cardLabels.textExpires],
      img: this.getCardIcon(paymentDetails.cardType?.code as string),
      actions: isSelected
        ? []
        : [{ name: cardLabels.textUseThisPayment, event: 'send' }],
      header: isSelected ? cardLabels.textSelected : undefined,
      label: paymentDetails.defaultPayment
        ? 'paymentCard.defaultPaymentLabel'
        : 'paymentCard.additionalPaymentLabel',
    };
  }

  protected onSuccess(): void {
    this.busy$.next(false);
  }

  protected onError(): void {
    this.busy$.next(false);
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
  }
}
