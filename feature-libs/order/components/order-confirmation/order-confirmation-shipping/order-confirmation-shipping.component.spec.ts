import { Component, Directive, input } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AbstractOrderContextDirective } from '@spartacus/cart/base/components';
import { DeliveryMode } from '@spartacus/cart/base/root';
import {
  Address,
  Country,
  CxDatePipe,
  FeatureToggles,
  I18nTestingModule,
  MockDatePipe,
  MockTranslatePipe,
  TranslatePipe,
} from '@spartacus/core';
import { OrderFacade } from '@spartacus/order/root';
import {
  Card,
  CardComponent,
  OutletContextData,
  OutletModule,
  PromotionsModule,
} from '@spartacus/storefront';
import { firstValueFrom, of } from 'rxjs';
import { OrderConfirmationShippingComponent } from './order-confirmation-shipping.component';

// Mock pipes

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

class MockOrderFacade implements Partial<OrderFacade> {
  getOrderDetails = vi.fn().mockReturnValue(
    of({
      entries: [
        {
          entryNumber: 1,
          quantity: 1,
        },
      ],
      deliveryAddress: { id: 'testAddress' },
      deliveryMode: { code: 'testCode' },
    })
  );
}

@Component({
  selector: 'cx-card',
  template: '',
  imports: [I18nTestingModule, PromotionsModule, OutletModule],
})
class MockCardComponent {
  readonly border = input<boolean>();
  readonly content = input<Card>();
  readonly fitToContainer = input<boolean>();
  readonly index = input<number>();
}

@Directive({
  selector: '[cxAbstractOrderContext]',
})
class MockAbstractOrderContextDirective {}

describe('OrderConfirmationShippingComponent', () => {
  let component: OrderConfirmationShippingComponent;
  let fixture: ComponentFixture<OrderConfirmationShippingComponent>;

  function configureTestingModule(): TestBed {
    return TestBed.configureTestingModule({
      providers: [{ provide: OrderFacade, useClass: MockOrderFacade }],
    }).overrideComponent(OrderConfirmationShippingComponent, {
      remove: {
        imports: [
          TranslatePipe,
          CxDatePipe,
          CardComponent,
          AbstractOrderContextDirective,
        ],
      },
      add: {
        imports: [
          MockTranslatePipe,
          MockDatePipe,
          MockCardComponent,
          MockAbstractOrderContextDirective,
        ],
      },
    });
  }

  function stubSeviceAndCreateComponent() {
    fixture = TestBed.createComponent(OrderConfirmationShippingComponent);
    component = fixture.componentInstance;
  }

  describe('Not use outlet', () => {
    beforeEach(() => {
      configureTestingModule();
      stubSeviceAndCreateComponent();
    });

    it('should create', () => {
      expect(component).toBeTruthy();
    });

    it('should get order entries, delivery address and delivery mode', () => {
      fixture.detectChanges();

      expect(component.entries?.length).toEqual(1);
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
  });

  describe('use Order with different deliveryPointOfService value', () => {
    class MockOrderFacade implements Partial<OrderFacade> {
      getOrderDetails = vi.fn().mockReturnValue(
        of({
          entries: [
            {
              entryNumber: 1,
              quantity: 1,
              deliveryPointOfService: null,
            },
          ],
          deliveryAddress: { id: 'testAddress' },
          deliveryMode: { code: 'testCode' },
        })
      );
    }
    function configureTestingModule(): TestBed {
      return TestBed.configureTestingModule({
        imports: [
          PromotionsModule,
          OutletModule,
          OrderConfirmationShippingComponent,
        ],
        providers: [{ provide: OrderFacade, useClass: MockOrderFacade }],
      }).overrideComponent(OrderConfirmationShippingComponent, {
        remove: {
          imports: [
            TranslatePipe,
            CxDatePipe,
            CardComponent,
            AbstractOrderContextDirective,
          ],
        },
        add: {
          imports: [
            MockTranslatePipe,
            MockDatePipe,
            MockCardComponent,
            MockAbstractOrderContextDirective,
          ],
        },
      });
    }
    beforeEach(() => {
      configureTestingModule();
      stubSeviceAndCreateComponent();
    });
    it('should get entries when deliveryPointOfService is null', () => {
      fixture.detectChanges();
      expect(component.entries?.length).toEqual(1);
    });
  });

  describe('Use outlet with outlet context data', () => {
    const context$ = of({
      showItemList: false,
      order: { code: 'test' },
    });

    beforeEach(() => {
      configureTestingModule()
        .overrideComponent(OrderConfirmationShippingComponent, {
          remove: {
            imports: [TranslatePipe, CxDatePipe, CardComponent],
          },
          add: {
            imports: [MockTranslatePipe, MockDatePipe, MockCardComponent],
          },
        })
        .overrideProvider(OutletContextData, {
          useValue: { context$ },
        });
      TestBed.compileComponents();
      stubSeviceAndCreateComponent();
    });

    it('should be able to get data from outlet context', () => {
      component.ngOnInit();

      expect(component.showItemList()).toEqual(false);

      component.order$.subscribe((value) =>
        expect(value).toEqual({ code: 'test' })
      );
    });
  });

  describe('addTitleToAddressCard feature toggle', () => {
    const mockFeatureToggles: Partial<FeatureToggles> = {
      addTitleToAddressCard: false,
    };
    const mockAddressWithTitle: Address = {
      ...mockAddress,
      title: 'Dr.',
    };

    beforeEach(() => {
      mockFeatureToggles.addTitleToAddressCard = false;
      configureTestingModule().overrideProvider(FeatureToggles, {
        useValue: mockFeatureToggles,
      });
      stubSeviceAndCreateComponent();
    });

    it('should not prefix the title when the toggle is OFF', async () => {
      mockFeatureToggles.addTitleToAddressCard = false;
      const card = await firstValueFrom(
        component.getDeliveryAddressCard(mockAddressWithTitle, 'Canada')
      );
      expect(card.textBold).toEqual('John Doe');
    });

    it('should prefix the title when the toggle is ON and the address has a title', async () => {
      mockFeatureToggles.addTitleToAddressCard = true;
      const card = await firstValueFrom(
        component.getDeliveryAddressCard(mockAddressWithTitle, 'Canada')
      );
      expect(card.textBold).toEqual('Dr. John Doe');
    });

    it('should not prefix the title when the toggle is ON but the address has no title', async () => {
      mockFeatureToggles.addTitleToAddressCard = true;
      const card = await firstValueFrom(
        component.getDeliveryAddressCard(mockAddress, 'Canada')
      );
      expect(card.textBold).toEqual('John Doe');
    });
  });
});
