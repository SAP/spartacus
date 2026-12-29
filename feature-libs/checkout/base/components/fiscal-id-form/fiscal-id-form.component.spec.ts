import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { translationChunksConfig, translationsEn } from '@spartacus/assets';
import { ActiveCartFacade, Cart } from '@spartacus/cart/base/root';
import {
  CheckoutFiscalIdConfiguration,
  CheckoutFiscalIdFacade,
} from '@spartacus/checkout/base/root';
import {
  GlobalMessageService,
  GlobalMessageType,
  httpErrorInterceptors,
  I18NEXT_INSTANCE,
  I18nConfig,
  I18nextTranslationService,
  LoggerService,
  NotFoundHandler,
  OccEndpointsService,
  TranslationService,
  UnifiedInjector,
} from '@spartacus/core';
import { provideMockFeatureToggles } from 'core-libs/core/src/features-config/feature-toggles/testing';
import { createInstance, i18n } from 'i18next';
import { BehaviorSubject, firstValueFrom, of, Subject, throwError } from 'rxjs';
import { FiscalIdFormComponent } from './fiscal-id-form.component';
import { FiscalIdRequestHandler } from '../../core/http-interceptors/fiscal-id-request.handler';
import { FiscalIdNotFoundHandler } from '../../core/http-interceptors/fiscal-id-not-found.handler';
import { OccCheckoutFiscalIdAdapter } from '../../occ/adapters/occ-checkout-fiscal-id.adapter';

describe('FiscalIdFormComponent', () => {
  let fixture: ComponentFixture<FiscalIdFormComponent>;
  let component: FiscalIdFormComponent;
  let host: HTMLElement;
  let configuration: BehaviorSubject<CheckoutFiscalIdConfiguration>;
  let cart: BehaviorSubject<Cart>;
  let setFiscalId: ReturnType<typeof vi.fn>;
  let addMessage: ReturnType<typeof vi.fn>;
  let i18next: i18n;

  beforeEach(async () => {
    i18next = createInstance();
    await i18next.init({
      lng: 'en',
      fallbackLng: 'en',
      resources: { en: translationsEn },
    });
    configuration = new BehaviorSubject<CheckoutFiscalIdConfiguration>({
      enabled: true,
      required: true,
      sapCountry: 'PT',
    });
    cart = new BehaviorSubject<Cart>({
      code: 'cart',
      sapCustomerFiscalId: { sapFiscalIdEntries: [{ sapValue: '123456789' }] },
    });
    setFiscalId = vi.fn().mockReturnValue(of(undefined));
    addMessage = vi.fn();
    await TestBed.configureTestingModule({
      imports: [FiscalIdFormComponent],
      providers: [
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
        ...httpErrorInterceptors,
        FiscalIdRequestHandler,
        FiscalIdNotFoundHandler,
        OccCheckoutFiscalIdAdapter,
        {
          provide: OccEndpointsService,
          useValue: { buildUrl: () => '/cart/fiscalIds' },
        },
        {
          provide: LoggerService,
          useValue: { debug: vi.fn(), error: vi.fn() },
        },
        {
          provide: UnifiedInjector,
          useFactory: (
            fiscalId: FiscalIdRequestHandler,
            fiscalIdNotFound: FiscalIdNotFoundHandler,
            notFound: NotFoundHandler
          ) => ({
            getMulti: () => of([notFound, fiscalId, fiscalIdNotFound]),
          }),
          deps: [
            FiscalIdRequestHandler,
            FiscalIdNotFoundHandler,
            NotFoundHandler,
          ],
        },
        { provide: I18NEXT_INSTANCE, useValue: i18next },
        { provide: TranslationService, useClass: I18nextTranslationService },
        {
          provide: I18nConfig,
          useValue: { i18n: { chunks: translationChunksConfig } },
        },
        provideMockFeatureToggles({ a11yImproveCheckoutFocus: false }),
        {
          provide: CheckoutFiscalIdFacade,
          useValue: { getConfiguration: () => configuration, setFiscalId },
        },
        { provide: ActiveCartFacade, useValue: { getActive: () => cart } },
        { provide: GlobalMessageService, useValue: { add: addMessage } },
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(FiscalIdFormComponent);
    component = fixture.componentInstance;
    host = fixture.nativeElement;
    fixture.detectChanges();
  });

  afterEach(() => TestBed.inject(HttpTestingController).verify());

  // CXEC-74523-TP-2
  // CXEC-74523-TP-8
  // CXEC-74523-TP-20
  it('prefills the full saved value and renders a single input without an information icon', () => {
    const input = host.querySelector('input');
    if (!input) {
      throw new Error('Expected Fiscal ID input');
    }
    expect(input.value).toBe('123456789');
    expect(input.maxLength).toBe(255);
    expect(input.required).toBe(true);
    expect(host.querySelector('cx-icon')).toBeNull();
  });

  // CXEC-74523-TP-1
  it('hides the field when disabled', () => {
    configuration.next({ enabled: false, required: false });
    fixture.detectChanges();
    expect(host.querySelector('input')).toBeNull();
    expect(component.validate()).toBe(true);
  });

  // CXEC-74523-TP-4
  // CXEC-74523-TP-5
  // CXEC-74523-TP-7
  it('blocks required empty input using existing form validation', async () => {
    component.control.setValue('');
    expect(await firstValueFrom(component.submit())).toBe(false);
    expect(component.control.hasError('required')).toBe(true);
    expect(component.control.touched).toBe(true);
    expect(addMessage).toHaveBeenCalledTimes(1);
    expect(setFiscalId).not.toHaveBeenCalled();
  });

  // CXEC-74523-TP-4
  // CXEC-74523-TP-5
  it('accepts optional empty input', async () => {
    configuration.next({ enabled: true, required: false });
    component.control.setValue('');
    expect(await firstValueFrom(component.submit())).toBe(true);
    expect(setFiscalId).toHaveBeenCalledWith('');
  });

  // CXEC-74523-TP-14
  // CXEC-74523-TP-18
  it.each([
    null,
    { errors: [{ type: 'UnknownIdentifierError', message: 'Cart not found' }] },
  ])(
    'blocks checkout and displays one global fallback for a 404 without recognized validation errors: %j',
    async (error) => {
      const adapter = TestBed.inject(OccCheckoutFiscalIdAdapter);
      setFiscalId.mockImplementation((value: string) =>
        adapter.setFiscalId('current', 'cart', {
          sapCountry: 'PT',
          sapFiscalIdEntries: [{ sapValue: value }],
        })
      );
      const notFound = vi.spyOn(TestBed.inject(NotFoundHandler), 'handleError');
      component.control.setValue('987654321');
      component.control.markAsDirty();
      const result = firstValueFrom(component.submit());
      TestBed.inject(HttpTestingController)
        .expectOne('/cart/fiscalIds')
        .flush(error, {
          status: 404,
          statusText: 'Not Found',
        });
      expect(await result).toBe(false);
      expect(addMessage).toHaveBeenCalledTimes(1);
      expect(addMessage).toHaveBeenCalledWith(
        { key: 'fiscalId.errors.unknown' },
        GlobalMessageType.MSG_TYPE_ERROR
      );
      expect(notFound).not.toHaveBeenCalled();
      expect(component.control.value).toBe('987654321');
      expect(component.control.errors).toBeNull();
      expect(component.saving).toBe(false);
    }
  );

  // CXEC-74523-TP-9
  it('submits a cleared optional value and keeps the input empty after Cart refresh', async () => {
    configuration.next({ enabled: true, required: false });
    const request = new Subject<void>();
    setFiscalId.mockReturnValue(request);
    const input = host.querySelector('input');
    if (!input) throw new Error('Expected Fiscal ID input');
    input.value = '';
    input.dispatchEvent(new Event('input'));
    const result = firstValueFrom(component.submit());
    fixture.detectChanges();
    expect(setFiscalId).toHaveBeenCalledWith('');
    expect(input.readOnly).toBe(true);
    cart.next({ code: 'cart' });
    request.next();
    request.complete();
    expect(await result).toBe(true);
    fixture.detectChanges();
    expect(input.value).toBe('');
    expect(component.control.pristine).toBe(true);
    expect(input.readOnly).toBe(false);
  });

  // CXEC-74523-TP-8
  it('preserves an edited value when unrelated Cart changes arrive', () => {
    component.control.setValue('987654321');
    component.control.markAsDirty();
    cart.next({ ...cart.value, totalItems: 4 });
    expect(component.control.value).toBe('987654321');
    cart.next({
      code: 'another-cart',
      sapCustomerFiscalId: { sapFiscalIdEntries: [{ sapValue: '55555' }] },
    });
    expect(component.control.value).toBe('55555');
    expect(component.control.pristine).toBe(true);
  });

  // CXEC-74523-TP-21
  it('blocks duplicate submissions while saving and releases the form afterward', async () => {
    const request = new Subject<void>();
    setFiscalId.mockReturnValue(request);
    const first = firstValueFrom(component.submit());
    fixture.detectChanges();
    expect(host.querySelector('input')?.readOnly).toBe(true);
    expect(await firstValueFrom(component.submit())).toBe(false);
    expect(setFiscalId).toHaveBeenCalledTimes(1);
    request.next();
    expect(await first).toBe(true);
    expect(component.saving).toBe(false);
  });

  // CXEC-74523-TP-5
  // CXEC-74523-TP-14
  // CXEC-74523-TP-15
  it('translates the backend error code and lets the HTTP handler own the global message', async () => {
    component.control.setValue('incorrect');
    setFiscalId.mockReturnValue(
      throwError(() => ({
        details: [
          {
            type: 'FiscalIdValidationError',
            errorCode: 'fiscal.id.checksum.invalid',
            message: 'Checksum failed',
          },
        ],
      }))
    );
    expect(await firstValueFrom(component.submit())).toBe(false);
    expect(component.control.value).toBe('incorrect');
    expect(component.control.errors).toEqual({
      checksumInvalid: true,
    });
    fixture.detectChanges();
    expect(host.querySelector('cx-form-errors')?.textContent).toContain(
      translationsEn.payment.fiscalId.errors.checksumInvalid
    );
    expect(host.textContent).not.toContain('Checksum failed');
    expect(addMessage).not.toHaveBeenCalled();

    i18next.addResourceBundle('de', 'payment', {
      fiscalId: { errors: { checksumInvalid: 'Translated Fiscal ID error' } },
    });
    await i18next.changeLanguage('de');
    fixture.detectChanges();
    expect(host.querySelector('cx-form-errors')?.textContent).toContain(
      'Translated Fiscal ID error'
    );

    component.control.setValue('123456789');
    setFiscalId.mockReturnValue(of(undefined));
    expect(await firstValueFrom(component.submit())).toBe(true);
  });

  // CXEC-74523-TP-14
  it.each([
    undefined,
    'fiscal.id.new.validation',
    'custom.validation.error',
    'fiscal.id.value.required',
    'fiscal.id.value.too.long',
    'fiscal.id.entries.required',
    'fiscal.id.entries.too.many',
  ])(
    'uses frontend fallback text for an unmapped code %s',
    async (errorCode) => {
      setFiscalId.mockReturnValue(
        throwError(() => ({
          details: [
            {
              type: 'FiscalIdValidationError',
              errorCode,
              message: 'Unlocalized backend message',
            },
          ],
        }))
      );
      expect(await firstValueFrom(component.submit())).toBe(false);
      fixture.detectChanges();
      expect(component.control.errors).toEqual({ unknown: true });
      expect(host.querySelector('cx-form-errors')?.textContent).toContain(
        translationsEn.payment.fiscalId.errors.unknown
      );
      expect(host.textContent).not.toContain('Unlocalized backend message');
    }
  );

  // CXEC-74523-TP-14
  it('renders each error code only once and supports errors without backend messages', async () => {
    setFiscalId.mockReturnValue(
      throwError(() => ({
        details: [
          { errorCode: 'fiscal.id.invalid.format' },
          { errorCode: 'fiscal.id.invalid.format', message: 'Different text' },
          { errorCode: 'fiscal.id.checksum.invalid' },
        ],
      }))
    );
    expect(await firstValueFrom(component.submit())).toBe(false);
    fixture.detectChanges();
    const messages = Array.from(host.querySelectorAll('cx-form-errors p')).map(
      (element) => element.textContent?.trim()
    );
    expect(messages).toEqual([
      'Fiscal ID format is invalid for country PT',
      translationsEn.payment.fiscalId.errors.checksumInvalid,
    ]);
    expect(addMessage).not.toHaveBeenCalled();
  });

  // CXEC-74523-TP-6
  // CXEC-74523-TP-14
  it.each([
    ['fiscal.id.invalid.format', 'Fiscal ID format is invalid for country PT'],
    ['fiscal.id.checksum.invalid', 'Fiscal ID checksum validation failed'],
    ['fiscal.id.custom.validation.failed', 'Fiscal ID validation failed'],
    [
      'fiscal.id.rules.not.configured',
      'Fiscal ID validation is not configured for country PT',
    ],
    [
      'fiscal.id.country.required',
      'Country code is required for fiscal ID validation',
    ],
    ['fiscal.id.store.disabled', 'Fiscal ID is not enabled for this store'],
  ])(
    'renders the exact Wiki message for %s using the submitted country',
    async (errorCode, expectedMessage) => {
      const request = new Subject<void>();
      setFiscalId.mockReturnValue(request);
      const submission = firstValueFrom(component.submit());
      configuration.next({ ...configuration.value, sapCountry: 'ES' });
      request.error({
        details: [
          {
            type: 'FiscalIdValidationError',
            errorCode,
            message: 'Unlocalized backend text with a different country',
          },
        ],
      });

      expect(await submission).toBe(false);
      fixture.detectChanges();
      expect(host.querySelector('cx-form-errors p')?.textContent?.trim()).toBe(
        expectedMessage
      );
      expect(host.textContent).not.toContain('Unlocalized backend text');
    }
  );

  it('rejects values longer than the API limit', () => {
    component.control.setValue('1'.repeat(256));
    expect(component.validate()).toBe(false);
    expect(component.control.hasError('maxlength')).toBe(true);
  });

  // CXEC-74523-TP-19
  // CXEC-74523-TP-21
  it('preserves edited input after a cart refresh failure and allows retry', async () => {
    component.control.setValue('987654321');
    component.control.markAsDirty();
    setFiscalId.mockReturnValueOnce(
      throwError(() => new Error('Failed to refresh the cart.'))
    );

    expect(await firstValueFrom(component.submit())).toBe(false);
    expect(component.control.dirty).toBe(true);
    expect(component.saving).toBe(false);
    cart.next({ ...cart.value, totalItems: 4 });
    expect(component.control.value).toBe('987654321');

    expect(await firstValueFrom(component.submit())).toBe(true);
    expect(setFiscalId).toHaveBeenCalledTimes(2);
    expect(setFiscalId).toHaveBeenLastCalledWith('987654321');
    expect(component.control.pristine).toBe(true);
  });
});
