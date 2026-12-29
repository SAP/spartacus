import {
  ChangeDetectionStrategy,
  Component,
  DebugElement,
  Input,
} from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule, UntypedFormGroup } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { NgSelectModule } from '@ng-select/ng-select';
import {
  CheckoutDeliveryAddressFacade,
  CheckoutPaymentFacade,
} from '@spartacus/checkout/base/root';
import {
  Address,
  CardType,
  Country,
  CxDatePipe,
  GlobalMessageService,
  I18nTestingModule,
  MockDatePipe,
  MockTranslatePipe,
  PaymentDetails,
  TranslatePipe,
  UserAddressService,
  UserPaymentService,
} from '@spartacus/core';
import {
  CardComponent,
  FocusDirective,
  FocusFirstInvalidFieldDirective,
  FormErrorsModule,
  ICON_TYPE,
  IconComponent,
  LaunchDialogService,
  NgSelectA11yModule,
  SpinnerComponent,
} from '@spartacus/storefront';
import {
  MockFeatureTogglesController,
  provideMockFeatureToggles,
} from 'core-libs/core/src/features-config/feature-toggles/testing';
import { EMPTY, Observable, firstValueFrom, of } from 'rxjs';
import {
  CheckoutBillingAddressFormComponent,
  CheckoutBillingAddressFormService,
} from '../../checkout-billing-address';
import { CheckoutPaymentFormComponent } from './checkout-payment-form.component';

@Component({
  selector: 'cx-spinner',
  template: '',
  imports: [
    ReactiveFormsModule,
    NgSelectModule,
    NgSelectA11yModule,
    I18nTestingModule,
    FormErrorsModule,
  ],
})
class MockSpinnerComponent {}

const mockBillingCountries: Country[] = [
  {
    isocode: 'CA',
    name: 'Canada',
  },
];

const mockBillingAddress: Address = {
  firstName: 'John',
  lastName: 'Doe',
  line1: 'Green Street',
  line2: '420',
  town: 'Montreal',
  postalCode: 'H3A',
  country: { isocode: 'CA' },
  region: { isocodeShort: 'QC' },
};

const mockAddress: Address = {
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

const mockCardTypes: CardType[] = [
  {
    code: 'amex',
    name: 'American Express',
  },
  {
    code: 'maestro',
    name: 'Maestro',
  },
];

const mockPayment: any = {
  cardType: {
    code: mockCardTypes[0].code,
  },
  accountHolderName: 'Test Name',
  cardNumber: '1234123412341234',
  expiryMonth: '02',
  expiryYear: 2022,
  cvn: '123',
  defaultPayment: false,
};

@Component({
  selector: 'cx-checkout-billing-address-form',
  template: '',
  imports: [
    ReactiveFormsModule,
    NgSelectModule,
    NgSelectA11yModule,
    I18nTestingModule,
    FormErrorsModule,
  ],
})
class MockBillingAddressFormComponent {
  @Input()
  billingAddress: Address;
  @Input()
  countries$: Observable<Country[]>;
}

@Component({
  selector: 'cx-card',
  template: '',
  imports: [
    ReactiveFormsModule,
    NgSelectModule,
    NgSelectA11yModule,
    I18nTestingModule,
    FormErrorsModule,
  ],
})
class MockCardComponent {
  @Input()
  content: any;
}

@Component({
  selector: 'cx-icon',
  template: '',
  imports: [
    ReactiveFormsModule,
    NgSelectModule,
    NgSelectA11yModule,
    I18nTestingModule,
    FormErrorsModule,
  ],
})
class MockCxIconComponent {
  @Input() type: ICON_TYPE;
}

class MockCheckoutPaymentService implements Partial<CheckoutPaymentFacade> {
  loadSupportedCardTypes = vi.fn();
  getPaymentCardTypes = vi.fn().mockReturnValue(EMPTY);
  getSetPaymentDetailsResultProcess = vi
    .fn()
    .mockReturnValue(of({ loading: false }));
}

class MockCheckoutDeliveryService
  implements Partial<CheckoutDeliveryAddressFacade>
{
  getDeliveryAddressState = vi
    .fn()
    .mockReturnValue(of({ loading: false, error: false, data: undefined }));
  getAddressVerificationResults = vi.fn().mockReturnValue(EMPTY);
  verifyAddress = vi.fn();
  clearAddressVerificationResults = vi.fn();
}

class MockUserPaymentService implements Partial<UserPaymentService> {
  loadBillingCountries = vi.fn();
  getAllBillingCountries = vi.fn().mockReturnValue(of(mockBillingCountries));
}

class MockGlobalMessageService implements Partial<GlobalMessageService> {
  add = vi.fn();
}

class MockLaunchDialogService implements Partial<LaunchDialogService> {
  openDialogAndSubscribe() {
    return EMPTY;
  }
}
class MockUserAddressService implements Partial<UserAddressService> {
  getRegions = vi.fn().mockReturnValue(of([]));
  verifyAddress = vi.fn().mockReturnValue(of({}));
}

class MockCheckoutBillingAddressFormService
  implements Partial<CheckoutBillingAddressFormService>
{
  getBillingAddress(): Address {
    return mockBillingAddress;
  }
  isBillingAddressSameAsDeliveryAddress(): boolean {
    return true;
  }
  isBillingAddressFormValid(): boolean {
    return true;
  }
}
/* eslint-disable no-restricted-syntax */
describe('CheckoutPaymentFormComponent', () => {
  let component: CheckoutPaymentFormComponent;
  let fixture: ComponentFixture<CheckoutPaymentFormComponent>;
  let mockCheckoutDeliveryService: MockCheckoutDeliveryService;
  let mockCheckoutPaymentService: MockCheckoutPaymentService;
  let mockUserPaymentService: MockUserPaymentService;
  let mockGlobalMessageService: MockGlobalMessageService;

  let controls: {
    payment: UntypedFormGroup['controls'];
  };

  beforeEach(async () => {
    mockCheckoutDeliveryService = new MockCheckoutDeliveryService();
    mockCheckoutPaymentService = new MockCheckoutPaymentService();
    mockUserPaymentService = new MockUserPaymentService();
    mockGlobalMessageService = new MockGlobalMessageService();

    TestBed.configureTestingModule({
      imports: [
        ReactiveFormsModule,
        NgSelectModule,
        NgSelectA11yModule,
        FormErrorsModule,
        CheckoutPaymentFormComponent,
      ],
      providers: [
        { provide: LaunchDialogService, useClass: MockLaunchDialogService },
        {
          provide: CheckoutPaymentFacade,
          useValue: mockCheckoutPaymentService,
        },
        {
          provide: CheckoutDeliveryAddressFacade,
          useValue: mockCheckoutDeliveryService,
        },
        { provide: UserPaymentService, useValue: mockUserPaymentService },
        { provide: GlobalMessageService, useValue: mockGlobalMessageService },
        { provide: UserAddressService, useClass: MockUserAddressService },
        {
          provide: CheckoutBillingAddressFormService,
          useClass: MockCheckoutBillingAddressFormService,
        },
        provideMockFeatureToggles({ a11yImproveCheckoutFocus: true }),
      ],
    })
      .overrideComponent(CheckoutPaymentFormComponent, {
        remove: {
          imports: [
            TranslatePipe,
            CxDatePipe,
            CardComponent,
            CheckoutBillingAddressFormComponent,
            IconComponent,
            SpinnerComponent,
          ],
        },
        add: {
          changeDetection: ChangeDetectionStrategy.Eager,
          imports: [
            MockTranslatePipe,
            MockDatePipe,
            MockCardComponent,
            MockBillingAddressFormComponent,
            MockCxIconComponent,
            MockSpinnerComponent,
          ],
        },
      })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CheckoutPaymentFormComponent);
    component = fixture.componentInstance;
    controls = {
      payment: component.paymentForm.controls,
    };
    vi.spyOn(component.setPaymentDetails, 'emit');
    vi.spyOn(component.closeForm, 'emit');
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });

  it('it should patch the form if the payment details is provided', () => {
    const mockPaymentDetails: PaymentDetails = {
      id: 'test',
    };
    component.paymentDetails = mockPaymentDetails;
    vi.spyOn(component.paymentForm, 'patchValue');

    component.ngOnInit();

    expect(component.paymentForm.patchValue).toHaveBeenCalledWith(
      mockPaymentDetails
    );
  });

  it('it should NOT patch the form if the payment details is NOT provided', () => {
    vi.spyOn(component.paymentForm, 'patchValue');

    component.ngOnInit();

    expect(component.paymentForm.patchValue).not.toHaveBeenCalled();
  });

  it('should call ngOnInit to get supported card types if they exist', async () => {
    mockCheckoutPaymentService.getPaymentCardTypes = vi
      .fn()
      .mockReturnValue(of(mockCardTypes));

    component.ngOnInit();
    const cardTypes = await firstValueFrom(component.cardTypes$);
    expect(cardTypes).toBe(mockCardTypes);
  });

  it('should call toggleDefaultPaymentMethod() with defaultPayment flag set to false', () => {
    component.paymentForm.value.defaultPayment = false;
    component.toggleDefaultPaymentMethod();
    expect(component.paymentForm.value.defaultPayment).toBeTruthy();
  });

  it('should call toggleDefaultPaymentMethod() with defaultPayment flag set to false', () => {
    component.paymentForm.value.defaultPayment = true;
    component.toggleDefaultPaymentMethod();
    expect(component.paymentForm.value.defaultPayment).toBeFalsy();
  });

  // CXEC-74523-TP-7
  it('checks the shared Fiscal ID form before emitting valid new payment details', () => {
    component.paymentForm.setValue(mockPayment);
    component.validateAdditionalFields = vi.fn().mockReturnValue(false);
    const emitted = vi.spyOn(component.setPaymentDetails, 'emit');
    component.next();
    expect(component.validateAdditionalFields).toHaveBeenCalledTimes(1);
    expect(emitted).not.toHaveBeenCalled();
  });

  it('should call next()', () => {
    component.paymentForm.setValue(mockPayment);
    component.next();
    expect(component.setPaymentDetails.emit).toHaveBeenCalledWith({
      paymentDetails: component.paymentForm.value,
      billingAddress: null,
    });
  });

  it('should call close()', () => {
    component.close();
    expect(component.closeForm.emit).toHaveBeenCalled();
  });

  describe('a11yImproveCheckoutFocus', () => {
    let featureTogglesController: MockFeatureTogglesController;

    // The component enables autofocus from a deferred `setTimeout(0)`. `of(...)`
    // emits synchronously, so the timer is scheduled during `ngOnInit`; awaiting
    // a real macrotask (a later `setTimeout(0)`) lets it run before we assert,
    // without needing `fakeAsync`/`tick` (unsupported by the vitest zone setup).
    const flushMacrotask = (): Promise<void> =>
      new Promise((resolve) => setTimeout(resolve));

    const getFocusForm = (): DebugElement =>
      fixture.debugElement.query(By.directive(FocusDirective));

    const getFocusFirstInvalidFieldDirective =
      (): FocusFirstInvalidFieldDirective =>
        fixture.debugElement
          .query(By.directive(FocusFirstInvalidFieldDirective))
          .injector.get(FocusFirstInvalidFieldDirective);

    beforeEach(() => {
      featureTogglesController = TestBed.inject(MockFeatureTogglesController);
    });

    it('should apply cxFocus to the form when a11yImproveCheckoutFocus is true', () => {
      featureTogglesController.set('a11yImproveCheckoutFocus', true);
      fixture.detectChanges();

      expect(getFocusForm()).toBeTruthy();
    });

    it('should not apply cxFocus to the form when a11yImproveCheckoutFocus is false', () => {
      featureTogglesController.set('a11yImproveCheckoutFocus', false);
      fixture.detectChanges();

      expect(getFocusForm()).toBeNull();
    });

    it('should render the action buttons outside the cxFocus host', () => {
      featureTogglesController.set('a11yImproveCheckoutFocus', true);
      mockCheckoutPaymentService.getPaymentCardTypes = vi
        .fn()
        .mockReturnValue(of(mockCardTypes));
      component.paymentMethodsCount = 0;
      fixture.detectChanges();

      const focusHost: HTMLElement = getFocusForm().nativeElement;
      const submitBtn = fixture.debugElement.query(
        By.css('.btn-primary')
      )?.nativeElement;
      const backBtn = fixture.debugElement.query(
        By.css('.btn-secondary')
      )?.nativeElement;

      expect(submitBtn).toBeTruthy();
      expect(backBtn).toBeTruthy();
      // In Safari a `<button>` doesn't take focus on click; keeping the buttons
      // out of the autofocus host prevents focus from jumping to the first field.
      expect(focusHost.contains(submitBtn)).toBe(false);
      expect(focusHost.contains(backBtn)).toBe(false);
    });

    it('should focus the first invalid field on invalid submit when toggle is on', () => {
      featureTogglesController.set('a11yImproveCheckoutFocus', true);
      fixture.detectChanges();
      const directive = getFocusFirstInvalidFieldDirective();
      vi.spyOn(directive, 'focusFirstInvalidField');

      component.next(); // form is invalid by default

      expect(directive.focusFirstInvalidField).toHaveBeenCalled();
    });

    it('should not focus the first invalid field on invalid submit when toggle is off', () => {
      featureTogglesController.set('a11yImproveCheckoutFocus', false);
      fixture.detectChanges();
      const directive = getFocusFirstInvalidFieldDirective();
      vi.spyOn(directive, 'focusFirstInvalidField');

      component.next(); // form is invalid by default

      expect(directive.focusFirstInvalidField).not.toHaveBeenCalled();
    });

    it('should start with autofocus disabled', () => {
      expect(component.focusConfig).toEqual({ autofocus: false });
    });

    it('should enable autofocus once the card type data has loaded', async () => {
      featureTogglesController.set('a11yImproveCheckoutFocus', true);
      mockCheckoutPaymentService.getPaymentCardTypes = vi
        .fn()
        .mockReturnValue(of(mockCardTypes));

      component.ngOnInit();
      await flushMacrotask(); // flush the deferred macrotask

      expect(component.focusConfig.autofocus).toBe(true);
      // a `refreshFocus` token is set to re-trigger the directive's focus logic
      expect(component.focusConfig.refreshFocus).toBeTruthy();
    });

    it('should not steal focus when the user has already focused a form field', async () => {
      featureTogglesController.set('a11yImproveCheckoutFocus', true);
      mockCheckoutPaymentService.getPaymentCardTypes = vi
        .fn()
        .mockReturnValue(of(mockCardTypes));

      // Simulate the user having engaged with the form before the (deferred)
      // card type data arrives — the focus refresh must not yank focus back.
      const host: HTMLElement = fixture.nativeElement;
      const input = document.createElement('input');
      host.appendChild(input);
      document.body.appendChild(host);
      input.focus();
      expect(document.activeElement).toBe(input);

      component.ngOnInit();
      await flushMacrotask();

      expect(component.focusConfig).toEqual({ autofocus: false });

      document.body.removeChild(host);
    });

    it('should not enable autofocus while the card type list is empty', async () => {
      featureTogglesController.set('a11yImproveCheckoutFocus', true);
      mockCheckoutPaymentService.getPaymentCardTypes = vi
        .fn()
        .mockReturnValue(of([]));

      component.ngOnInit();
      await flushMacrotask();

      expect(component.focusConfig).toEqual({ autofocus: false });
    });

    it('should not enable autofocus when the toggle is off', async () => {
      featureTogglesController.set('a11yImproveCheckoutFocus', false);
      mockCheckoutPaymentService.getPaymentCardTypes = vi
        .fn()
        .mockReturnValue(of(mockCardTypes));

      component.ngOnInit();
      await flushMacrotask();

      expect(component.focusConfig).toEqual({ autofocus: false });
    });
  });

  describe('UI continue button', () => {
    const getContinueBtn = () =>
      fixture.debugElement.query(By.css('.btn-primary'));

    it('should call "next" function when being clicked and when form is valid - with billing address', () => {
      mockCheckoutPaymentService.getPaymentCardTypes = vi
        .fn()
        .mockReturnValue(of(mockCardTypes));
      mockCheckoutDeliveryService.getDeliveryAddressState = vi
        .fn()
        .mockReturnValue(
          of({ loading: false, error: false, data: mockAddress })
        );
      mockUserPaymentService.getAllBillingCountries = vi
        .fn()
        .mockReturnValue(of(mockBillingCountries));
      vi.spyOn(component, 'next');

      fixture.detectChanges();
      getContinueBtn().nativeElement.click();
      expect(component.next).toHaveBeenCalledTimes(1);

      fixture.detectChanges();
      getContinueBtn().nativeElement.click();
      expect(component.next).toHaveBeenCalledTimes(2);
    });

    it('should call "next" function when being clicked and when form is valid - without billing address', () => {
      mockCheckoutPaymentService.getPaymentCardTypes = vi
        .fn()
        .mockReturnValue(of(mockCardTypes));
      mockCheckoutDeliveryService.getDeliveryAddressState = vi
        .fn()
        .mockReturnValue(
          of({ loading: false, error: false, data: mockAddress })
        );
      mockUserPaymentService.getAllBillingCountries = vi
        .fn()
        .mockReturnValue(of(mockBillingCountries));
      vi.spyOn(component, 'next');

      fixture.detectChanges();
      getContinueBtn().nativeElement.click();
      expect(component.next).toHaveBeenCalledTimes(1);

      // set values for payment form
      controls.payment['accountHolderName'].setValue('test accountHolderName');
      controls.payment['cardNumber'].setValue('test cardNumber');
      controls.payment.cardType.get('code')?.setValue('test card type code');
      controls.payment['expiryMonth'].setValue('test expiryMonth');
      controls.payment['expiryYear'].setValue('test expiryYear');
      controls.payment['cvn'].setValue('test cvn');

      fixture.detectChanges();
      getContinueBtn().nativeElement.click();
      expect(component.next).toHaveBeenCalledTimes(2);
    });

    it('should hide setAsDefault checkbox when setAsDefaultField is false', () => {
      component.setAsDefaultField = false;
      fixture.detectChanges();
      expect(
        fixture.debugElement.queryAll(By.css('.form-check-input')).length
      ).toEqual(0);
    });

    it('should show setAsDefault checkbox when setAsDefaultField is true', () => {
      component.setAsDefaultField = true;
      fixture.detectChanges();
      expect(
        fixture.debugElement.queryAll(By.css('.form-check-input')).length
      ).toEqual(1);
    });

    it('should show assitive message when form is submitted with errors', () => {
      component.paymentForm.setErrors({ required: true });
      component.next();
      expect(mockGlobalMessageService.add).toHaveBeenCalled();
    });
  });

  describe('UI close/back button', () => {
    const getBackBtn = () =>
      fixture.debugElement.query(By.css('.btn-secondary'));

    it('should call "back" function after being clicked', () => {
      component.paymentMethodsCount = 0;
      fixture.detectChanges();
      vi.spyOn(component, 'back');
      getBackBtn().nativeElement.click();
      fixture.detectChanges();
      expect(component.back).toHaveBeenCalled();
    });

    it('should call back()', () => {
      vi.spyOn(component.goBack, 'emit');
      component.back();

      expect(component.goBack.emit).toHaveBeenCalledWith();
    });

    it('should call "close" function after being clicked', () => {
      component.paymentMethodsCount = 1;
      fixture.detectChanges();
      vi.spyOn(component, 'close');
      getBackBtn().nativeElement.click();
      fixture.detectChanges();
      expect(component.close).toHaveBeenCalled();
    });
  });

  describe('a11yCvvInfoIconKeyboardAccessible', () => {
    let featureTogglesController: MockFeatureTogglesController;

    const getCvvIcon = (): HTMLElement | null =>
      fixture.debugElement.query(
        By.css('cx-icon[placement="right"].cx-payment-form-tooltip')
      )?.nativeElement || null;

    const getCvvButton = (): HTMLElement | null =>
      fixture.debugElement.query(
        By.css('button.cx-payment-form-tooltip.cx-cvv-info-btn')
      )?.nativeElement || null;

    beforeEach(() => {
      featureTogglesController = TestBed.inject(MockFeatureTogglesController);
      mockCheckoutPaymentService.getPaymentCardTypes = vi
        .fn()
        .mockReturnValue(of(mockCardTypes));
    });

    it('should render the CVV info icon when a11yCvvInfoIconKeyboardAccessible is disabled (default)', () => {
      featureTogglesController.set('a11yCvvInfoIconKeyboardAccessible', false);
      fixture.detectChanges();

      expect(getCvvIcon()).toBeTruthy();
      expect(getCvvButton()).toBeNull();
    });

    it('should render the CVV info button when a11yCvvInfoIconKeyboardAccessible is enabled', () => {
      featureTogglesController.set('a11yCvvInfoIconKeyboardAccessible', true);
      fixture.detectChanges();

      expect(getCvvButton()).toBeTruthy();
      expect(getCvvIcon()).toBeNull();
    });

    it('should have proper accessibility attributes on the CVV button when toggle is enabled', () => {
      featureTogglesController.set('a11yCvvInfoIconKeyboardAccessible', true);
      fixture.detectChanges();

      const button = getCvvButton();
      expect(button?.getAttribute('type')).toBe('button');
      expect(button?.getAttribute('aria-label')).toBeTruthy();
    });

    it('should associate the CVV button with its tooltip hint when toggle is enabled', () => {
      featureTogglesController.set('a11yCvvInfoIconKeyboardAccessible', true);
      fixture.detectChanges();

      const buttonEl = fixture.debugElement.query(
        By.css('button.cx-payment-form-tooltip.cx-cvv-info-btn')
      );
      expect(buttonEl).toBeTruthy();
      expect(buttonEl?.nativeElement.getAttribute('aria-describedby')).toBe(
        'cvvInfoHint'
      );

      const tooltipEl = fixture.debugElement.query(
        By.css('#cvvInfoHint.cx-cvv-tooltip')
      );
      expect(tooltipEl).toBeTruthy();
      expect(tooltipEl?.nativeElement.getAttribute('role')).toBe('tooltip');
    });

    it('should be keyboard accessible when a11yCvvInfoIconKeyboardAccessible is enabled', () => {
      featureTogglesController.set('a11yCvvInfoIconKeyboardAccessible', true);
      fixture.detectChanges();

      const button = getCvvButton();
      expect(button?.getAttribute('type')).toBe('button');
      // Verify it's a button element, not just an icon
      expect(button?.tagName).toBe('BUTTON');
    });

    it('should have aria-required and aria-labelledby on input when toggle is enabled', () => {
      featureTogglesController.set('a11yCvvInfoIconKeyboardAccessible', true);
      fixture.detectChanges();

      const input = fixture.debugElement.query(
        By.css('input#cVVNumber')
      )?.nativeElement;

      expect(input?.getAttribute('aria-required')).toBe('true');
      expect(input?.getAttribute('aria-labelledby')).toBe('cvvLabelText');
    });

    it('should not set aria-labelledby on input when toggle is disabled', () => {
      featureTogglesController.set('a11yCvvInfoIconKeyboardAccessible', false);
      fixture.detectChanges();

      const input = fixture.debugElement.query(
        By.css('input#cVVNumber')
      )?.nativeElement;

      expect(input?.getAttribute('aria-labelledby')).toBeNull();
    });

    it('should set aria-invalid to true (not false) when input is touched and invalid', () => {
      featureTogglesController.set('a11yCvvInfoIconKeyboardAccessible', true);
      fixture.detectChanges();

      const cvnControl = component.paymentForm.get('cvn');
      cvnControl?.markAsTouched();
      cvnControl?.setErrors({ required: true });
      fixture.detectChanges();

      const input = fixture.debugElement.query(
        By.css('input#cVVNumber')
      )?.nativeElement;
      expect(input?.getAttribute('aria-invalid')).toBe('true');
    });

    it('should not render aria-invalid when input is untouched when toggle is enabled', () => {
      featureTogglesController.set('a11yCvvInfoIconKeyboardAccessible', true);
      fixture.detectChanges();

      const input = fixture.debugElement.query(
        By.css('input#cVVNumber')
      )?.nativeElement;
      expect(input?.getAttribute('aria-invalid')).toBeNull();
    });

    it('should add dismissed class to wrapper on Escape to keep tooltip hidden while focus stays on button', () => {
      featureTogglesController.set('a11yCvvInfoIconKeyboardAccessible', true);
      fixture.detectChanges();

      const button = fixture.debugElement.query(
        By.css('button.cx-cvv-info-btn')
      );
      const event = new KeyboardEvent('keydown', { key: 'Escape' });
      button.triggerEventHandler('keydown.escape', event);

      expect(component.cvvTooltipDismissed).toBe(true);
    });

    it('should remove dismissed class on blur so tooltip re-enables on next focus', () => {
      featureTogglesController.set('a11yCvvInfoIconKeyboardAccessible', true);
      fixture.detectChanges();

      component.cvvTooltipDismissed = true;

      const button = fixture.debugElement.query(
        By.css('button.cx-cvv-info-btn')
      );
      button.triggerEventHandler('blur', {});

      expect(component.cvvTooltipDismissed).toBe(false);
    });

    it('should not stop propagation on second Escape when tooltip is already dismissed', () => {
      featureTogglesController.set('a11yCvvInfoIconKeyboardAccessible', true);
      fixture.detectChanges();

      const button = fixture.debugElement.query(
        By.css('button.cx-cvv-info-btn')
      );

      const firstEvent = new KeyboardEvent('keydown', { key: 'Escape' });
      vi.spyOn(firstEvent, 'stopPropagation');
      button.triggerEventHandler('keydown.escape', firstEvent);
      expect(component.cvvTooltipDismissed).toBe(true);

      const secondEvent = new KeyboardEvent('keydown', { key: 'Escape' });
      vi.spyOn(secondEvent, 'stopPropagation');
      button.triggerEventHandler('keydown.escape', secondEvent);
      expect(secondEvent.stopPropagation).not.toHaveBeenCalled();
    });
  });
});
