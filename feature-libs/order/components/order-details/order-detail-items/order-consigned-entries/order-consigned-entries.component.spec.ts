import { Component, DebugElement, input } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { PromotionLocation } from '@spartacus/cart/base/root';
import {
  CxDatePipe,
  FeaturesConfig,
  I18nTestingModule,
  MockDatePipe,
  MockTranslatePipe,
  TranslatePipe,
} from '@spartacus/core';
import { Consignment, Order } from '@spartacus/order/root';
import { CardModule, OutletModule } from '@spartacus/storefront';
import { ConsignmentTrackingComponent } from '../consignment-tracking/consignment-tracking.component';
import { OrderConsignedEntriesComponent } from './order-consigned-entries.component';

const mockProduct = { product: { code: 'test' } };

const mockOrder: Order = {
  code: '1',
  statusDisplay: 'Shipped',
  deliveryAddress: {
    firstName: 'John',
    lastName: 'Smith',
    line1: 'Buckingham Street 5',
    line2: '1A',
    phone: '(+11) 111 111 111',
    postalCode: 'MA8902',
    town: 'London',
    country: {
      isocode: 'UK',
    },
  },
  deliveryMode: {
    name: 'Standard order-detail-shipping',
    description: '3-5 days',
  },
  paymentInfo: {
    accountHolderName: 'John Smith',
    cardNumber: '************6206',
    expiryMonth: '12',
    expiryYear: '2026',
    cardType: {
      name: 'Visa',
    },
    billingAddress: {
      firstName: 'John',
      lastName: 'Smith',
      line1: 'Buckingham Street 5',
      line2: '1A',
      phone: '(+11) 111 111 111',
      postalCode: 'MA8902',
      town: 'London',
      country: {
        isocode: 'UK',
      },
    },
  },
  created: new Date('2019-02-11T13:02:58+0000'),
  consignments: [
    {
      code: 'a00000341',
      status: 'SHIPPED',
      statusDate: new Date('2019-02-11T13:05:12+0000'),
      entries: [
        {
          orderEntry: mockProduct,
          quantity: 1,
          shippedQuantity: 1,
        },
      ],
    },
  ],
};

@Component({
  selector: 'cx-consignment-tracking',
  template: '',
  imports: [CardModule, I18nTestingModule, OutletModule],
})
class MockConsignmentTrackingComponent {
  readonly consignment = input<Consignment>();
  readonly orderCode = input<string>();
}

describe('OrderConsignedEntriesComponent', () => {
  let component: OrderConsignedEntriesComponent;
  let fixture: ComponentFixture<OrderConsignedEntriesComponent>;
  let el: DebugElement;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [CardModule, OutletModule, OrderConsignedEntriesComponent],
      providers: [
        {
          provide: FeaturesConfig,
          useValue: {
            features: { consignmentTracking: true },
          },
        },
      ],
    })
      .overrideComponent(OrderConsignedEntriesComponent, {
        remove: {
          imports: [TranslatePipe, CxDatePipe, ConsignmentTrackingComponent],
        },
        add: {
          imports: [
            MockTranslatePipe,
            MockDatePipe,
            MockConsignmentTrackingComponent,
          ],
        },
      })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OrderConsignedEntriesComponent);
    el = fixture.debugElement;

    component = fixture.componentInstance;
    component.order = mockOrder;
    fixture.componentRef.setInput('consignments', mockOrder.consignments);
    component.promotionLocation = PromotionLocation.Order;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should order consignment entries be rendered', () => {
    fixture.detectChanges();
    expect(el.query(By.css('.cx-list'))).toBeTruthy();
  });
});
