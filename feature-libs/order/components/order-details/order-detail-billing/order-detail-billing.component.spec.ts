import { By } from '@angular/platform-browser';
import { CardComponent } from '@spartacus/storefront';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { I18nTestingModule, PaymentDetails } from '@spartacus/core';
import { Order } from '@spartacus/order/root';
import { of } from 'rxjs';
import { OrderDetailsService } from '../order-details.service';
import { OrderDetailBillingComponent } from './order-detail-billing.component';

const mockPaymentDetails: PaymentDetails = {
  accountHolderName: 'Name',
  cardNumber: '123456789',
  cardType: { code: 'Visa', name: 'Visa' },
  expiryMonth: '01',
  expiryYear: '2022',
  cvn: '123',
  billingAddress: {
    firstName: 'John',
    lastName: 'Smith',
    line1: '2343 test address',
    town: 'Montreal',
    region: {
      isocode: 'QC',
    },
    country: {
      isocode: 'CAN',
    },
    postalCode: 'H2N 1E3',
  },
};

const mockOrder: Order = {
  code: '1',
  statusDisplay: 'Shipped',
};

class MockOrderDetailsService {
  getOrderDetails() {
    return of(mockOrder);
  }
}

describe('OrderDetailBillingComponent', () => {
  let component: OrderDetailBillingComponent;
  let fixture: ComponentFixture<OrderDetailBillingComponent>;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [I18nTestingModule, OrderDetailBillingComponent],
      providers: [
        {
          provide: OrderDetailsService,
          useClass: MockOrderDetailsService,
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OrderDetailBillingComponent);
    component = fixture.componentInstance;
  });

  // CXEC-74523-TP-27
  it('shows Fiscal ID once with its own title while retaining payment and billing address', () => {
    component.order$ = of({
      ...mockOrder,
      paymentInfo: mockPaymentDetails,
      sapCustomerFiscalId: { sapFiscalIdEntries: [{ sapValue: '987654321' }] },
    });
    fixture.detectChanges();
    const cards = fixture.debugElement
      .queryAll(By.directive(CardComponent))
      .map((element) => element.componentInstance.content);
    expect(cards.map((card) => card.title)).toEqual([
      'paymentForm.payment',
      'paymentForm.billingAddress',
      'fiscalId.label',
    ]);
    expect(cards[2].text).toEqual(['*****4321']);
    const summary = fixture.nativeElement.querySelector('.cx-review-summary');
    const billingColumn = summary.querySelector(
      '.cx-review-summary-billing-column'
    );
    const fiscal = billingColumn.querySelector(
      '.cx-review-summary-fiscal-id-card'
    );
    expect(summary.children).toHaveLength(2);
    expect(fiscal.parentElement).toBe(billingColumn);
    expect(billingColumn.children).toHaveLength(2);
    expect(billingColumn.lastElementChild).toBe(fiscal);
    expect(
      summary.firstElementChild.classList.contains(
        'cx-review-summary-payment-card'
      )
    ).toBe(true);
    expect(cards[0].text).toContain(mockPaymentDetails.cardNumber);
    expect(cards[0].text.join(' ')).not.toContain('4321');
  });

  // CXEC-74523-TP-28
  it('hides an empty Fiscal ID without removing payment or billing information', () => {
    component.order$ = of({
      ...mockOrder,
      paymentInfo: mockPaymentDetails,
      sapCustomerFiscalId: { sapFiscalIdEntries: [{ sapValue: '' }] },
    });
    fixture.detectChanges();
    expect(
      fixture.debugElement.queryAll(By.directive(CardComponent))
    ).toHaveLength(2);
    expect(
      fixture.nativeElement.querySelector('.cx-review-summary-fiscal-id-card')
    ).toBeNull();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call getPaymentMethodCard(paymentDetails) to get payment card data', () => {
    component.getPaymentMethodCard(mockPaymentDetails).subscribe((card) => {
      expect(card.title).toEqual('paymentForm.payment');
      expect(card.text).toEqual([
        mockPaymentDetails.cardType?.name,
        mockPaymentDetails.accountHolderName,
        mockPaymentDetails.cardNumber,
        `paymentCard.expires month:${mockPaymentDetails.expiryMonth} year:${mockPaymentDetails.expiryYear}`,
      ]);
    });
  });

  it('should call getBillingAddressCard to get billing address card data', () => {
    component.getBillingAddressCard(mockPaymentDetails).subscribe((card) => {
      expect(card.title).toEqual('paymentForm.billingAddress');
      expect(card.text).toEqual([
        'addressCard.billTo',
        mockPaymentDetails.billingAddress?.firstName +
          ' ' +
          mockPaymentDetails.billingAddress?.lastName,
        mockPaymentDetails.billingAddress?.line1,
        mockPaymentDetails.billingAddress?.town +
          ', ' +
          mockPaymentDetails.billingAddress?.region?.isocode +
          ', ' +
          mockPaymentDetails.billingAddress?.country?.isocode,
        mockPaymentDetails.billingAddress?.postalCode,
      ]);
    });
  });

  it('should be false when isPaymentInfoCardFull is called with partial card info', () => {
    expect(
      component.isPaymentInfoCardFull({
        ...mockPaymentDetails,
        expiryMonth: '',
      })
    ).toBeFalsy();

    expect(component.isPaymentInfoCardFull(mockPaymentDetails)).toBeTruthy();
  });
});
