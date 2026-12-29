import { ComponentFixture, TestBed } from '@angular/core/testing';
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
  FeatureToggles,
  I18nTestingModule,
  PaymentDetails,
  UrlPipe,
} from '@spartacus/core';
import {
  IconTestingModule,
  MockIconComponent,
} from '../../../../../../core-libs/storefront/cms-components/misc/icon/testing/icon-testing.module';
import { provideMockFeatureToggles } from 'core-libs/core/src/features-config/feature-toggles/testing';
import { BehaviorSubject, firstValueFrom, of } from 'rxjs';

import {
  ChangeDetectorRef,
  Component,
  Input,
  Pipe,
  PipeTransform,
} from '@angular/core';
import { RouterModule } from '@angular/router';
import {
  ActiveCartFacade,
  Cart,
  DeliveryMode,
  OrderEntry,
} from '@spartacus/cart/base/root';
import {
  Card,
  CardComponent,
  IconComponent,
  OutletModule,
} from '@spartacus/storefront';
import { CheckoutStepService } from '../../services/checkout-step.service';
import { CheckoutReviewShippingComponent } from './checkout-review-shipping.component';

const mockCheckoutStep: CheckoutStep = {
  id: 'step',
  name: 'name',
  routeName: '/route',
  type: [CheckoutStepType.DELIVERY_ADDRESS],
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

const mockEntries: OrderEntry[] = [
  { entryNumber: 123, quantity: 2, totalPrice: { formattedValue: '$8.20' } },
  { entryNumber: 456 },
];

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

class MockCheckoutStepService {
  steps$ = of([
    {
      id: 'step1',
      name: 'step1',
      routeName: 'route1',
      type: [CheckoutStepType.DELIVERY_ADDRESS],
    },
    {
      id: 'step2',
      name: 'step2',
      routeName: 'route2',
      type: [CheckoutStepType.DELIVERY_MODE],
    },
  ]);
  getCheckoutStepRoute = vi.fn().mockReturnValue(mockCheckoutStep.routeName);
}

class MockActiveCartService implements Partial<ActiveCartFacade> {
  activeCart$ = new BehaviorSubject<Cart>({});
  getActive = vi.fn().mockImplementation(() => this.activeCart$);
  getDeliveryEntries = vi.fn().mockReturnValue(of(mockEntries));
}

class MockCheckoutPaymentService implements Partial<CheckoutPaymentFacade> {
  paymentDetails$ = new BehaviorSubject({
    loading: false,
    error: false,
    data: undefined as PaymentDetails | undefined,
  });
  getPaymentDetailsState = vi
    .fn()
    .mockImplementation(() => this.paymentDetails$);
}

@Pipe({ name: 'cxUrl' })
class MockUrlPipe implements PipeTransform {
  transform(): any {}
}

@Component({
  selector: 'cx-card',
  template: '',
  imports: [I18nTestingModule, IconTestingModule, OutletModule],
})
class MockCardComponent {
  @Input()
  border: boolean;
  @Input()
  content: Card;
  @Input()
  fitToContainer: boolean;
  @Input()
  index: number;
}

describe('CheckoutReviewShippingComponent', () => {
  let component: CheckoutReviewShippingComponent;
  let fixture: ComponentFixture<CheckoutReviewShippingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        RouterModule.forRoot([]),
        IconTestingModule,
        OutletModule,
        CheckoutReviewShippingComponent,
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
          provide: CheckoutStepService,
          useClass: MockCheckoutStepService,
        },
        { provide: ActiveCartFacade, useClass: MockActiveCartService },
        {
          provide: CheckoutPaymentFacade,
          useClass: MockCheckoutPaymentService,
        },
        {
          provide: ChangeDetectorRef,
          useValue: { markForCheck: vi.fn() },
        },
      ],
    })
      .overrideComponent(CheckoutReviewShippingComponent, {
        remove: {
          imports: [CardComponent, UrlPipe, IconComponent],
        },
        add: {
          imports: [MockUrlPipe, MockCardComponent, MockIconComponent],
        },
      })
      .compileComponents();

    fixture = TestBed.createComponent(CheckoutReviewShippingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Fiscal ID placement', () => {
    const fiscalId = { sapFiscalIdEntries: [{ sapValue: '0A1234567' }] };
    let cart: MockActiveCartService;
    let payment: MockCheckoutPaymentService;

    beforeEach(() => {
      cart = TestBed.inject(
        ActiveCartFacade
      ) as unknown as MockActiveCartService;
      payment = TestBed.inject(
        CheckoutPaymentFacade
      ) as unknown as MockCheckoutPaymentService;
      cart.activeCart$.next({
        paymentInfo: { id: 'saved-card' },
        sapCustomerFiscalId: fiscalId,
      });
    });

    // CXEC-74523-TP-26
    it('keeps Fiscal ID under Billing Address when Cart payment info omits the address', async () => {
      payment.paymentDetails$.next({
        loading: false,
        error: false,
        data: { billingAddress: mockAddress },
      });
      expect(await firstValueFrom(component.fiscalId$)).toBeUndefined();
      fixture.detectChanges();
      expect(
        fixture.nativeElement.querySelector('.cx-review-card-fiscal-id')
      ).toBeNull();
    });

    // CXEC-74523-TP-26
    it('falls back to Shipping when the resolved payment details have no Billing Address', async () => {
      payment.paymentDetails$.next({
        loading: false,
        error: false,
        data: { id: 'saved-card' },
      });
      expect(await firstValueFrom(component.fiscalId$)).toEqual(fiscalId);
    });

    // CXEC-74523-TP-26
    it.each([
      ['loading', true, false],
      ['failed', false, true],
    ])(
      'does not render a Shipping fallback while payment details are %s',
      async (_name, loading, error) => {
        payment.paymentDetails$.next({
          loading: loading as boolean,
          error: error as boolean,
          data: undefined,
        });
        expect(await firstValueFrom(component.fiscalId$)).toBeUndefined();
      }
    );

    // CXEC-74523-TP-26
    it('does not show Account Fiscal ID in Shipping', async () => {
      cart.activeCart$.next({
        paymentType: { code: 'ACCOUNT' },
        sapCustomerFiscalId: fiscalId,
      });
      expect(await firstValueFrom(component.fiscalId$)).toBeUndefined();
    });
  });

  it('should be able to get delivery entries', () => {
    let entries: OrderEntry[] | undefined;
    component.entries$.subscribe((data: OrderEntry[]) => {
      entries = data;
    });

    expect(entries).toEqual(mockEntries);
  });

  it('should be able to get deliveryAddress', () => {
    let deliveryAddress: Address | undefined;
    component.deliveryAddress$.subscribe((data) => {
      deliveryAddress = data;
    });

    expect(deliveryAddress).toEqual(mockAddress);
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
      expect(card.title).toEqual('checkoutMode.deliveryOptions');
      expect(card.textBold).toEqual('Standard gross');
      expect(card.text).toEqual(['Standard Delivery description', '$9.99']);
    });
  });

  it('should get checkout step route', () => {
    expect(component.deliveryAddressStepRoute).toEqual(
      mockCheckoutStep.routeName
    );
  });
});

describe('CheckoutReviewShippingComponent - addTitleToAddressCard feature toggle', () => {
  let component: CheckoutReviewShippingComponent;
  let fixture: ComponentFixture<CheckoutReviewShippingComponent>;

  const mockAddressWithTitle: Address = {
    ...mockAddress,
    title: 'Mr.',
  };
  const mockAddressWithoutTitle: Address = {
    ...mockAddress,
    title: undefined,
  };

  async function configure(addTitleToAddressCard: boolean) {
    await TestBed.configureTestingModule({
      imports: [
        RouterModule.forRoot([]),
        IconTestingModule,
        OutletModule,
        CheckoutReviewShippingComponent,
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
          provide: CheckoutStepService,
          useClass: MockCheckoutStepService,
        },
        { provide: ActiveCartFacade, useClass: MockActiveCartService },
        {
          provide: CheckoutPaymentFacade,
          useClass: MockCheckoutPaymentService,
        },
        {
          provide: ChangeDetectorRef,
          useValue: { markForCheck: vi.fn() },
        },
        provideMockFeatureToggles({ addTitleToAddressCard }),
      ],
    })
      .overrideComponent(CheckoutReviewShippingComponent, {
        remove: {
          imports: [CardComponent, UrlPipe, IconComponent],
        },
        add: {
          imports: [MockUrlPipe, MockCardComponent, MockIconComponent],
        },
      })
      .compileComponents();

    fixture = TestBed.createComponent(CheckoutReviewShippingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }

  it('should NOT prepend the title to the name when the toggle is OFF', async () => {
    await configure(false);
    const card = await firstValueFrom(
      component.getDeliveryAddressCard(mockAddressWithTitle, 'Canada')
    );

    expect(card?.textBold).toEqual('John Doe');
  });

  it('should prepend the title to the name when the toggle is ON and a title is present', async () => {
    await configure(true);
    const card = await firstValueFrom(
      component.getDeliveryAddressCard(mockAddressWithTitle, 'Canada')
    );

    expect(card?.textBold).toEqual('Mr. John Doe');
  });

  it('should NOT prepend the title to the name when the toggle is ON but no title is present', async () => {
    await configure(true);
    const card = await firstValueFrom(
      component.getDeliveryAddressCard(mockAddressWithoutTitle, 'Canada')
    );

    expect(card?.textBold).toEqual('John Doe');
  });

  it('should reflect the toggle value read from the injected FeatureToggles', async () => {
    await configure(true);
    expect(TestBed.inject(FeatureToggles).addTitleToAddressCard).toBe(true);
  });
});
