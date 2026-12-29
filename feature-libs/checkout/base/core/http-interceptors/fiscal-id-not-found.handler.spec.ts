import { HttpErrorResponse, HttpRequest } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import {
  GlobalMessageService,
  GlobalMessageType,
  HttpErrorHandler,
  NotFoundHandler,
  resolveApplicable,
} from '@spartacus/core';
import { CheckoutCoreModule } from '../checkout-core.module';
import { FiscalIdNotFoundHandler } from './fiscal-id-not-found.handler';
import { FiscalIdRequestHandler } from './fiscal-id-request.handler';

describe('FiscalIdNotFoundHandler', () => {
  let handler: FiscalIdNotFoundHandler;
  let add: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    add = vi.fn();
    TestBed.configureTestingModule({
      imports: [CheckoutCoreModule],
      providers: [{ provide: GlobalMessageService, useValue: { add } }],
    });
    handler = TestBed.inject(FiscalIdNotFoundHandler);
  });

  // CXEC-74523-TP-14
  // CXEC-74523-TP-18
  it.each([
    null,
    {},
    { errors: [] },
    { errors: [{ type: 'UnknownIdentifierError', message: 'Cart not found' }] },
  ])(
    'matches Fiscal ID 404 responses and displays one localized fallback: %j',
    (error) => {
      const response = new HttpErrorResponse({
        status: 404,
        url: '/cart/fiscalIds?lang=en',
        error,
      });
      expect(handler.hasMatch(response)).toBe(true);
      handler.handleError(
        new HttpRequest('PUT', '/cart/fiscalIds', {}),
        response
      );
      expect(add).toHaveBeenCalledTimes(1);
      expect(add).toHaveBeenCalledWith(
        { key: 'fiscalId.errors.unknown' },
        GlobalMessageType.MSG_TYPE_ERROR
      );
    }
  );

  // CXEC-74523-TP-14
  it('reuses the existing validation-code mapping and request interpolation', () => {
    handler.handleError(
      new HttpRequest('PUT', '/cart/fiscalIds', { sapCountry: 'PT' }),
      new HttpErrorResponse({
        status: 404,
        error: {
          errors: [
            { errorCode: 'fiscal.id.invalid.format' },
            { errorCode: 'fiscal.id.invalid.format' },
          ],
        },
      })
    );
    expect(add).toHaveBeenCalledTimes(1);
    expect(add).toHaveBeenCalledWith(
      { key: 'fiscalId.errors.invalidFormat', params: { country: 'PT' } },
      GlobalMessageType.MSG_TYPE_ERROR
    );
  });

  // CXEC-74523-TP-14
  it('is registered as the same handler instance and takes precedence over the default NotFoundHandler', () => {
    const handlers = TestBed.inject(HttpErrorHandler);
    expect(handlers).toContain(handler);
    const response = new HttpErrorResponse({
      status: 404,
      url: '/cart/fiscalIds',
    });
    expect(
      resolveApplicable([TestBed.inject(NotFoundHandler), handler], [response])
    ).toBe(handler);
    expect(handlers).toContainEqual(expect.any(FiscalIdRequestHandler));
  });

  it.each([
    { status: 400, url: '/cart/fiscalIds' },
    { status: 401, url: '/cart/fiscalIds' },
    { status: 500, url: '/cart/fiscalIds' },
    { status: 0, url: '/cart/fiscalIds' },
    { status: 404, url: '/cart/paymentdetails' },
    { status: 404, url: '/cart/fiscalIds/another-resource' },
    { status: 404 },
    {
      status: 404,
      url: '/cart/paymentdetails',
      error: { errors: [{ errorCode: 'fiscal.id.invalid.format' }] },
    },
  ])(
    'leaves other statuses and endpoints to their existing handlers: %j',
    (response) => {
      expect(handler.hasMatch(new HttpErrorResponse(response))).toBe(false);
      expect(add).not.toHaveBeenCalled();
    }
  );
});
