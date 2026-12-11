import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActiveCartFacade, Cart } from '@spartacus/cart/base/root';
import { MockTranslatePipe, TranslatePipe } from '@spartacus/core';
import { of } from 'rxjs';
import { CheckoutOrderSummaryComponent } from './checkout-order-summary.component';

class MockActiveCartService implements Partial<ActiveCartFacade> {
  getActive = vi.fn().mockReturnValue(
    of(<Partial<Cart>>{
      totalItems: 5141,
      subTotal: { formattedValue: '11119' },
    })
  );
}

describe('CheckoutOrderSummaryComponent', () => {
  let component: CheckoutOrderSummaryComponent;
  let fixture: ComponentFixture<CheckoutOrderSummaryComponent>;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [CheckoutOrderSummaryComponent],
      providers: [
        { provide: ActiveCartFacade, useClass: MockActiveCartService },
      ],
    })
      .overrideComponent(CheckoutOrderSummaryComponent, {
        remove: {
          imports: [TranslatePipe],
        },
        add: {
          imports: [MockTranslatePipe],
        },
      })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CheckoutOrderSummaryComponent);
    component = fixture.componentInstance;
  });

  it('should be created', () => {
    expect(component).toBeTruthy();
  });
});
