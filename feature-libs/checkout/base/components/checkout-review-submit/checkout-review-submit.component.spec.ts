import { Component, Input, Pipe, PipeTransform } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import {
  ActiveCartFacade,
  Cart,
  DeliveryMode,
  OrderEntry,
} from '@spartacus/cart/base/root';
import {
  CheckoutDeliveryAddressFacade,
  CheckoutDeliveryModesFacade,
  CheckoutPaymentFacade,
  CheckoutStep,
  CheckoutStepType,
} from '@spartacus/checkout/base/root';
import {
  Address,
  Country,
  MockTranslatePipe,
  MockTranslationService,
  PaymentDetails,
  TranslatePipe,
  TranslationService,
  UrlPipe,
} from '@spartacus/core';
import {
  Card,
  CardComponent,
  IconComponent,
  OutletModule,
  PromotionsModule,
} from '@spartacus/storefront';
import { MockIconComponent } from '@spartacus/storefront/testing/icon-testing-module';
import { provideMockFeatureToggles } from 'core-libs/core/src/features-config/feature-toggles/testing';
import { firstValueFrom, of } from 'rxjs';
import { CheckoutStepService } from '../services/checkout-step.service';
import { CheckoutReviewSubmitComponent } from './checkout-review-submit.component';

const mockCart: Cart = {
  guid: 'test',
  code: 'test',
  deliveryItemsQuantity: 123,
  totalPrice: { formattedValue: '$999.98' },
};
const mockCountry: Country = {
  isocode: 'JP',
  name: 'Japan',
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
  country: mockCountry,
};

const mockDeliveryMode: DeliveryMode = {
  name: 'standard-gross',
  description: 'Delivery mode test description',
};

const mockPaymentDetails: PaymentDetails = {
  accountHolderName: 'Name',
  cardNumber: '123456789',
  cardType: { code: 'Visa', name: 'Visa' },
  expiryMonth: '01',
  expiryYear: '2022',
  cvn: '123',
};

const mockEntries: OrderEntry[] = [{ entryNumber: 123 }, { entryNumber: 456 }];

@Component({
  selector: 'cx-card',
  template: '',
})
class MockCardComponent {
  @Input()
  content: Card;
}

class MockCheckoutDeliveryAddressService
  implements Partial<CheckoutDeliveryAddressFacade>
{
  getDeliveryAddressState = vi
    .fn()
    .mockReturnValue(of({ loading: false, error: false, data: mockAddress }));
}

class MockCheckoutDeliveryModesService
  implements Partial<CheckoutDeliveryModesFacade>
{
  getSupportedDeliveryModesState = vi
    .fn()
    .mockReturnValue(of({ loading: false, error: false, data: [] }));
  getSelectedDeliveryModeState = vi.fn().mockReturnValue(
    of({
      loading: false,
      error: false,
      data: mockDeliveryMode,
    })
  );
}

class MockCheckoutPaymentService implements Partial<CheckoutPaymentFacade> {
  getPaymentDetailsState = vi
    .fn()
    .mockReturnValue(
      of({ loading: false, error: false, data: mockPaymentDetails })
    );
}

class MockActiveCartService implements Partial<ActiveCartFacade> {
  getActive = vi.fn().mockReturnValue(of(mockCart));
  getEntries = vi.fn().mockReturnValue(of(mockEntries));
}

const mockCheckoutStep: CheckoutStep = {
  id: 'step',
  name: 'name',
  routeName: '/route',
  type: [CheckoutStepType.DELIVERY_ADDRESS],
};

class MockCheckoutStepService {
  steps$ = of([
    {
      id: 'step1',
      name: 'step1',
      routeName: 'route1',
      type: [CheckoutStepType.PAYMENT_DETAILS],
    },
    {
      id: 'step2',
      name: 'step2',
      routeName: 'route2',
      type: [CheckoutStepType.REVIEW_ORDER],
    },
  ]);
  getCheckoutStep = vi.fn().mockReturnValue(mockCheckoutStep);
}

@Pipe({ name: 'cxUrl' })
class MockUrlPipe implements PipeTransform {
  transform(): any {}
}

describe('CheckoutReviewSubmitComponent', () => {
  let component: CheckoutReviewSubmitComponent;
  let fixture: ComponentFixture<CheckoutReviewSubmitComponent>;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [
        RouterModule.forRoot([]),
        PromotionsModule,
        OutletModule,
        CheckoutReviewSubmitComponent,
      ],
      providers: [
        {
          provide: CheckoutDeliveryAddressFacade,
          useClass: MockCheckoutDeliveryAddressService,
        },
        {
          provide: CheckoutDeliveryModesFacade,
          useClass: MockCheckoutDeliveryModesService,
        },
        {
          provide: CheckoutPaymentFacade,
          useClass: MockCheckoutPaymentService,
        },
        { provide: ActiveCartFacade, useClass: MockActiveCartService },
        {
          provide: CheckoutStepService,
          useClass: MockCheckoutStepService,
        },
        { provide: TranslationService, useClass: MockTranslationService },
      ],
    })
      .overrideComponent(CheckoutReviewSubmitComponent, {
        remove: {
          imports: [TranslatePipe, UrlPipe, CardComponent, IconComponent],
        },
        add: {
          imports: [
            MockTranslatePipe,
            MockUrlPipe,
            MockCardComponent,
            MockIconComponent,
          ],
        },
      })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CheckoutReviewSubmitComponent);
    component = fixture.componentInstance;
  });

  // CXEC-74523-TP-10
  // CXEC-74523-TP-26
  it.each([true, false])(
    'places Fiscal ID below Bill To when present and below Ship To otherwise (Bill To: %s)',
    (hasBilling) => {
      vi.spyOn(component, 'cart$', 'get').mockReturnValue(
        of({
          ...mockCart,
          sapCustomerFiscalId: {
            sapFiscalIdEntries: [{ sapValue: '987654321' }],
          },
        })
      );
      vi.spyOn(TestBed.inject(TranslationService), 'translate').mockReturnValue(
        of('test')
      );
      component.paymentDetails$ = of({
        ...mockPaymentDetails,
        billingAddress: hasBilling ? mockAddress : undefined,
      });
      component.steps$ = of([
        {
          id: 'payment',
          name: 'Payment',
          routeName: 'payment',
          type: [CheckoutStepType.PAYMENT_DETAILS],
        },
        {
          id: 'shipping',
          name: 'Shipping',
          routeName: 'shipping',
          type: [CheckoutStepType.DELIVERY_ADDRESS],
        },
        {
          id: 'delivery',
          name: 'Delivery',
          routeName: 'delivery',
          type: [CheckoutStepType.DELIVERY_MODE],
        },
        {
          id: 'review',
          name: 'Review',
          routeName: 'review',
          type: [CheckoutStepType.REVIEW_ORDER],
        },
      ]);
      fixture.detectChanges();
      const fiscal = fixture.nativeElement.querySelector(
        '.cx-review-card-fiscal-id'
      );
      expect(
        fixture.nativeElement.querySelectorAll('.cx-review-card-fiscal-id')
      ).toHaveLength(1);
      expect(
        fiscal.parentElement.classList.contains(
          hasBilling ? 'cx-review-payment-col' : 'cx-review-shipping-col'
        )
      ).toBe(true);
      expect(
        fiscal.previousElementSibling.classList.contains(
          hasBilling ? 'cx-review-card-payment' : 'cx-review-card-address'
        )
      ).toBe(true);
      expect(
        fiscal.querySelector('.cx-review-summary-edit-step a')
      ).toBeTruthy();
      const card = fixture.debugElement.query(
        By.css('.cx-review-card-fiscal-id cx-card')
      ).componentInstance.content;
      expect(card.text).toEqual(['*****4321']);
      expect(card.paragraphs).toBeUndefined();
    }
  );

  it('should be created', () => {
    expect(component).toBeTruthy();
  });

  it('should be able to get cart', () => {
    let cart: Cart | undefined;
    component.cart$.subscribe((data: Cart) => {
      cart = data;
    });

    expect(cart).toEqual(mockCart);
  });

  it('should be able to get entries', () => {
    let entries: OrderEntry[] | undefined;
    component.entries$.subscribe((data: OrderEntry[]) => {
      entries = data;
    });

    expect(entries).toEqual(mockEntries);
  });

  it('should be able to get steps', () => {
    let steps: CheckoutStep[] | undefined;
    component.steps$.subscribe((data) => (steps = data));

    expect(steps?.[0]).toEqual({
      id: 'step1',
      name: 'step1',
      routeName: 'route1',
      type: [CheckoutStepType.PAYMENT_DETAILS],
    });
    expect(steps?.[1]).toEqual({
      id: 'step2',
      name: 'step2',
      routeName: 'route2',
      type: [CheckoutStepType.REVIEW_ORDER],
    });
  });

  it('should be able to get deliveryAddress', () => {
    let deliveryAddress: Address | undefined;
    component.deliveryAddress$.subscribe((data) => {
      deliveryAddress = data;
    });

    expect(deliveryAddress).toEqual(mockAddress);
  });

  it('should be able to get paymentDetails', () => {
    let paymentDetails: PaymentDetails | undefined;
    component.paymentDetails$.subscribe((data) => {
      paymentDetails = data;
    });

    expect(paymentDetails).toEqual(mockPaymentDetails);
  });

  it('should be able to get deliveryMode if a mode is selected', () => {
    let deliveryMode: DeliveryMode | undefined;
    component.deliveryMode$.subscribe((data) => {
      deliveryMode = data;
    });

    expect(deliveryMode).toEqual(mockDeliveryMode);
  });

  it('should call getDeliveryAddressCard(deliveryAddress, countryName) to get address card data', () => {
    component
      .getDeliveryAddressCard(mockAddress, 'Canada')
      .subscribe((card) => {
        expect(card.title).toEqual('addressCard.shipTo');
        expect(card.textBold).toEqual('John Doe');
        expect(card.text).toEqual([
          'Toyosaki 2 create on cart',
          'line2',
          'town, JP-27, Canada',
          'zip',
          undefined,
        ]);
      });
  });

  it('should call getDeliveryModeCard(deliveryMode) to get delivery mode card data', () => {
    const selectedMode: DeliveryMode = {
      code: 'standard-gross',
      name: 'Standard gross',
      description: 'Standard Delivery description',
      deliveryCost: {
        formattedValue: '$9.99',
      },
    };
    component.getDeliveryModeCard(selectedMode).subscribe((card) => {
      expect(card.title).toEqual('checkoutMode.deliveryMethod');
      expect(card.textBold).toEqual('Standard gross');
      expect(card.text).toEqual(['Standard Delivery description', '$9.99']);
    });
  });

  it('should call getPaymentMethodCard(paymentDetails) to get payment card data', () => {
    component.getPaymentMethodCard(mockPaymentDetails).subscribe((card) => {
      expect(card.title).toEqual('paymentForm.payment');
      expect(card.textBold).toEqual(mockPaymentDetails.accountHolderName);
      expect(card.text).toEqual([
        mockPaymentDetails.cardNumber,
        `paymentCard.expires month:${mockPaymentDetails.expiryMonth} year:${mockPaymentDetails.expiryYear}`,
      ]);
    });
  });

  it('should get checkout step url', () => {
    expect(
      component.getCheckoutStepUrl(CheckoutStepType.DELIVERY_ADDRESS)
    ).toEqual(mockCheckoutStep.routeName);
  });

  describe('UI cart total section', () => {
    const getCartTotalText = () =>
      fixture.debugElement.query(By.css('.cx-review-cart-total')).nativeElement
        .textContent;

    it('should contain total number of items', () => {
      fixture.detectChanges();
      expect(getCartTotalText()).toContain(123);
    });

    it('should contain total price', () => {
      fixture.detectChanges();
      expect(getCartTotalText()).toContain('$999.98');
    });
  });
});

describe('CheckoutReviewSubmitComponent - addTitleToAddressCard feature toggle', () => {
  let component: CheckoutReviewSubmitComponent;
  let fixture: ComponentFixture<CheckoutReviewSubmitComponent>;

  const mockDeliveryAddressWithTitle: Address = {
    ...mockAddress,
    title: 'Mr.',
  };
  const mockDeliveryAddressWithoutTitle: Address = {
    ...mockAddress,
    title: undefined,
  };

  const mockPaymentDetailsBase: PaymentDetails = {
    ...mockPaymentDetails,
    billingAddress: {
      firstName: 'John',
      lastName: 'Smith',
      line1: '2343 test address',
      town: 'Montreal',
      region: { isocode: 'QC' },
      country: { isocode: 'CAN' },
      postalCode: 'H2N 1E3',
    },
  };
  const mockPaymentDetailsWithTitle: PaymentDetails = {
    ...mockPaymentDetailsBase,
    billingAddress: {
      ...mockPaymentDetailsBase.billingAddress,
      title: 'Mr.',
    },
  };
  const mockPaymentDetailsWithoutTitle: PaymentDetails = {
    ...mockPaymentDetailsBase,
    billingAddress: {
      ...mockPaymentDetailsBase.billingAddress,
      title: undefined,
    },
  };

  async function configure(addTitleToAddressCard: boolean) {
    await TestBed.configureTestingModule({
      imports: [
        RouterModule.forRoot([]),
        PromotionsModule,
        OutletModule,
        CheckoutReviewSubmitComponent,
      ],
      providers: [
        {
          provide: CheckoutDeliveryAddressFacade,
          useClass: MockCheckoutDeliveryAddressService,
        },
        {
          provide: CheckoutDeliveryModesFacade,
          useClass: MockCheckoutDeliveryModesService,
        },
        {
          provide: CheckoutPaymentFacade,
          useClass: MockCheckoutPaymentService,
        },
        { provide: ActiveCartFacade, useClass: MockActiveCartService },
        {
          provide: CheckoutStepService,
          useClass: MockCheckoutStepService,
        },
        { provide: TranslationService, useClass: MockTranslationService },
        provideMockFeatureToggles({ addTitleToAddressCard }),
      ],
    })
      .overrideComponent(CheckoutReviewSubmitComponent, {
        remove: {
          imports: [TranslatePipe, UrlPipe, CardComponent, IconComponent],
        },
        add: {
          imports: [
            MockTranslatePipe,
            MockUrlPipe,
            MockCardComponent,
            MockIconComponent,
          ],
        },
      })
      .compileComponents();

    fixture = TestBed.createComponent(CheckoutReviewSubmitComponent);
    component = fixture.componentInstance;
  }

  describe('getDeliveryAddressCard', () => {
    it('should NOT prepend the title to the name when the toggle is OFF', async () => {
      await configure(false);
      const card = await firstValueFrom(
        component.getDeliveryAddressCard(mockDeliveryAddressWithTitle, 'Canada')
      );

      expect(card?.textBold).toEqual('John Doe');
    });

    it('should prepend the title to the name when the toggle is ON and a title is present', async () => {
      await configure(true);
      const card = await firstValueFrom(
        component.getDeliveryAddressCard(mockDeliveryAddressWithTitle, 'Canada')
      );

      expect(card?.textBold).toEqual('Mr. John Doe');
    });

    it('should NOT prepend the title to the name when the toggle is ON but no title is present', async () => {
      await configure(true);
      const card = await firstValueFrom(
        component.getDeliveryAddressCard(
          mockDeliveryAddressWithoutTitle,
          'Canada'
        )
      );

      expect(card?.textBold).toEqual('John Doe');
    });
  });
});
