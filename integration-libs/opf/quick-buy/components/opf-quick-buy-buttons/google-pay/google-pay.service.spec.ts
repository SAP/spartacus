/*
 * SPDX-FileCopyrightText: 2025 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

/// <reference types="@types/googlepay" />
import { ElementRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Cart } from '@spartacus/cart/base/root';
import { Address, PriceType, TranslationService } from '@spartacus/core';
import {
  OpfActiveConfiguration,
  OpfResourceLoaderService,
} from '@spartacus/opf/base/root';
import { OpfPaymentFacade } from '@spartacus/opf/payment/root';
import { OpfQuickBuyTransactionService } from '@spartacus/opf/quick-buy/core';
import {
  defaultOpfQuickBuyConfig,
  OPF_QUICK_BUY_ADDRESS_FIELD_PLACEHOLDER,
  OpfQuickBuyConfig,
  OpfQuickBuyDigitalWallet,
  OpfQuickBuyLocation,
  OpfQuickBuyProviderType,
} from '@spartacus/opf/quick-buy/root';
import { CurrentProductService } from '@spartacus/storefront';
import { of } from 'rxjs';
import { OpfQuickBuyButtonsService } from '../opf-quick-buy-buttons.service';
import { OpfGooglePayService } from './google-pay.service';

const mockGooglePayAddress = {
  countryCode: 'CA',
  locality: 'Toronto',
  postalCode: 'A1B 2C3',
  address1: '456 Elm St',
  address2: '',
  address3: '',
};

const mockConvertedAddress: Address = {
  country: { isocode: 'CA' },
  town: 'Toronto',
  district: undefined,
  postalCode: 'A1B 2C3',
  line1: '456 Elm St',
  line2: ' ',
};

describe('OpfGooglePayService', () => {
  const mockMerchantName = 'mockMerchantName';
  let service: OpfGooglePayService;
  let mockResourceLoaderService: jasmine.SpyObj<OpfResourceLoaderService>;
  let mockCurrentProductService: jasmine.SpyObj<CurrentProductService>;
  let mockQuickBuyTransactionService: jasmine.SpyObj<OpfQuickBuyTransactionService>;
  let mockPaymentFacade: jasmine.SpyObj<OpfPaymentFacade>;
  let mockQuickBuyButtonsService: jasmine.SpyObj<OpfQuickBuyButtonsService>;
  let mockTranslationService: jasmine.SpyObj<TranslationService>;

  beforeEach(() => {
    mockResourceLoaderService = jasmine.createSpyObj(
      'OpfResourceLoaderService',
      ['loadResources']
    );
    mockCurrentProductService = jasmine.createSpyObj('CurrentProductService', [
      'getProduct',
    ]);
    mockQuickBuyTransactionService = jasmine.createSpyObj(
      'OpfQuickBuyTransactionService',
      [
        'deleteUserAddresses',
        'checkStableCart',
        'getSupportedDeliveryModes',
        'setDeliveryAddress',
        'setBillingAddress',
        'getDeliveryAddress',
        'getCurrentCart',
        'getCurrentCartId',
        'getCurrentCartTotalPrice',
        'setDeliveryMode',
        'getSelectedDeliveryMode',
        'deleteUserAddresses',
        'getTransactionDeliveryInfo',
        'getTransactionLocationContext',
        'getMerchantName',
        'updateCartGuestUserEmail',
      ]
    );
    mockPaymentFacade = jasmine.createSpyObj('OpfPaymentFacade', [
      'submitPayment',
    ]);
    mockQuickBuyButtonsService = jasmine.createSpyObj(
      'OpfQuickBuyButtonsService',
      ['getQuickBuyProviderConfig', 'getActiveConfigurationForProvider']
    );
    mockTranslationService = jasmine.createSpyObj('TranslationService', [
      'translate',
    ]);
    mockTranslationService.translate.and.callFake((key: string) => of(key));

    const googlePayApiMock = {
      payments: {
        api: {
          PaymentsClient: jasmine.createSpy('PaymentsClient').and.returnValue({
            loadPaymentData: jasmine
              .createSpy()
              .and.returnValue(Promise.resolve({})),
            isReadyToPay: jasmine
              .createSpy()
              .and.returnValue(Promise.resolve({ result: true })),
          }),
        },
      },
    };

    window.google = googlePayApiMock as any;

    TestBed.configureTestingModule({
      providers: [
        OpfGooglePayService,
        {
          provide: OpfResourceLoaderService,
          useValue: mockResourceLoaderService,
        },

        { provide: CurrentProductService, useValue: mockCurrentProductService },
        {
          provide: OpfQuickBuyTransactionService,
          useValue: mockQuickBuyTransactionService,
        },
        { provide: OpfPaymentFacade, useValue: mockPaymentFacade },
        {
          provide: OpfQuickBuyButtonsService,
          useValue: mockQuickBuyButtonsService,
        },
        {
          provide: OpfQuickBuyConfig,
          useValue: defaultOpfQuickBuyConfig,
        },
        {
          provide: TranslationService,
          useValue: mockTranslationService,
        },
      ],
    });

    service = TestBed.inject(OpfGooglePayService);
    service['updateGooglePaymentClient']();
  });

  describe('getClient', () => {
    it('should return the Google Payment client instance', () => {
      const activeConfiguration: OpfActiveConfiguration[] = [];
      service.initClient(activeConfiguration);

      const client = service['getClient']();

      expect(client).toBeDefined();
    });
  });

  describe('getShippingOptionParameters', () => {
    it('should transform delivery modes into shipping option parameters', (done) => {
      const mockDeliveryModes = [
        {
          code: 'STANDARD',
          name: 'Standard Delivery',
          description: 'Delivers in 3-5 days',
        },
      ];
      mockQuickBuyTransactionService.getSupportedDeliveryModes.and.returnValue(
        of(mockDeliveryModes)
      );

      service['getShippingOptionParameters']().subscribe((shippingOptions) => {
        expect(shippingOptions).toBeDefined();
        expect(shippingOptions?.shippingOptions.length).toBe(
          mockDeliveryModes.length
        );
        expect(shippingOptions?.defaultSelectedOptionId).toBe(
          mockDeliveryModes[0].code
        );

        mockDeliveryModes.forEach((mode, index) => {
          const shippingOption = shippingOptions?.shippingOptions[index];
          expect(shippingOption?.id).toEqual(mode.code);
          expect(shippingOption?.label).toEqual(mode.name);
          expect(shippingOption?.description).toEqual(mode.description);
        });

        done();
      });
    });

    it('should handle cases with no delivery modes available', (done) => {
      mockQuickBuyTransactionService.getSupportedDeliveryModes.and.returnValue(
        of([])
      );

      service['getShippingOptionParameters']().subscribe((shippingOptions) => {
        expect(shippingOptions).toBeDefined();
        expect(shippingOptions?.shippingOptions).toEqual([]);
        expect(shippingOptions?.defaultSelectedOptionId).toBeUndefined();
        done();
      });
    });
  });

  describe('loadResources', () => {
    it('should load the Google Pay JS API', async () => {
      mockResourceLoaderService.loadResources.and.returnValue(
        Promise.resolve()
      );

      await service.loadResources();

      expect(mockResourceLoaderService.loadResources).toHaveBeenCalled();
    });

    it('should handle errors when loading the Google Pay JS API', async () => {
      mockResourceLoaderService.loadResources.and.returnValue(
        Promise.reject(new Error('Load failed'))
      );

      await expectAsync(service.loadResources()).toBeRejectedWithError(
        'Load failed'
      );
    });
  });

  describe('isReadyToPay', () => {
    it('should return info about readiness to pay from the Google Pay API', async () => {
      const activeConfiguration: OpfActiveConfiguration[] = [];

      service.initClient(activeConfiguration);

      await expectAsync(service.isReadyToPay()).toBeResolvedTo({
        result: true,
      });
    });

    it('should handle errors from the Google Pay API', async () => {
      spyOn(service, 'isReadyToPay').and.returnValue(
        Promise.reject(new Error('API error'))
      );

      await expectAsync(service.isReadyToPay()).toBeRejectedWithError(
        'API error'
      );
    });
  });

  describe('initClient', () => {
    it('should initialize the Google Payment client with configurations (array)', () => {
      const activeConfiguration: any[] = [];
      service.initClient(activeConfiguration);

      const client = service['googlePaymentClient'];

      expect(client).toBeDefined();
    });

    it('should initialize the Google Payment client with single configuration', () => {
      const activeConfiguration: OpfActiveConfiguration = {
        merchantId: 'test-merchant',
        providerType: 'PAYMENT_GATEWAY',
      } as any;
      service.initClient(activeConfiguration);

      const client = service['googlePaymentClient'];

      expect(client).toBeDefined();
    });
  });

  describe('updateTransactionInfo', () => {
    it('should update transaction info', () => {
      const transactionInfo = {
        totalPrice: '100.00',
        currencyCode: 'USD',
        totalPriceStatus: 'FINAL',
      } as google.payments.api.TransactionInfo;

      service['updateTransactionInfo'](transactionInfo);

      const updatedTransactionInfo =
        service['googlePaymentRequest'].transactionInfo;

      expect(updatedTransactionInfo).toEqual(transactionInfo);
    });
  });

  describe('setDeliveryAddress', () => {
    it('should successfully set delivery address and return an address ID', async () => {
      const mockAddress = { countryCode: 'US' } as google.payments.api.Address;
      const mockAddressId = 'mockAddressId';
      mockQuickBuyTransactionService['setDeliveryAddress'].and.returnValue(
        of(mockAddressId)
      );

      const addressId =
        await service['setDeliveryAddress'](mockAddress).toPromise();

      expect(addressId).toEqual(mockAddressId);
    });

    it('should correctly split name into first and last names and set delivery address', (done) => {
      const mockAddress = {
        name: 'John Doe',
        countryCode: 'US',
      };

      mockQuickBuyTransactionService.setDeliveryAddress.and.returnValue(
        of('addressId')
      );

      service['setDeliveryAddress'](
        mockAddress as google.payments.api.Address
      ).subscribe((addressId) => {
        expect(addressId).toEqual('addressId');
        expect(
          mockQuickBuyTransactionService.setDeliveryAddress
        ).toHaveBeenCalledWith(
          jasmine.objectContaining({
            firstName: 'John',
            lastName: ' Doe',
            country: { isocode: mockAddress.countryCode },
          })
        );
        done();
      });
    });
  });

  describe('getNewTransactionInfo', () => {
    it('should return transaction info for a given cart', (done) => {
      const mockCart = {
        totalPriceWithTax: { value: 100.0, currencyIso: 'USD' },
        subTotal: { value: 80 },
      } as Cart;

      service['getNewTransactionInfo'](mockCart).subscribe(
        (transactionInfo) => {
          expect(transactionInfo).toBeDefined();
          expect(transactionInfo?.totalPrice).toBe('100');
          expect(transactionInfo?.currencyCode).toBe('USD');
          expect(transactionInfo?.totalPriceStatus).toBe('FINAL');
          expect(transactionInfo?.displayItems?.length).toBe(1);
          expect(transactionInfo?.totalPriceLabel).toBe('orderCost.total');
          done();
        }
      );
    });

    it('should handle cart with missing price information', (done) => {
      const mockCart = {} as Cart;

      service['getNewTransactionInfo'](mockCart).subscribe(
        (transactionInfo) => {
          expect(transactionInfo).toBeUndefined();
          done();
        }
      );
    });

    it('should return undefined for cart with a total price of zero', (done) => {
      const mockCart = {
        totalPriceWithTax: { value: 0, currencyIso: 'USD' },
      } as Cart;

      service['getNewTransactionInfo'](mockCart).subscribe(
        (transactionInfo) => {
          expect(transactionInfo).toBeUndefined();
          done();
        }
      );
    });
  });

  describe('buildDisplayItems', () => {
    it('should build display items from cart values', (done) => {
      const mockCart = {
        subTotal: { value: 80 },
        totalTax: { value: 10 },
        deliveryCost: { value: 5 },
        totalDiscounts: { value: 2 },
        appliedOrderPromotions: [{ description: 'Promo' }],
      } as Cart;

      service['buildDisplayItems'](mockCart).subscribe((items) => {
        expect(items.length).toBe(4);
        expect(items[0]).toEqual({
          label: 'orderCost.subtotal',
          type: 'SUBTOTAL',
          price: '80',
        });
        expect(items.find((item) => item.type === 'DISCOUNT')?.price).toBe(
          '-2'
        );
        done();
      });
    });
  });

  describe('setDeliveryMode', () => {
    it('should successfully set delivery mode', async () => {
      const mode = 'standard';
      mockQuickBuyTransactionService.setDeliveryMode.and.returnValue(of({}));

      const result = await service.setDeliveryMode(mode).toPromise();

      expect(result).toBeDefined();
    });
  });

  describe('setBillingAddress', () => {
    it('should call setBillingAddress from cartHandlerService', async () => {
      const address = {
        ...mockGooglePayAddress,
        ...{ name: 'John Doe' },
      };

      mockQuickBuyTransactionService.setBillingAddress.and.returnValue(
        of(true)
      );

      service['setBillingAddress'](address as any).subscribe((result) => {
        expect(result).toBe(true);
        expect(
          mockQuickBuyTransactionService.setBillingAddress
        ).toHaveBeenCalledWith({
          ...mockConvertedAddress,
          ...{
            firstName: 'John',
            lastName: ' Doe',
          },
        });
      });
    });
  });

  describe('convertAddress', () => {
    it('should convert the address correctly when address is partially defined', () => {
      const result = service['convertAddress'](mockGooglePayAddress as any);

      expect(result).toEqual({
        ...mockConvertedAddress,
        ...{
          firstName: OPF_QUICK_BUY_ADDRESS_FIELD_PLACEHOLDER,
          lastName: OPF_QUICK_BUY_ADDRESS_FIELD_PLACEHOLDER,
        },
      });
    });

    it('should convert the address correctly when address includes a name', () => {
      const address = {
        ...mockGooglePayAddress,
        ...{ name: 'John Doe' },
      };
      const result = service['convertAddress'](address as any);

      expect(result).toEqual({
        ...mockConvertedAddress,
        ...{
          firstName: 'John',
          lastName: ' Doe',
        },
      });
    });
  });

  describe('verifyShippingOption', () => {
    it('should return the mode if it is not "shipping_option_unselected"', () => {
      const mode = 'standard_shipping';

      expect(service['verifyShippingOption'](mode)).toBe(mode);
    });

    it('should return undefined if the mode is "shipping_option_unselected"', () => {
      const mode = 'shipping_option_unselected';

      expect(service['verifyShippingOption'](mode)).toBeUndefined();
    });

    it('should return undefined if the mode is undefined', () => {
      expect(service['verifyShippingOption'](undefined)).toBeUndefined();
    });
  });

  describe('associateAddressId', () => {
    it('should add a new address ID if not already present', () => {
      const addressId = 'newAddressId';

      service['associateAddressId'](addressId);

      expect(service['initialTransactionDetails']['addressIds']).toContain(
        addressId
      );
    });

    it('should not add an address ID if it is already present', () => {
      const addressId = 'existingAddressId';

      service['associateAddressId'](addressId);
      service['associateAddressId'](addressId);

      expect(
        service['initialTransactionDetails']['addressIds'].filter(
          (id: any) => id === addressId
        ).length
      ).toBe(1);
    });
  });

  describe('isAddressIdAssociated', () => {
    it('should return true if address ID is already associated', () => {
      const addressId = 'existingAddressId';
      service['initialTransactionDetails']['addressIds'].push(addressId);

      const result = service['isAddressIdAssociated'](addressId);

      expect(result).toBeTruthy();
    });

    it('should return false if address ID is not associated', () => {
      const addressId = 'newAddressId';
      service['initialTransactionDetails']['addressIds'] = (
        service as any
      ).initialTransactionDetails.addressIds.filter(
        (id: any) => id !== addressId
      );

      const result = service['isAddressIdAssociated'](addressId);

      expect(result).toBeFalsy();
    });
  });

  describe('resetAssociatedAddresses', () => {
    it('should clear all associated address IDs', () => {
      service['initialTransactionDetails']['addressIds'] = [
        'address1',
        'address2',
      ];

      service['resetAssociatedAddresses']();

      expect(service['initialTransactionDetails']['addressIds']).toEqual([]);
      expect(service['initialTransactionDetails']['addressIds'].length).toBe(0);
    });
  });

  describe('deleteAssociatedAddresses', () => {
    it('should call deleteUserAddresses and reset associated addresses', () => {
      service['initialTransactionDetails']['addressIds'] = [
        'address1',
        'address2',
      ];

      service['deleteAssociatedAddresses']();

      expect(
        mockQuickBuyTransactionService.deleteUserAddresses
      ).toHaveBeenCalledWith(['address1', 'address2']);

      expect(service['initialTransactionDetails']['addressIds']).toEqual([]);
    });

    it('should not call deleteUserAddresses if there are no associated addresses', () => {
      (service as any).associatedShippingAddressIds = [];

      service['deleteAssociatedAddresses']();

      expect(
        mockQuickBuyTransactionService.deleteUserAddresses
      ).not.toHaveBeenCalled();
    });
  });

  describe('getFirstAndLastName', () => {
    it('should correctly split first and last names', () => {
      const name = 'John Doe';
      const result = service['getFirstAndLastName'](name);
      expect(result.firstName).toBe('John');
      expect(result.lastName).toBe(' Doe');
    });

    it('should handle a single name', () => {
      const name = 'John';
      const result = service['getFirstAndLastName'](name);
      expect(result.firstName).toBe('John');
      expect(result.lastName).toBe('John');
    });

    it('should correctly handle multiple names', () => {
      const name = 'John Michael Doe';
      const result = service['getFirstAndLastName'](name);
      expect(result.firstName).toBe('John');
      expect(result.lastName).toBe(' Michael Doe');
    });
  });

  describe('initTransaction', () => {
    it('should initialize transaction for active cart context', (done: DoneFn) => {
      spyOn(service, 'handleActiveCartTransaction').and.returnValue(of(null));

      mockQuickBuyTransactionService.getTransactionLocationContext.and.returnValue(
        of(OpfQuickBuyLocation.CART)
      );

      mockQuickBuyTransactionService.getMerchantName.and.returnValue(
        of(mockMerchantName)
      );

      service.initTransaction();

      expect(service['transactionDetails'].context).toBe(
        OpfQuickBuyLocation.CART
      );

      setTimeout(() => {
        expect(service.handleActiveCartTransaction).toHaveBeenCalled();

        done();
      }, 0);
    });
  });

  describe('renderPaymentButton', () => {
    let mockGooglePaymentClient: jasmine.SpyObj<google.payments.api.PaymentsClient>;

    beforeEach(() => {
      mockGooglePaymentClient = jasmine.createSpyObj('PaymentsClient', [
        'createButton',
      ]);
      service['googlePaymentClient'] = mockGooglePaymentClient;

      mockGooglePaymentClient.createButton.and.callFake((config: any) => {
        const button = document.createElement('button');
        button.addEventListener('click', config.onClick);

        return button;
      });
    });

    it('should append a payment button to the container', () => {
      const container = new ElementRef(document.createElement('div'));

      service.renderPaymentButton(container);

      expect(container.nativeElement.children.length).toBe(1);
      expect(container.nativeElement.children[0].tagName).toBe('BUTTON');
      expect(mockGooglePaymentClient.createButton).toHaveBeenCalled();
    });

    it('should attach the correct click handler to the button', () => {
      const container = new ElementRef(document.createElement('div'));
      spyOn(service, 'initTransaction');

      service.renderPaymentButton(container);

      const button = container.nativeElement.children[0];
      (button as any).click();

      expect(service.initTransaction).toHaveBeenCalled();
    });
  });

  describe('handlePaymentCallbacks', () => {
    const encodedMockToken = 'encodedMockToken';

    beforeEach(() => {
      spyOn(window, 'btoa').and.callFake(() => {
        return encodedMockToken;
      });
    });

    it('should return valid payment data callbacks', () => {
      const callbacks = service['handlePaymentCallbacks']();

      expect(callbacks).toBeDefined();
      expect(callbacks.onPaymentAuthorized).toBeDefined();
      expect(callbacks.onPaymentDataChanged).toBeDefined();
    });

    describe('onPaymentAuthorized', () => {
      it('should handle payment authorization', (done) => {
        const mockEmail = 'test@mail.com';
        const callbacks = service['handlePaymentCallbacks']();
        const mockToken = 'mockToken';
        const paymentDataResponse = {
          paymentMethodData: {
            tokenizationData: {
              token: mockToken,
            },
          },
          email: mockEmail,
        } as google.payments.api.PaymentData;

        mockPaymentFacade.submitPayment.and.returnValue(of(true));
        mockQuickBuyTransactionService.setBillingAddress.and.returnValue(
          of(true)
        );
        mockQuickBuyTransactionService.setDeliveryAddress.and.returnValue(
          of('addressId')
        );
        mockQuickBuyTransactionService.updateCartGuestUserEmail.and.returnValue(
          of(true)
        );
        mockQuickBuyTransactionService.getCurrentCartId.and.returnValue(
          of('cart-id')
        );

        if (callbacks.onPaymentAuthorized) {
          (
            callbacks.onPaymentAuthorized(paymentDataResponse) as Promise<any>
          ).then((result) => {
            const submitPaymentArgs =
              mockPaymentFacade.submitPayment.calls.mostRecent().args[0];

            expect(result).toBeDefined();
            expect(mockPaymentFacade.submitPayment).toHaveBeenCalled();
            expect(
              mockQuickBuyTransactionService.updateCartGuestUserEmail
            ).toHaveBeenCalledWith(mockEmail);

            expect(Object.values(submitPaymentArgs.callbacks).length).toBe(3);
            Object.values(submitPaymentArgs.callbacks).forEach((callback) => {
              expect(typeof callback).toBe('function');
            });
            expect(submitPaymentArgs.encryptedToken).toBe(encodedMockToken);
            expect(submitPaymentArgs.paymentMethod).toBe(
              OpfQuickBuyProviderType.GOOGLE_PAY
            );
            expect(submitPaymentArgs.cartId).toBe('cart-id');
            expect(result).toEqual({ transactionState: 'SUCCESS' });
            done();
          });
        }
      });
    });

    describe('onPaymentDataChanged', () => {
      it('should handle payment data changes', (done) => {
        const callbacks = service['handlePaymentCallbacks']();
        const intermediatePaymentData =
          {} as google.payments.api.IntermediatePaymentData;

        const selectedDeliveryMode = {
          code: 'code',
          deliveryCost: {
            currencyIso: 'US',
            formattedValue: '100.00',
            maxQuantity: 2,
            minQuantity: 1,
            priceType: PriceType.BUY,
            value: 100,
          },
          description: 'description',
          name: 'STANDARD DELIVERY',
        };

        mockQuickBuyTransactionService.getCurrentCartId.and.returnValue(
          of('cartId')
        );
        mockPaymentFacade.submitPayment.and.returnValue(of());
        mockQuickBuyTransactionService.setDeliveryAddress.and.returnValue(
          of('addressId')
        );
        mockQuickBuyTransactionService.setDeliveryMode.and.returnValue(
          of({
            code: 'code',
          })
        );
        mockQuickBuyTransactionService.getCurrentCart.and.returnValue(of({}));
        mockQuickBuyTransactionService.getSelectedDeliveryMode.and.returnValue(
          of(selectedDeliveryMode)
        );
        mockQuickBuyTransactionService.getSupportedDeliveryModes.and.returnValue(
          of([
            {
              code: 'code',
              deliveryCost: {
                currencyIso: 'US',
                formattedValue: '100.00',
                maxQuantity: 2,
                minQuantity: 1,
                priceType: PriceType.BUY,
                value: 100,
              },
              description: 'description',
              name: 'STANDARD DELIVERY',
            },
          ])
        );

        if (callbacks.onPaymentDataChanged) {
          (
            callbacks.onPaymentDataChanged(
              intermediatePaymentData
            ) as Promise<any>
          ).then((paymentDataRequestUpdate) => {
            expect(
              paymentDataRequestUpdate.newShippingOptionParameters
                .defaultSelectedOptionId
            ).toEqual(selectedDeliveryMode.code);
            expect(
              paymentDataRequestUpdate.newShippingOptionParameters
                .shippingOptions[0].id
            ).toEqual(selectedDeliveryMode.code);
            expect(
              paymentDataRequestUpdate.newShippingOptionParameters
                .shippingOptions[0].description
            ).toEqual(selectedDeliveryMode.description);
            expect(
              paymentDataRequestUpdate.newShippingOptionParameters
                .shippingOptions[0].label
            ).toEqual(selectedDeliveryMode.name);
            expect(paymentDataRequestUpdate).toBeDefined();
            expect(
              mockQuickBuyTransactionService.setDeliveryAddress
            ).toHaveBeenCalled();
            expect(
              mockQuickBuyTransactionService.setDeliveryMode
            ).toHaveBeenCalled();
            expect(
              mockQuickBuyTransactionService.getCurrentCart
            ).toHaveBeenCalled();
            expect(
              mockQuickBuyTransactionService.getSelectedDeliveryMode
            ).toHaveBeenCalledWith();

            done();
          });
        }
      });
    });
  });

  afterEach(() => {
    delete (window as any).google;

    TestBed.resetTestingModule();
  });

  describe('setAllowedPaymentMethodsConfig', () => {
    const mockActiveConfiguration: OpfActiveConfiguration = {
      merchantId: 'gateway-merchant-123',
      providerType: 'PAYMENT_GATEWAY',
    } as any;

    it('should use static card parameters when ucpEnabled is false', () => {
      const mockGooglePayConfig: OpfQuickBuyDigitalWallet = {
        provider: OpfQuickBuyProviderType.GOOGLE_PAY,
        enabled: true,
        googlePayGateway: 'test-gateway',
        ucpEnabled: false,
      };
      mockQuickBuyButtonsService.getQuickBuyProviderConfig.and.returnValue(
        mockGooglePayConfig
      );

      service['setAllowedPaymentMethodsConfig'](mockActiveConfiguration);

      const allowedMethods =
        service['googlePaymentRequest'].allowedPaymentMethods;
      expect(allowedMethods[0].parameters).toEqual(
        jasmine.objectContaining(
          defaultOpfQuickBuyConfig.providers!.googlePay.cardParameters as any
        )
      );
    });

    it('should use API card parameters when ucpEnabled is true', () => {
      const mockGooglePayConfig: OpfQuickBuyDigitalWallet = {
        provider: OpfQuickBuyProviderType.GOOGLE_PAY,
        enabled: true,
        googlePayGateway: 'test-gateway',
        ucpEnabled: true,
        allowedAuthMethods: ['PAN_ONLY'],
        allowedCardNetworks: ['VISA', 'MASTERCARD'],
        billingAddressRequired: true,
        billingAddressFormat: 'FULL',
      };
      mockQuickBuyButtonsService.getQuickBuyProviderConfig.and.returnValue(
        mockGooglePayConfig
      );

      service['setAllowedPaymentMethodsConfig'](mockActiveConfiguration);

      const params = service['googlePaymentRequest'].allowedPaymentMethods[0]
        .parameters as any;
      expect(params.allowedAuthMethods).toEqual(['PAN_ONLY']);
      expect(params.allowedCardNetworks).toEqual(['VISA', 'MASTERCARD']);
      expect(params.billingAddressRequired).toBe(true);
      expect(params.billingAddressParameters).toEqual({ format: 'FULL' });
    });

    it('should use activeConfiguration.merchantId as gatewayMerchantId when ucpEnabled is false', () => {
      const mockGooglePayConfig: OpfQuickBuyDigitalWallet = {
        provider: OpfQuickBuyProviderType.GOOGLE_PAY,
        enabled: true,
        googlePayGateway: 'adyen',
        ucpEnabled: false,
      };
      mockQuickBuyButtonsService.getQuickBuyProviderConfig.and.returnValue(
        mockGooglePayConfig
      );

      service['setAllowedPaymentMethodsConfig'](mockActiveConfiguration);

      const tokenSpec =
        service['googlePaymentRequest'].allowedPaymentMethods[0]
          .tokenizationSpecification;
      expect(tokenSpec.parameters['gatewayMerchantId']).toBe(
        'gateway-merchant-123'
      );
    });

    it('should use googlePayConfig.gatewayMerchantId as gatewayMerchantId when ucpEnabled is true', () => {
      const mockGooglePayConfig: OpfQuickBuyDigitalWallet = {
        provider: OpfQuickBuyProviderType.GOOGLE_PAY,
        enabled: true,
        googlePayGateway: 'adyen',
        ucpEnabled: true,
        gatewayMerchantId: 'ucp-psp-merchant',
      };
      mockQuickBuyButtonsService.getQuickBuyProviderConfig.and.returnValue(
        mockGooglePayConfig
      );

      service['setAllowedPaymentMethodsConfig'](mockActiveConfiguration);

      const tokenSpec =
        service['googlePaymentRequest'].allowedPaymentMethods[0]
          .tokenizationSpecification;
      expect(tokenSpec.parameters['gatewayMerchantId']).toBe(
        'ucp-psp-merchant'
      );
    });

    it('should fall back to activeConfiguration.merchantId when ucpEnabled is true but gatewayMerchantId is absent', () => {
      const mockGooglePayConfig: OpfQuickBuyDigitalWallet = {
        provider: OpfQuickBuyProviderType.GOOGLE_PAY,
        enabled: true,
        googlePayGateway: 'adyen',
        ucpEnabled: true,
      };
      mockQuickBuyButtonsService.getQuickBuyProviderConfig.and.returnValue(
        mockGooglePayConfig
      );

      service['setAllowedPaymentMethodsConfig'](mockActiveConfiguration);

      const tokenSpec =
        service['googlePaymentRequest'].allowedPaymentMethods[0]
          .tokenizationSpecification;
      expect(tokenSpec.parameters['gatewayMerchantId']).toBe(
        'gateway-merchant-123'
      );
    });
  });

  describe('applyUcpSettings', () => {
    it('should update environment from UCP config', () => {
      const googlePayConfig: OpfQuickBuyDigitalWallet = {
        environment: 'PRODUCTION',
      };

      service['applyUcpSettings'](googlePayConfig);

      expect(service['googlePaymentClientOptions'].environment).toBe(
        'PRODUCTION'
      );
    });

    it('should update apiVersion and apiVersionMinor from UCP config', () => {
      const googlePayConfig: OpfQuickBuyDigitalWallet = {
        apiVersion: 2,
        apiVersionMinor: 0,
      };

      service['applyUcpSettings'](googlePayConfig);

      expect(service['googlePaymentRequest'].apiVersion).toBe(2);
      expect(service['googlePaymentRequest'].apiVersionMinor).toBe(0);
      expect(service['initialGooglePaymentRequest'].apiVersion).toBe(2);
      expect(service['initialGooglePaymentRequest'].apiVersionMinor).toBe(0);
    });

    it('should update merchantInfo.merchantId from UCP config', () => {
      const googlePayConfig: OpfQuickBuyDigitalWallet = {
        merchantId: 'google-issued-merchant-id',
      };

      service['applyUcpSettings'](googlePayConfig);

      expect(service['googlePaymentRequest'].merchantInfo.merchantId).toBe(
        'google-issued-merchant-id'
      );
      expect(
        service['initialGooglePaymentRequest'].merchantInfo.merchantId
      ).toBe('google-issued-merchant-id');
    });

    it('should update emailRequired, shippingAddressRequired, shippingOptionRequired from UCP config', () => {
      const googlePayConfig: OpfQuickBuyDigitalWallet = {
        emailRequired: true,
        shippingAddressRequired: true,
        shippingOptionRequired: true,
      };

      service['applyUcpSettings'](googlePayConfig);

      expect(service['googlePaymentRequest'].emailRequired).toBe(true);
      expect(service['googlePaymentRequest'].shippingAddressRequired).toBe(
        true
      );
      expect(service['googlePaymentRequest'].shippingOptionRequired).toBe(true);
    });

    it('should update shippingAddressParameters.phoneNumberRequired from UCP config', () => {
      const googlePayConfig: OpfQuickBuyDigitalWallet = {
        shippingAddressPhoneNumberRequired: true,
      };

      service['applyUcpSettings'](googlePayConfig);

      expect(
        service['googlePaymentRequest'].shippingAddressParameters
          ?.phoneNumberRequired
      ).toBe(true);
    });

    it('should not update environment when not provided in UCP config', () => {
      const originalEnvironment =
        service['googlePaymentClientOptions'].environment;
      const googlePayConfig: OpfQuickBuyDigitalWallet = {
        apiVersion: 2,
      };

      service['applyUcpSettings'](googlePayConfig);

      expect(service['googlePaymentClientOptions'].environment).toBe(
        originalEnvironment
      );
    });
  });

  describe('buildUcpCardParameters', () => {
    it('should build card parameters from UCP config', () => {
      const googlePayConfig: OpfQuickBuyDigitalWallet = {
        allowedAuthMethods: ['PAN_ONLY', 'CRYPTOGRAM_3DS'],
        allowedCardNetworks: ['VISA', 'MASTERCARD', 'AMEX'],
        billingAddressRequired: true,
        billingAddressFormat: 'FULL',
        billingAddressPhoneNumberRequired: true,
      };

      const result = service['buildUcpCardParameters'](googlePayConfig);

      expect(result.allowedAuthMethods).toEqual(['PAN_ONLY', 'CRYPTOGRAM_3DS']);
      expect(result.allowedCardNetworks).toEqual([
        'VISA',
        'MASTERCARD',
        'AMEX',
      ]);
      expect(result.billingAddressRequired).toBe(true);
      expect(result.billingAddressParameters).toEqual({
        format: 'FULL',
        phoneNumberRequired: true,
      });
    });

    it('should fall back to static config values when UCP fields are absent', () => {
      const googlePayConfig: OpfQuickBuyDigitalWallet = {
        ucpEnabled: true,
      };
      const staticCardParams =
        defaultOpfQuickBuyConfig.providers!.googlePay.cardParameters!;

      const result = service['buildUcpCardParameters'](googlePayConfig);

      expect(result.allowedAuthMethods).toEqual(
        staticCardParams.allowedAuthMethods
      );
      expect(result.allowedCardNetworks).toEqual(
        staticCardParams.allowedCardNetworks
      );
    });

    it('should fall back to static config allowedCardNetworks when API returns empty array', () => {
      const googlePayConfig: OpfQuickBuyDigitalWallet = {
        allowedCardNetworks: [],
        allowedAuthMethods: ['PAN_ONLY', 'CRYPTOGRAM_3DS'],
      };
      const staticCardParams =
        defaultOpfQuickBuyConfig.providers!.googlePay.cardParameters!;

      const result = service['buildUcpCardParameters'](googlePayConfig);

      expect(result.allowedCardNetworks).toEqual(
        staticCardParams.allowedCardNetworks
      );
    });

    it('should not set billingAddressParameters when neither format nor phoneNumberRequired is provided', () => {
      const googlePayConfig: OpfQuickBuyDigitalWallet = {
        allowedAuthMethods: ['PAN_ONLY'],
        allowedCardNetworks: ['VISA'],
      };

      service['defaultGooglePayCardParameters'] = {
        allowedAuthMethods: ['PAN_ONLY'],
        allowedCardNetworks: ['VISA'],
      };

      const result = service['buildUcpCardParameters'](googlePayConfig);

      expect(result.billingAddressParameters).toBeUndefined();
    });
  });
});
