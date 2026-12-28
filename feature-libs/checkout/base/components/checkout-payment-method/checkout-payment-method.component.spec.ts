import { FiscalIdFormComponent } from '../fiscal-id-form/fiscal-id-form.component';
import { Component, Directive, forwardRef, Input, Type } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { ActiveCartFacade } from '@spartacus/cart/base/root';
import {
  CheckoutDeliveryAddressFacade,
  CheckoutPaymentFacade,
  CheckoutFiscalIdFacade,
} from '@spartacus/checkout/base/root';
import {
  Address,
  CxDatePipe,
  FeatureConfigService,
  FeatureDirective,
  FeaturesConfig,
  GlobalMessageService,
  I18nTestingModule,
  MockDatePipe,
  MockTranslatePipe,
  PaymentDetails,
  QueryState,
  TranslatePipe,
  UserPaymentService,
} from '@spartacus/core';
import { provideMockFeatureToggles } from '@spartacus/core/testing/mock-feature-toggles';
import {
  CardComponent,
  FocusConfig,
  FocusDirective,
  ICON_TYPE,
  IconComponent,
  SpinnerComponent,
} from '@spartacus/storefront';
import { MockFeatureDirective } from '@spartacus/storefront/testing/mock-feature-directive';
import {
  BehaviorSubject,
  EMPTY,
  Observable,
  of,
  Subject,
  throwError,
} from 'rxjs';
import { CheckoutStepService } from '../services/checkout-step.service';
import { CheckoutBillingAddressFormComponent } from '../checkout-billing-address/checkout-billing-address-form.component';
import { CheckoutPaymentFormComponent } from './checkout-payment-form/checkout-payment-form.component';
import { CheckoutPaymentMethodComponent } from './checkout-payment-method.component';

@Component({
  selector: 'cx-icon',
  template: '',
})
class MockCxIconComponent {
  @Input() type: ICON_TYPE;
}

const mockPaymentDetails: PaymentDetails = {
  id: 'mock payment id',
  accountHolderName: 'Name',
  cardNumber: '123456789',
  cardType: {
    code: 'Visa',
    name: 'Visa',
  },
  expiryMonth: '01',
  expiryYear: '2022',
  cvn: '123',
};

const mockPayments: PaymentDetails[] = [
  {
    id: 'non default method',
    accountHolderName: 'Name',
    cardNumber: '123456789',
    cardType: {
      code: 'Visa',
      name: 'Visa',
    },
    expiryMonth: '01',
    expiryYear: '2022',
    cvn: '123',
  },
  {
    id: 'default payment method',
    accountHolderName: 'Name',
    cardNumber: '123456789',
    cardType: {
      code: 'Visa',
      name: 'Visa',
    },
    expiryMonth: '01',
    expiryYear: '2022',
    cvn: '123',
    defaultPayment: true,
  },
  mockPaymentDetails,
];

class MockUserPaymentService implements Partial<UserPaymentService> {
  loadPaymentMethods(): void {}
  getPaymentMethods(): Observable<PaymentDetails[]> {
    return EMPTY;
  }
  getPaymentMethodsLoading(): Observable<boolean> {
    return EMPTY;
  }
}

class MockCheckoutPaymentService implements Partial<CheckoutPaymentFacade> {
  setPaymentDetails = vi.fn().mockReturnValue(EMPTY);
  createPaymentDetails(_paymentDetails: PaymentDetails): Observable<unknown> {
    return EMPTY;
  }
  getPaymentDetails(): Observable<PaymentDetails> {
    return of(mockPaymentDetails);
  }
  paymentProcessSuccess() {}

  getPaymentDetailsState(): Observable<QueryState<PaymentDetails | undefined>> {
    return EMPTY;
  }
}
class MockCheckoutDeliveryFacade
  implements Partial<CheckoutDeliveryAddressFacade>
{
  getDeliveryAddressState(): Observable<QueryState<Address | undefined>> {
    return of({ loading: false, error: false, data: undefined });
  }
}

class MockCheckoutStepService implements Partial<CheckoutStepService> {
  getCheckoutStep = vi.fn().mockReturnValue(undefined);
  next = vi.fn();
  back = vi.fn();
  getBackBntText(): string {
    return 'common.back';
  }
}

const mockActivatedRoute = {
  snapshot: {
    url: ['checkout', 'payment-method'],
  },
};

class MockActiveCartService implements Partial<ActiveCartFacade> {
  getActive = vi.fn().mockReturnValue(of({}));
  isGuestCart(): Observable<boolean> {
    return of(false);
  }
}

class MockGlobalMessageService implements Partial<GlobalMessageService> {
  add = vi.fn();
}

const mockAddress: Address = {
  id: 'mock address id',
  firstName: 'John',
  lastName: 'Doe',
  titleCode: 'mr',
  line1: 'Toyosaki 2 create on cart',
  line2: 'line2',
  town: 'town',
  region: { isocode: 'JP-27' },
  postalCode: 'zip',
  country: { isocode: 'JP' },
};

@Component({
  selector: 'cx-payment-form',
  template: '',
  providers: [
    {
      provide: CheckoutPaymentFormComponent,
      useExisting: forwardRef(() => MockPaymentFormComponent),
    },
  ],
})
class MockPaymentFormComponent {
  @Input() showBillingAddress = true;
  @Input() showButtons = true;
  next = vi.fn();
  @Input() validateAdditionalFields?: () => boolean;
  @Input()
  paymentMethodsCount: number;
  @Input()
  setAsDefaultField: boolean;
  @Input()
  loading: boolean;
  @Input()
  paymentDetails?: PaymentDetails;
}

@Component({ selector: 'cx-checkout-billing-address-form', template: '' })
class MockBillingAddressFormComponent {}

@Component({
  selector: 'cx-spinner',
  template: '',
})
class MockSpinnerComponent {}

@Directive({ selector: '[cxFocus]' })
class MockFocusDirective {
  @Input() cxFocus: FocusConfig | undefined;
}

class MockFeatureConfigService implements Partial<FeatureConfigService> {
  isEnabled = vi.fn().mockReturnValue(true);
  isLevel = vi.fn().mockReturnValue(false);
}

describe('CheckoutPaymentMethodComponent', () => {
  let component: CheckoutPaymentMethodComponent;
  let fixture: ComponentFixture<CheckoutPaymentMethodComponent>;
  let mockUserPaymentService: UserPaymentService;
  let mockCheckoutPaymentService: CheckoutPaymentFacade;
  let mockActiveCartService: ActiveCartFacade;
  let checkoutStepService: CheckoutStepService;
  let globalMessageService: GlobalMessageService;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [
        I18nTestingModule,
        CheckoutPaymentMethodComponent,
        CardComponent,
        IconComponent,
        SpinnerComponent,
      ],
      providers: [
        {
          provide: CheckoutFiscalIdFacade,
          useValue: {
            getConfiguration: () => of({ enabled: false, required: false }),
            setFiscalId: () => of(undefined),
          },
        },
        { provide: UserPaymentService, useClass: MockUserPaymentService },
        {
          provide: CheckoutDeliveryAddressFacade,
          useClass: MockCheckoutDeliveryFacade,
        },
        {
          provide: ActiveCartFacade,
          useClass: MockActiveCartService,
        },
        {
          provide: CheckoutPaymentFacade,
          useClass: MockCheckoutPaymentService,
        },
        { provide: CheckoutStepService, useClass: MockCheckoutStepService },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        { provide: GlobalMessageService, useClass: MockGlobalMessageService },
        {
          provide: FeaturesConfig,
          useValue: {
            features: { level: '6.3' },
          },
        },
      ],
    })
      .overrideComponent(CheckoutPaymentMethodComponent, {
        remove: {
          imports: [
            TranslatePipe,
            CxDatePipe,
            CheckoutPaymentFormComponent,
            CheckoutBillingAddressFormComponent,
            SpinnerComponent,
            IconComponent,
            FeatureDirective,
          ],
        },
        add: {
          imports: [
            MockTranslatePipe,
            MockDatePipe,
            MockPaymentFormComponent,
            MockBillingAddressFormComponent,
            MockSpinnerComponent,
            MockCxIconComponent,
            MockFeatureDirective,
          ],
        },
      })
      .compileComponents();

    mockUserPaymentService = TestBed.inject(UserPaymentService);
    mockCheckoutPaymentService = TestBed.inject(CheckoutPaymentFacade);
    mockActiveCartService = TestBed.inject(ActiveCartFacade);
    checkoutStepService = TestBed.inject(
      CheckoutStepService as Type<CheckoutStepService>
    );
    globalMessageService = TestBed.inject(GlobalMessageService);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CheckoutPaymentMethodComponent);
    component = fixture.componentInstance;

    vi.spyOn(component, 'selectPaymentMethod');
    vi.spyOn(component, 'savePaymentMethod');
  });

  // CXEC-74523-TP-22
  // CXEC-74523-TP-23
  // CXEC-74523-TP-25
  it('places billing address before Fiscal ID and delegates new-card Continue to the existing form', () => {
    vi.spyOn(mockUserPaymentService, 'getPaymentMethods').mockReturnValue(
      of([])
    );
    vi.spyOn(
      mockUserPaymentService,
      'getPaymentMethodsLoading'
    ).mockReturnValue(of(false));
    vi.spyOn(
      mockCheckoutPaymentService,
      'getPaymentDetailsState'
    ).mockReturnValue(of({ loading: false, error: false, data: undefined }));
    fixture.detectChanges();
    const billing = fixture.nativeElement.querySelector(
      'cx-checkout-billing-address-form'
    );
    const fiscal = fixture.nativeElement.querySelector('cx-fiscal-id-form');
    const buttons = fixture.nativeElement.querySelector('.cx-checkout-btns');
    expect(
      billing.compareDocumentPosition(fiscal) & Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy();
    expect(
      fiscal.compareDocumentPosition(buttons) & Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy();
    expect(
      fixture.nativeElement.querySelectorAll('cx-fiscal-id-form')
    ).toHaveLength(1);
    const form = fixture.debugElement.query(
      By.directive(MockPaymentFormComponent)
    ).componentInstance;
    expect(form.showBillingAddress).toBe(false);
    expect(form.showButtons).toBe(false);
    buttons.querySelector('.btn-primary').click();
    expect(form.next).toHaveBeenCalledTimes(1);
    expect(checkoutStepService.next).not.toHaveBeenCalled();
  });

  // CXEC-74523-TP-22
  // CXEC-74523-TP-25
  it('shows Fiscal ID for a B2B Card checkout on the Payment step', () => {
    vi.spyOn(checkoutStepService, 'getCheckoutStep').mockReturnValue({
      id: 'paymentType',
    } as any);
    vi.spyOn(mockUserPaymentService, 'getPaymentMethods').mockReturnValue(
      of([])
    );
    vi.spyOn(
      mockUserPaymentService,
      'getPaymentMethodsLoading'
    ).mockReturnValue(of(false));
    vi.spyOn(
      mockCheckoutPaymentService,
      'getPaymentDetailsState'
    ).mockReturnValue(of({ loading: false, error: false, data: undefined }));
    fixture.detectChanges();
    expect(
      fixture.nativeElement.querySelectorAll('cx-fiscal-id-form')
    ).toHaveLength(1);
    const billing = fixture.nativeElement.querySelector(
      'cx-checkout-billing-address-form'
    );
    const fiscal = fixture.nativeElement.querySelector('cx-fiscal-id-form');
    expect(
      billing.compareDocumentPosition(fiscal) & Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy();
  });

  // CXEC-74523-TP-11
  // CXEC-74523-TP-19
  it('waits for Fiscal ID submission before navigating', () => {
    const fiscalFixture = TestBed.createComponent(FiscalIdFormComponent);
    fiscalFixture.detectChanges();
    component.fiscalIdForm = fiscalFixture.componentInstance;
    const submission = new Subject<boolean>();
    vi.spyOn(component.fiscalIdForm, 'submit').mockReturnValue(submission);
    component.next();
    expect(checkoutStepService.next).not.toHaveBeenCalled();
    submission.next(true);
    expect(checkoutStepService.next).toHaveBeenCalledWith(mockActivatedRoute);
  });

  // CXEC-74523-TP-14
  // CXEC-74523-TP-19
  it('stays on Payment after failed Fiscal ID submission', () => {
    const fiscalFixture = TestBed.createComponent(FiscalIdFormComponent);
    fiscalFixture.detectChanges();
    component.fiscalIdForm = fiscalFixture.componentInstance;
    vi.spyOn(component.fiscalIdForm, 'submit').mockReturnValue(of(false));
    component.next();
    expect(checkoutStepService.next).not.toHaveBeenCalled();
  });

  // CXEC-74523-TP-18
  // CXEC-74523-TP-19
  // CXEC-74523-TP-21
  it.each([true, false])(
    'locks payment options during Fiscal ID submission and releases them afterward (success: %s)',
    (success) => {
      vi.spyOn(mockUserPaymentService, 'getPaymentMethods').mockReturnValue(
        of(mockPayments)
      );
      vi.spyOn(
        mockUserPaymentService,
        'getPaymentMethodsLoading'
      ).mockReturnValue(of(false));
      vi.spyOn(
        mockCheckoutPaymentService,
        'getPaymentDetailsState'
      ).mockReturnValue(
        of({ loading: false, error: false, data: mockPaymentDetails })
      );
      const fiscalIdFacade = TestBed.inject(CheckoutFiscalIdFacade);
      vi.spyOn(fiscalIdFacade, 'getConfiguration').mockReturnValue(
        of({ enabled: true, required: true })
      );
      const pending = new Subject<void>();
      const save = vi
        .spyOn(fiscalIdFacade, 'setFiscalId')
        .mockReturnValue(pending);
      fixture = TestBed.createComponent(CheckoutPaymentMethodComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
      component.fiscalIdForm?.control.setValue('123456789');

      expect(fixture.debugElement.queryAll(By.css('cx-card'))).toHaveLength(
        mockPayments.length
      );
      fixture.debugElement
        .query(By.css('.btn-primary'))
        .triggerEventHandler('click');
      // A second Continue must not release the first submission's lock.
      component.next();
      fixture.detectChanges();

      expect(fixture.debugElement.query(By.css('cx-card'))).toBeNull();
      expect(fixture.debugElement.query(By.css('cx-spinner'))).toBeTruthy();
      expect(save).toHaveBeenCalledTimes(1);
      expect(checkoutStepService.next).not.toHaveBeenCalled();

      if (success) {
        pending.next();
        pending.complete();
      } else {
        pending.error(new Error('Fiscal ID save failed'));
        expect(checkoutStepService.next).not.toHaveBeenCalled();
      }
      fixture.detectChanges();

      expect(fixture.debugElement.query(By.css('cx-spinner'))).toBeNull();
      expect(fixture.debugElement.queryAll(By.css('cx-card'))).toHaveLength(
        mockPayments.length
      );
      if (!success) {
        expect(component.fiscalIdForm?.control.value).toBe('123456789');
        save.mockReturnValue(of(undefined));
        fixture.debugElement
          .query(By.css('.btn-primary'))
          .triggerEventHandler('click');
      }
      expect(checkoutStepService.next).toHaveBeenCalledTimes(1);
      expect(checkoutStepService.next).toHaveBeenCalledWith(mockActivatedRoute);
    }
  );

  // CXEC-74523-TP-7
  // CXEC-74523-TP-19
  it('validates Fiscal ID before creating a new payment method', () => {
    const fiscalFixture = TestBed.createComponent(FiscalIdFormComponent);
    fiscalFixture.detectChanges();
    component.fiscalIdForm = fiscalFixture.componentInstance;
    vi.spyOn(component.fiscalIdForm, 'validate').mockReturnValue(false);
    const create = vi.spyOn(mockCheckoutPaymentService, 'createPaymentDetails');
    component.setPaymentDetails({ paymentDetails: mockPaymentDetails });
    expect(create).not.toHaveBeenCalled();
    expect(checkoutStepService.next).not.toHaveBeenCalled();
  });

  // CXEC-74523-TP-14
  // CXEC-74523-TP-15
  // CXEC-74523-TP-19
  it('creates a new payment method only once after correcting a rejected Fiscal ID', () => {
    const fiscalIdFacade = TestBed.inject(CheckoutFiscalIdFacade);
    vi.spyOn(fiscalIdFacade, 'getConfiguration').mockReturnValue(
      of({ enabled: true, required: true })
    );
    const submit = vi
      .spyOn(fiscalIdFacade, 'setFiscalId')
      .mockReturnValueOnce(throwError(() => ({ status: 400 })))
      .mockReturnValue(of(undefined));
    const fiscalFixture = TestBed.createComponent(FiscalIdFormComponent);
    fiscalFixture.detectChanges();
    component.fiscalIdForm = fiscalFixture.componentInstance;
    component.fiscalIdForm.control.setValue('invalid');
    component.showNewPaymentForm();
    const create = vi.spyOn(mockCheckoutPaymentService, 'createPaymentDetails');

    component.setPaymentDetails({ paymentDetails: mockPaymentDetails });

    expect(create).not.toHaveBeenCalled();
    expect(checkoutStepService.next).not.toHaveBeenCalled();
    expect(component.fiscalIdForm.control.value).toBe('invalid');
    expect(component['busy$'].value).toBe(false);

    component.fiscalIdForm.control.setValue('123456789');
    component.setPaymentDetails({ paymentDetails: mockPaymentDetails });

    expect(create).toHaveBeenCalledTimes(1);
    expect(submit).toHaveBeenCalledTimes(2);
    expect(checkoutStepService.next).toHaveBeenCalledTimes(1);
    expect(checkoutStepService.next).toHaveBeenCalledWith(mockActivatedRoute);
  });

  // CXEC-74523-TP-19
  it('waits for Fiscal ID processing and then new payment creation before navigating', () => {
    const fiscalFixture = TestBed.createComponent(FiscalIdFormComponent);
    fiscalFixture.detectChanges();
    component.fiscalIdForm = fiscalFixture.componentInstance;
    const fiscalIdRequest = new Subject<boolean>();
    const paymentRequest = new Subject<unknown>();
    const submit = vi
      .spyOn(component.fiscalIdForm, 'submit')
      .mockReturnValue(fiscalIdRequest);
    const create = vi
      .spyOn(mockCheckoutPaymentService, 'createPaymentDetails')
      .mockReturnValue(paymentRequest);

    component.setPaymentDetails({ paymentDetails: mockPaymentDetails });
    expect(create).not.toHaveBeenCalled();
    expect(checkoutStepService.next).not.toHaveBeenCalled();

    fiscalIdRequest.next(true);
    fiscalIdRequest.complete();
    expect(create).toHaveBeenCalledTimes(1);
    paymentRequest.next(mockPaymentDetails);
    expect(checkoutStepService.next).not.toHaveBeenCalled();

    paymentRequest.complete();
    expect(submit).toHaveBeenCalledTimes(1);
    expect(checkoutStepService.next).toHaveBeenCalledTimes(1);
    expect(checkoutStepService.next).toHaveBeenCalledWith(mockActivatedRoute);
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });

  describe('component behavior', () => {
    it('should show loader during existing payment methods loading', () => {
      component.isUpdating$ = of(true);
      vi.spyOn(mockUserPaymentService, 'getPaymentMethods').mockReturnValue(
        of([])
      );
      vi.spyOn(
        mockCheckoutPaymentService,
        'getPaymentDetailsState'
      ).mockReturnValue(of({ loading: false, error: false, data: undefined }));

      component.ngOnInit();
      fixture.detectChanges();

      expect(fixture.debugElement.queryAll(By.css('cx-card')).length).toEqual(
        0
      );
      expect(fixture.debugElement.query(By.css('cx-spinner'))).toBeTruthy();
      expect(fixture.debugElement.query(By.css('cx-payment-form'))).toBeFalsy();
    });

    it('should select default payment method when nothing is selected', () => {
      vi.spyOn(mockUserPaymentService, 'getPaymentMethods').mockReturnValue(
        of(mockPayments)
      );
      vi.spyOn(
        mockCheckoutPaymentService,
        'getPaymentDetailsState'
      ).mockReturnValue(of({ loading: false, error: false, data: undefined }));

      component.ngOnInit();
      fixture.detectChanges();

      expect(mockCheckoutPaymentService.setPaymentDetails).toHaveBeenCalledWith(
        mockPayments[1]
      );
    });

    it('should show form to add new payment method, when there are no existing methods', () => {
      component.isUpdating$ = of(false);
      vi.spyOn(mockUserPaymentService, 'getPaymentMethods').mockReturnValue(
        of([])
      );
      vi.spyOn(
        mockCheckoutPaymentService,
        'getPaymentDetailsState'
      ).mockReturnValue(of({ loading: false, error: false, data: undefined }));

      component.ngOnInit();
      fixture.detectChanges();

      expect(fixture.debugElement.queryAll(By.css('cx-card')).length).toEqual(
        0
      );
      expect(fixture.debugElement.query(By.css('cx-spinner'))).toBeFalsy();
      expect(
        fixture.debugElement.query(By.css('cx-payment-form'))
      ).toBeTruthy();
    });

    it('should create and select new payment method and redirect', () => {
      const selectedPaymentMethod$ = new Subject<
        QueryState<PaymentDetails | undefined>
      >();
      vi.spyOn(
        mockUserPaymentService,
        'getPaymentMethodsLoading'
      ).mockReturnValue(of(false));
      vi.spyOn(mockUserPaymentService, 'getPaymentMethods').mockReturnValue(
        of([])
      );
      vi.spyOn(
        mockCheckoutPaymentService,
        'getPaymentDetailsState'
      ).mockReturnValue(selectedPaymentMethod$);
      vi.spyOn(mockCheckoutPaymentService, 'createPaymentDetails');

      component.ngOnInit();
      fixture.detectChanges();

      component.setPaymentDetails({
        paymentDetails: mockPaymentDetails,
        billingAddress: mockAddress,
      });

      expect(
        mockCheckoutPaymentService.createPaymentDetails
      ).toHaveBeenCalledWith({
        ...mockPaymentDetails,
        billingAddress: mockAddress,
      });
      selectedPaymentMethod$.next({
        loading: false,
        error: false,
        data: mockPaymentDetails,
      });
      expect(checkoutStepService.next).toHaveBeenCalledWith(
        <any>mockActivatedRoute
      );
    });

    it('should show form for creating new method after clicking new payment method button', () => {
      component.isUpdating$ = of(false);
      vi.spyOn(mockUserPaymentService, 'getPaymentMethods').mockReturnValue(
        of([mockPaymentDetails])
      );
      vi.spyOn(
        mockCheckoutPaymentService,
        'getPaymentDetailsState'
      ).mockReturnValue(of({ loading: false, error: false, data: undefined }));

      component.ngOnInit();
      fixture.detectChanges();
      fixture.debugElement
        .queryAll(By.css('button'))
        .filter(
          (btn) =>
            btn.nativeElement.textContent?.trim() ===
            'paymentForm.addNewPayment'
        )[0]
        .nativeElement.click();
      fixture.detectChanges();

      expect(fixture.debugElement.queryAll(By.css('cx-card')).length).toEqual(
        0
      );
      expect(fixture.debugElement.query(By.css('cx-spinner'))).toBeFalsy();
      expect(
        fixture.debugElement.query(By.css('cx-payment-form'))
      ).toBeTruthy();
    });

    it('should have enabled button when there is selected method', () => {
      const getContinueButton = () => {
        return fixture.debugElement
          .queryAll(By.css('button'))
          .filter(
            (btn) => btn.nativeElement.textContent?.trim() === 'common.continue'
          )[0];
      };
      const selectedPaymentMethod$ = new BehaviorSubject<
        QueryState<PaymentDetails | undefined>
      >({
        loading: false,
        error: false,
        data: undefined,
      });

      component.isUpdating$ = of(false);
      vi.spyOn(mockUserPaymentService, 'getPaymentMethods').mockReturnValue(
        of([mockPaymentDetails])
      );
      vi.spyOn(
        mockCheckoutPaymentService,
        'getPaymentDetailsState'
      ).mockReturnValue(selectedPaymentMethod$);

      component.ngOnInit();
      fixture.detectChanges();

      expect(getContinueButton().nativeElement.disabled).toBeTruthy();
      selectedPaymentMethod$.next({
        loading: false,
        error: false,
        data: mockPaymentDetails,
      });
      fixture.detectChanges();
      expect(getContinueButton().nativeElement.disabled).toBeFalsy();
    });

    it('should not add select action for selected card', () => {
      const selectedPaymentMethod: PaymentDetails = {
        id: 'selected payment method',
        accountHolderName: 'Name',
        cardNumber: '123456789',
        cardType: {
          code: 'Visa',
          name: 'Visa',
        },
        expiryMonth: '01',
        expiryYear: '2022',
        cvn: '123',
        defaultPayment: true,
      };
      const card = component['createCard'](
        selectedPaymentMethod,
        {
          textDefaultPaymentMethod: '✓ DEFAULT',
          textExpires: 'Expires',
          textUseThisPayment: 'Use this payment',
          textSelected: 'Selected',
        },
        selectedPaymentMethod
      );
      expect(card.actions?.length).toBe(0);
    });

    it('should after each payment method selection change that in backend', () => {
      const mockPayments: PaymentDetails[] = [
        mockPaymentDetails,
        {
          id: 'default payment method',
          accountHolderName: 'Name',
          cardNumber: '123456789',
          cardType: {
            code: 'Visa',
            name: 'Visa',
          },
          expiryMonth: '01',
          expiryYear: '2022',
          cvn: '123',
          defaultPayment: true,
        },
      ];
      vi.spyOn(mockUserPaymentService, 'getPaymentMethods').mockReturnValue(
        of(mockPayments)
      );
      vi.spyOn(
        mockCheckoutPaymentService,
        'getPaymentDetailsState'
      ).mockReturnValue(
        of({ loading: false, error: false, data: mockPaymentDetails })
      );

      component.ngOnInit();
      fixture.detectChanges();
      fixture.debugElement
        .queryAll(By.css('cx-card'))[1]
        .query(By.css('.btn'))
        .nativeElement.click();

      expect(mockCheckoutPaymentService.setPaymentDetails).toHaveBeenCalledWith(
        mockPayments[1]
      );
    });

    it('should not try to load methods for guest checkout', () => {
      vi.spyOn(mockUserPaymentService, 'loadPaymentMethods').mockImplementation(
        () => {}
      );
      vi.spyOn(mockUserPaymentService, 'getPaymentMethods').mockReturnValue(
        of([])
      );
      vi.spyOn(mockActiveCartService, 'isGuestCart').mockReturnValue(of(true));

      component.ngOnInit();

      expect(mockUserPaymentService.loadPaymentMethods).not.toHaveBeenCalled();
    });

    it('should show selected card, when there was previously selected method', () => {
      const mockPayments: PaymentDetails[] = [
        mockPaymentDetails,
        {
          id: 'default payment method',
          accountHolderName: 'Name',
          cardNumber: '123456789',
          cardType: {
            code: 'Visa',
            name: 'Visa',
          },
          expiryMonth: '01',
          expiryYear: '2022',
          cvn: '123',
          defaultPayment: true,
        },
      ];
      vi.spyOn(mockUserPaymentService, 'getPaymentMethods').mockReturnValue(
        of(mockPayments)
      );
      vi.spyOn(
        mockCheckoutPaymentService,
        'getPaymentDetailsState'
      ).mockReturnValue(
        of({ loading: false, error: false, data: mockPaymentDetails })
      );

      component.ngOnInit();
      fixture.detectChanges();

      expect(
        mockCheckoutPaymentService.setPaymentDetails
      ).not.toHaveBeenCalled();
    });

    it('should go to previous step after clicking back', () => {
      component.isUpdating$ = of(false);
      vi.spyOn(mockUserPaymentService, 'getPaymentMethods').mockReturnValue(
        of([mockPaymentDetails])
      );
      vi.spyOn(
        mockCheckoutPaymentService,
        'getPaymentDetailsState'
      ).mockReturnValue(of({ loading: false, error: false, data: undefined }));

      component.ngOnInit();
      fixture.detectChanges();
      fixture.debugElement
        .queryAll(By.css('button'))
        .filter(
          (btn) => btn.nativeElement.textContent?.trim() === 'common.back'
        )[0]
        .nativeElement.click();
      fixture.detectChanges();

      expect(checkoutStepService.back).toHaveBeenCalledWith(
        <any>mockActivatedRoute
      );
    });

    it('should be able to select payment method', () => {
      fixture.detectChanges();

      component.selectPaymentMethod(mockPaymentDetails);

      expect(mockCheckoutPaymentService.setPaymentDetails).toHaveBeenCalledWith(
        mockPaymentDetails
      );
      expect(component['savePaymentMethod']).toHaveBeenCalledWith(
        mockPaymentDetails
      );
      expect(globalMessageService.add).toHaveBeenCalled();
    });

    it('should NOT be able to select payment method if the selection is the same as the currently set payment details', () => {
      mockCheckoutPaymentService.getPaymentDetailsState = vi
        .fn()
        .mockReturnValue(
          of({ loading: false, error: false, data: mockPayments[0] })
        );
      fixture.detectChanges();

      component.selectPaymentMethod(mockPayments[0]);

      expect(
        mockCheckoutPaymentService.setPaymentDetails
      ).not.toHaveBeenCalledWith(mockPayments[0]);
      expect(component['savePaymentMethod']).not.toHaveBeenCalledWith(
        mockPayments[0]
      );
      expect(globalMessageService.add).not.toHaveBeenCalled();
    });

    describe('createCard().role', () => {
      let paymentMethod1: PaymentDetails;
      beforeEach(() => {
        paymentMethod1 = {
          id: 'selected payment method',
          accountHolderName: 'Name',
          cardNumber: '123456789',
          cardType: {
            code: 'Visa',
            name: 'Visa',
          },
          expiryMonth: '01',
          expiryYear: '2022',
          cvn: '123',
          defaultPayment: true,
        };
      });

      it('should be set to "application" for selected payment card', () => {
        expect(
          component['createCard'](
            paymentMethod1,
            {
              textDefaultPaymentMethod: '✓ DEFAULT',
              textExpires: 'Expires',
              textUseThisPayment: 'Use this payment',
              textSelected: 'Selected',
            },
            paymentMethod1
          ).role
        ).toEqual('application');
      });

      it('should be set to "button" for non selected payment cards', () => {
        expect(
          component['createCard'](
            paymentMethod1,
            {
              textDefaultPaymentMethod: '✓ DEFAULT',
              textExpires: 'Expires',
              textUseThisPayment: 'Use this payment',
              textSelected: 'Selected',
            },
            { ...paymentMethod1, id: 'newId' }
          ).role
        ).toEqual('button');
      });
    });

    describe('focusCardAfterSelecting', () => {
      it('should refocus the selected card after updating', async () => {
        vi.useFakeTimers();
        const card = document.createElement('cx-card');
        const selectButton = document.createElement('button');
        card.appendChild(selectButton);
        card.tabIndex = 0;
        document.body.appendChild(card);
        selectButton.focus();
        component['isUpdating$'] = of(false);
        vi.spyOn(card, 'focus');
        vi.spyOn(
          component['focusService'],
          'findFirstFocusable'
        ).mockReturnValue(card);

        component.focusCardAfterSelecting();
        await vi.advanceTimersByTimeAsync(16); // Wait for requestAnimationFrame

        expect(card.focus).toHaveBeenCalled();
        vi.useRealTimers();
      });
    });
  });
});

describe('CheckoutPaymentMethodComponent - a11yImproveCheckoutFocus', () => {
  let fixture: ComponentFixture<CheckoutPaymentMethodComponent>;
  let component: CheckoutPaymentMethodComponent;
  let userPaymentService: UserPaymentService;
  let checkoutPaymentService: CheckoutPaymentFacade;

  const getAddNewPaymentButton = () =>
    fixture.debugElement.query(
      By.css('.cx-checkout-btns-top button.btn-secondary')
    );

  async function configure(featureToggle: boolean) {
    await TestBed.configureTestingModule({
      imports: [
        I18nTestingModule,
        CheckoutPaymentMethodComponent,
        CardComponent,
        IconComponent,
        SpinnerComponent,
      ],
      providers: [
        {
          provide: CheckoutFiscalIdFacade,
          useValue: {
            getConfiguration: () => of({ enabled: false, required: false }),
            setFiscalId: () => of(undefined),
          },
        },
        { provide: UserPaymentService, useClass: MockUserPaymentService },
        {
          provide: CheckoutDeliveryAddressFacade,
          useClass: MockCheckoutDeliveryFacade,
        },
        { provide: ActiveCartFacade, useClass: MockActiveCartService },
        {
          provide: CheckoutPaymentFacade,
          useClass: MockCheckoutPaymentService,
        },
        { provide: CheckoutStepService, useClass: MockCheckoutStepService },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        { provide: GlobalMessageService, useClass: MockGlobalMessageService },
        { provide: FeatureConfigService, useClass: MockFeatureConfigService },
      ],
    })
      .overrideComponent(CheckoutPaymentMethodComponent, {
        remove: {
          imports: [
            TranslatePipe,
            CxDatePipe,
            CheckoutPaymentFormComponent,
            CheckoutBillingAddressFormComponent,
            SpinnerComponent,
            IconComponent,
            FocusDirective,
          ],
        },
        add: {
          imports: [
            MockTranslatePipe,
            MockDatePipe,
            MockPaymentFormComponent,
            MockBillingAddressFormComponent,
            MockSpinnerComponent,
            MockCxIconComponent,
            MockFocusDirective,
          ],
        },
      })
      .compileComponents();

    (
      TestBed.inject(FeatureConfigService).isEnabled as ReturnType<typeof vi.fn>
    ).mockImplementation((f: string) =>
      f.startsWith('!') ? !featureToggle : featureToggle
    );

    userPaymentService = TestBed.inject(UserPaymentService);
    checkoutPaymentService = TestBed.inject(CheckoutPaymentFacade);

    vi.spyOn(userPaymentService, 'getPaymentMethods').mockReturnValue(
      of([mockPaymentDetails])
    );
    vi.spyOn(checkoutPaymentService, 'getPaymentDetailsState').mockReturnValue(
      of({ loading: false, error: false, data: undefined })
    );

    fixture = TestBed.createComponent(CheckoutPaymentMethodComponent);
    component = fixture.componentInstance;
    component.isUpdating$ = of(false);
    component.ngOnInit();
    fixture.detectChanges();
  }

  it('should bind autofocus to the "add new payment" button when the feature is enabled', async () => {
    await configure(true);

    const button = getAddNewPaymentButton();
    expect(button).toBeTruthy();

    const directive = button.injector.get(MockFocusDirective);
    expect(directive.cxFocus).toEqual(
      expect.objectContaining({ autofocus: true })
    );
  });

  it('should NOT bind autofocus to the "add new payment" button when the feature is disabled', async () => {
    await configure(false);

    const button = getAddNewPaymentButton();
    expect(button).toBeTruthy();

    expect(() => button.injector.get(MockFocusDirective)).toThrow();
  });
});
