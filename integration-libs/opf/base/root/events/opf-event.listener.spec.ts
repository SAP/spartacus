import { TestBed } from '@angular/core/testing';
import { CreateCartEvent } from '@spartacus/cart/base/root';
import { CxEvent, EventService, LoginEvent } from '@spartacus/core';
import { OrderPlacedEvent } from '@spartacus/order/root';
import { Observable, Subject } from 'rxjs';
import { OpfMetadataStoreService } from '../services';
import { OpfEventListenerService } from './opf-event.listener';

import createSpy = jasmine.createSpy;

const loginEvent$ = new Subject<CxEvent>();
const createCartEvent$ = new Subject<CxEvent>();
const orderPlacedEvent$ = new Subject<CxEvent>();

class MockOpfMetadataStoreService implements Partial<OpfMetadataStoreService> {
  clearOpfMetadata = createSpy();
  resetOpfMetadata = createSpy();
}

class MockEventService implements Partial<EventService> {
  get = createSpy().and.callFake((eventType: unknown): Observable<CxEvent> => {
    switch (eventType) {
      case LoginEvent:
        return loginEvent$.asObservable();
      case CreateCartEvent:
        return createCartEvent$.asObservable();
      case OrderPlacedEvent:
        return orderPlacedEvent$.asObservable();
      default:
        return new Subject<CxEvent>().asObservable();
    }
  });
}

describe(`OpfEventListenerService`, () => {
  let opfMetadataStoreService: OpfMetadataStoreService;
  let service: OpfEventListenerService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        OpfEventListenerService,
        {
          provide: EventService,
          useClass: MockEventService,
        },
        {
          provide: OpfMetadataStoreService,
          useClass: MockOpfMetadataStoreService,
        },
      ],
    });

    service = TestBed.inject(OpfEventListenerService);
    opfMetadataStoreService = TestBed.inject(OpfMetadataStoreService);
  });

  describe(`onOpfPaymentMetadataResetConditionsMet`, () => {
    it(`LoginEvent should call resetOpfMetadata() (preserve-continuation path)`, () => {
      loginEvent$.next(new LoginEvent());

      expect(opfMetadataStoreService.resetOpfMetadata).toHaveBeenCalled();
      expect(opfMetadataStoreService.clearOpfMetadata).not.toHaveBeenCalled();
    });

    it(`CreateCartEvent should call resetOpfMetadata() (preserve-continuation path)`, () => {
      createCartEvent$.next(new CreateCartEvent());

      expect(opfMetadataStoreService.resetOpfMetadata).toHaveBeenCalled();
      expect(opfMetadataStoreService.clearOpfMetadata).not.toHaveBeenCalled();
    });

    it(`OrderPlacedEvent should call clearOpfMetadata() (terminal success)`, () => {
      orderPlacedEvent$.next(new OrderPlacedEvent());

      expect(opfMetadataStoreService.clearOpfMetadata).toHaveBeenCalled();
      expect(opfMetadataStoreService.resetOpfMetadata).not.toHaveBeenCalled();
    });

    it('should unsubscribe from subscriptions on destroy', () => {
      spyOn(service['subscriptions'], 'unsubscribe');

      service.ngOnDestroy();

      expect(service['subscriptions'].unsubscribe).toHaveBeenCalled();
    });
  });
});
