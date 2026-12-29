import { TestBed } from '@angular/core/testing';
import {
  ActiveCartFacade,
  Cart,
  MultiCartFacade,
} from '@spartacus/cart/base/root';
import {
  BaseSite,
  BaseSiteService,
  FiscalIdMode,
  UserIdService,
  StateUtils,
} from '@spartacus/core';
import { BehaviorSubject, firstValueFrom, of, Subject, throwError } from 'rxjs';
import { CheckoutFiscalIdConnector } from '../connectors/checkout-fiscal-id/checkout-fiscal-id.connector';
import { CheckoutFiscalIdService } from './checkout-fiscal-id.service';

describe('CheckoutFiscalIdService', () => {
  let service: CheckoutFiscalIdService;
  let site: BehaviorSubject<BaseSite>;
  let activeId: BehaviorSubject<string>;
  let userId: BehaviorSubject<string>;
  let siteId: BehaviorSubject<string>;
  let cart: Cart;
  let entity: BehaviorSubject<
    StateUtils.ProcessesLoaderState<Cart | undefined>
  >;
  let connector: { setFiscalId: ReturnType<typeof vi.fn> };
  let multiCart: {
    isStable: ReturnType<typeof vi.fn>;
    getCartEntity: ReturnType<typeof vi.fn>;
    loadCart: ReturnType<typeof vi.fn>;
  };

  beforeEach(() => {
    cart = { code: 'cart', totalItems: 3 };
    site = new BehaviorSubject<BaseSite>({
      baseStore: {
        sapFiscalIdMode: FiscalIdMode.REQUIRED_STRICT,
        sapFiscalIdRules: [
          { sapCountry: 'PT', sapFiscalIdRuleEntries: [{ sapType: 'NIF' }] },
        ],
      },
    });
    activeId = new BehaviorSubject('cart');
    userId = new BehaviorSubject('current');
    siteId = new BehaviorSubject('electronics');
    entity = new BehaviorSubject<
      StateUtils.ProcessesLoaderState<Cart | undefined>
    >({
      value: cart,
      loading: false,
      error: false,
      success: true,
    });
    connector = { setFiscalId: vi.fn().mockReturnValue(of(undefined)) };
    multiCart = {
      isStable: vi.fn().mockReturnValue(of(true)),
      getCartEntity: vi.fn().mockReturnValue(entity),
      loadCart: vi.fn(() => {
        entity.next({
          value: cart,
          loading: true,
          error: false,
          success: false,
        });
        entity.next({
          value: cart,
          loading: false,
          error: false,
          success: true,
        });
      }),
    };
    TestBed.configureTestingModule({
      providers: [
        CheckoutFiscalIdService,
        {
          provide: BaseSiteService,
          useValue: { get: () => site, getActive: () => siteId },
        },
        {
          provide: UserIdService,
          useValue: { takeUserId: () => userId, getUserId: () => userId },
        },
        {
          provide: ActiveCartFacade,
          useValue: {
            takeActiveCartId: () => activeId,
            getActiveCartId: () => activeId,
            takeActive: () => of(cart),
          },
        },
        { provide: MultiCartFacade, useValue: multiCart },
        { provide: CheckoutFiscalIdConnector, useValue: connector },
      ],
    });
    service = TestBed.inject(CheckoutFiscalIdService);
  });

  // CXEC-74523-TP-1
  // CXEC-74523-TP-2
  // CXEC-74523-TP-3
  it.each([
    [FiscalIdMode.REQUIRED_STRICT, true, true],
    [FiscalIdMode.REQUIRED_UNCHECKED, true, true],
    [FiscalIdMode.OPTIONAL_STRICT, true, false],
    [FiscalIdMode.OPTIONAL_UNCHECKED, true, false],
    [FiscalIdMode.DISABLED, false, false],
    [undefined, false, false],
  ])('reads mode %s', async (mode, enabled, required) => {
    for (const rules of [undefined, [], [{ sapCountry: 'PT' }]]) {
      site.next({
        baseStore: {
          sapFiscalIdMode: mode,
          sapFiscalIdRules: rules,
        },
      });
      expect(await firstValueFrom(service.getConfiguration())).toEqual({
        enabled,
        required,
        sapCountry: rules?.[0]?.sapCountry,
        sapType: undefined,
      });
    }
  });

  // CXEC-74523-TP-6
  it.each([{ rules: undefined }, { rules: [] }])(
    'submits Fiscal ID without a country when rules are $rules',
    async ({ rules }) => {
      site.next({
        baseStore: {
          sapFiscalIdMode: FiscalIdMode.REQUIRED_STRICT,
          sapFiscalIdRules: rules,
        },
      });
      expect((await firstValueFrom(service.getConfiguration())).enabled).toBe(
        true
      );
      await firstValueFrom(service.setFiscalId('123'));
      expect(connector.setFiscalId).toHaveBeenCalledWith('current', 'cart', {
        sapFiscalIdEntries: [{ sapValue: '123' }],
      });
      expect(multiCart.loadCart).toHaveBeenCalledWith({
        userId: 'current',
        cartId: 'cart',
      });
    }
  );

  it('preserves the configured type when the country is absent', async () => {
    site.next({
      baseStore: {
        sapFiscalIdMode: FiscalIdMode.OPTIONAL_UNCHECKED,
        sapFiscalIdRules: [{ sapFiscalIdRuleEntries: [{ sapType: 'NIF' }] }],
      },
    });
    await firstValueFrom(service.setFiscalId('123456789'));
    expect(connector.setFiscalId).toHaveBeenCalledWith('current', 'cart', {
      sapFiscalIdEntries: [{ sapValue: '123456789', sapType: 'NIF' }],
    });
  });

  // CXEC-74523-TP-19
  it('uses the first country and first type and refreshes before completing', async () => {
    multiCart.loadCart.mockImplementation(() => {
      entity.next({ value: cart, loading: true });
    });
    let completed = false;
    const saved = firstValueFrom(service.setFiscalId('123456789')).then(() => {
      completed = true;
    });
    expect(connector.setFiscalId).toHaveBeenCalledWith('current', 'cart', {
      sapCountry: 'PT',
      sapFiscalIdEntries: [{ sapValue: '123456789', sapType: 'NIF' }],
    });
    await Promise.resolve();
    expect(completed).toBe(false);
    entity.next({ value: cart, loading: false, success: true });
    await saved;
  });

  // CXEC-74523-TP-12
  it('omits an absent type and supports a guest cart GUID', async () => {
    site.next({
      baseStore: {
        sapFiscalIdMode: FiscalIdMode.REQUIRED_UNCHECKED,
        sapFiscalIdRules: [
          { sapCountry: 'PT', sapFiscalIdRuleEntries: [] },
          { sapCountry: 'ES', sapFiscalIdRuleEntries: [{ sapType: 'VAT' }] },
        ],
      },
    });
    userId.next('anonymous');
    activeId.next('guest-guid');
    await firstValueFrom(service.setFiscalId('12345'));
    expect(connector.setFiscalId).toHaveBeenCalledWith(
      'anonymous',
      'guest-guid',
      { sapCountry: 'PT', sapFiscalIdEntries: [{ sapValue: '12345' }] }
    );
  });

  it('skips an unchanged non-empty value', async () => {
    cart.sapCustomerFiscalId = { sapFiscalIdEntries: [{ sapValue: '12345' }] };
    await firstValueFrom(service.setFiscalId('12345'));
    expect(connector.setFiscalId).not.toHaveBeenCalled();
    expect(multiCart.loadCart).not.toHaveBeenCalled();
  });

  // CXEC-74523-TP-4
  // CXEC-74523-TP-5
  it.each([FiscalIdMode.OPTIONAL_STRICT, FiscalIdMode.OPTIONAL_UNCHECKED])(
    'sends an empty value in mode %s, even when no value or an empty value is already saved',
    async (mode) => {
      site.next({
        baseStore: {
          sapFiscalIdMode: mode,
          sapFiscalIdRules: [
            { sapCountry: 'PT', sapFiscalIdRuleEntries: [{ sapType: 'NIF' }] },
          ],
        },
      });
      for (const value of [undefined, '']) {
        cart.sapCustomerFiscalId =
          value === undefined
            ? undefined
            : {
                sapFiscalIdEntries: [{ sapValue: value }],
              };
        await firstValueFrom(service.setFiscalId(''));
      }
      expect(connector.setFiscalId).toHaveBeenCalledTimes(2);
      expect(connector.setFiscalId).toHaveBeenLastCalledWith(
        'current',
        'cart',
        {
          sapCountry: 'PT',
          sapFiscalIdEntries: [{ sapValue: '', sapType: 'NIF' }],
        }
      );
      expect(multiCart.loadCart).toHaveBeenCalledTimes(2);
    }
  );

  // CXEC-74523-TP-9
  // CXEC-74523-TP-19
  it('waits for the refreshed Cart to confirm an optional value was removed', async () => {
    site.next({
      baseStore: {
        sapFiscalIdMode: FiscalIdMode.OPTIONAL_STRICT,
        sapFiscalIdRules: [{ sapCountry: 'PT' }],
      },
    });
    cart.sapCustomerFiscalId = { sapFiscalIdEntries: [{ sapValue: '12345' }] };
    multiCart.loadCart.mockImplementation(() => {
      entity.next({ value: cart, loading: true });
    });
    let completed = false;
    const result = firstValueFrom(service.setFiscalId('')).then(() => {
      completed = true;
    });
    expect(connector.setFiscalId).toHaveBeenCalledWith('current', 'cart', {
      sapCountry: 'PT',
      sapFiscalIdEntries: [{ sapValue: '' }],
    });
    await Promise.resolve();
    expect(completed).toBe(false);
    expect(cart.sapCustomerFiscalId?.sapFiscalIdEntries?.[0]?.sapValue).toBe(
      '12345'
    );
    cart = { ...cart, sapCustomerFiscalId: undefined };
    entity.next({ value: cart, loading: false, success: true });
    await result;
    expect(completed).toBe(true);
    expect(cart.sapCustomerFiscalId).toBeUndefined();
  });

  // CXEC-74523-TP-9
  it('keeps the saved value when an optional empty-value request fails', async () => {
    site.next({
      baseStore: { sapFiscalIdMode: FiscalIdMode.OPTIONAL_UNCHECKED },
    });
    cart.sapCustomerFiscalId = { sapFiscalIdEntries: [{ sapValue: '12345' }] };
    connector.setFiscalId.mockReturnValue(throwError(() => ({ status: 400 })));
    await expect(firstValueFrom(service.setFiscalId(''))).rejects.toEqual({
      status: 400,
    });
    expect(connector.setFiscalId).toHaveBeenCalledWith('current', 'cart', {
      sapFiscalIdEntries: [{ sapValue: '' }],
    });
    expect(multiCart.loadCart).not.toHaveBeenCalled();
    expect(cart.sapCustomerFiscalId?.sapFiscalIdEntries?.[0]?.sapValue).toBe(
      '12345'
    );
  });

  // CXEC-74523-TP-1
  it('skips empty input when Fiscal ID is disabled', async () => {
    site.next({ baseStore: { sapFiscalIdMode: FiscalIdMode.DISABLED } });
    await firstValueFrom(service.setFiscalId(''));
    expect(connector.setFiscalId).not.toHaveBeenCalled();
    expect(multiCart.loadCart).not.toHaveBeenCalled();
  });

  // CXEC-74523-TP-7
  it('rejects empty required input', async () => {
    await expect(firstValueFrom(service.setFiscalId(''))).rejects.toThrow();
    expect(connector.setFiscalId).not.toHaveBeenCalled();
  });

  // CXEC-74523-TP-14
  // CXEC-74523-TP-19
  it('keeps the input out of Cart after a failed PUT', async () => {
    connector.setFiscalId.mockReturnValue(throwError(() => ({ status: 400 })));
    await expect(firstValueFrom(service.setFiscalId('12345'))).rejects.toEqual({
      status: 400,
    });
    expect(multiCart.loadCart).not.toHaveBeenCalled();
  });

  // CXEC-74523-TP-8
  // CXEC-74523-TP-19
  it('rejects a failed cart refresh and waits for a successful refresh on retry', async () => {
    multiCart.loadCart.mockImplementation(() => {
      entity.next({ value: cart, loading: true });
      entity.next({
        value: { ...cart, totalItems: 8 },
        loading: false,
        error: true,
      });
    });
    await expect(firstValueFrom(service.setFiscalId('12345'))).rejects.toThrow(
      'refresh'
    );
    expect(cart.sapCustomerFiscalId).toBeUndefined();

    multiCart.loadCart.mockImplementation(() => {
      entity.next({ value: cart, loading: true });
    });
    let completed = false;
    const retry = firstValueFrom(service.setFiscalId('12345')).then(() => {
      completed = true;
    });
    expect(connector.setFiscalId).toHaveBeenCalledTimes(2);
    expect(multiCart.loadCart).toHaveBeenCalledTimes(2);
    await Promise.resolve();
    expect(completed).toBe(false);

    cart = {
      ...cart,
      totalItems: 8,
      sapCustomerFiscalId: {
        sapCountry: 'PT',
        sapFiscalIdEntries: [{ sapValue: '12345', sapType: 'NIF' }],
      },
    };
    entity.next({ value: cart, loading: false, success: true });
    await retry;
    expect(completed).toBe(true);

    await firstValueFrom(service.setFiscalId('12345'));
    expect(connector.setFiscalId).toHaveBeenCalledTimes(2);
  });

  // CXEC-74523-TP-19
  it('does not restore an invalidated cart', async () => {
    multiCart.loadCart.mockImplementation(() => {
      entity.next({ value: cart, loading: true });
      entity.next({ value: undefined, loading: false });
    });
    await expect(firstValueFrom(service.setFiscalId('12345'))).rejects.toThrow(
      'no longer available'
    );
  });

  // CXEC-74523-TP-3
  it.each(['cart', 'user', 'site'])(
    'cancels a pending request when %s changes',
    async (context) => {
      const request = new Subject<void>();
      connector.setFiscalId.mockReturnValue(request);
      const result = firstValueFrom(service.setFiscalId('12345'));
      if (context === 'cart') {
        activeId.next('another-cart');
      }
      if (context === 'user') {
        userId.next('anonymous');
      }
      if (context === 'site') {
        siteId.next('another-site');
      }
      await expect(result).rejects.toThrow('context changed');
      request.next();
      expect(multiCart.loadCart).not.toHaveBeenCalled();
    }
  );
});
