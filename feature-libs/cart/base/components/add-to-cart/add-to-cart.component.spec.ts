import { Component, DebugElement, input } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import {
  ActiveCartFacade,
  Cart,
  CartItemQuantityService,
  CartUiEventAddToCart,
  OrderEntry,
} from '@spartacus/cart/base/root';
import {
  CmsAddToCartComponent,
  CxDatePipe,
  EventService,
  I18nTestingModule,
  MockDatePipe,
  MockTranslatePipe,
  Product,
  ProductAvailabilityAdapter,
  ProductCatalogService,
  ProductTypes,
  TranslatePipe,
} from '@spartacus/core';
import {
  CmsComponentData,
  CurrentProductService,
  ItemCounterComponent,
  OutletModule,
  ProductListItemContext,
  SpinnerModule,
} from '@spartacus/storefront';
import { BehaviorSubject, EMPTY, Observable, of } from 'rxjs';
import { AddToCartComponent } from './add-to-cart.component';

const config$ = new BehaviorSubject<CmsAddToCartComponent>({
  inventoryDisplay: false,
});

const toggleInventoryDisplay = <CmsComponentData<any>>{
  data$: config$.asObservable(),
};

const productCode = '1234';

const mockProduct: Product = {
  name: 'mockProduct',
  code: 'code1',
  price: { value: 10, formattedValue: '$10.00' },
  stock: {
    stockLevel: 333,
    stockLevelStatus: 'inStock',
  },
};

const mockProduct2: Product = {
  name: 'mockProduct2',
  code: 'code2',
  stock: { stockLevelStatus: 'inStock' },
};

const mockProduct3: Product = {
  name: 'mockProduct',
  code: 'code1',
  stock: {
    isValueRounded: true,
    stockLevel: 10,
    stockLevelStatus: 'inStock',
  },
};

const mockProduct4: Product = {
  name: 'mockProduct',
  code: 'code1',
  productTypes: ProductTypes.PHYSICAL,
};

const mockNoStockProduct: Product = {
  name: 'mockProduct',
  code: 'code1',
  stock: { stockLevel: 0, stockLevelStatus: 'outOfStock' },
};

const mockSavedCart: Cart = {
  code: 'cartId',
  entries: [{ product: { code: productCode }, quantity: 7 }],
};

class MockProductListItemContext implements Partial<ProductListItemContext> {
  product$ = of(mockProduct);
}

class MockActiveCartService {
  addEntry(
    _productCode: string,
    _quantity: number,
    _pickupStore?: string
  ): void {}
  getEntry(_productCode: string): Observable<OrderEntry> {
    return EMPTY;
  }
  isStable(): Observable<boolean> {
    return EMPTY;
  }
  getActive(): Observable<Cart> {
    return EMPTY;
  }
  getEntries(): Observable<OrderEntry[]> {
    return of([]);
  }
  getLastEntry(_productCode: string): Observable<OrderEntry> {
    return EMPTY;
  }
}

class MockCurrentProductService {
  getProduct(): Observable<Product> {
    return EMPTY;
  }
}

class MockProductAvailabilityAdapter {}

@Component({
  template: '',
  selector: 'cx-item-counter',
  imports: [
    SpinnerModule,
    I18nTestingModule,
    ReactiveFormsModule,
    OutletModule,
  ],
})
class MockItemCounterComponent {
  readonly min = input(undefined);
  readonly max = input(undefined);
  readonly step = input(undefined);
  readonly control = input(undefined);
}

class MockEventService implements Partial<EventService> {
  dispatch<T extends object>(_event: T): void {}
}

const mockProductCatalogService = {
  isProductInCatalog: (_product?: Product) => false,
};

describe('AddToCartComponent', () => {
  let addToCartComponent: AddToCartComponent;
  let fixture: ComponentFixture<AddToCartComponent>;
  let activeCartFacade: ActiveCartFacade;
  let currentProductService: CurrentProductService;
  let el: DebugElement;
  let eventService: EventService;

  const mockCartEntry: OrderEntry = { entryNumber: 7 };

  function configureTestingModule(): TestBed {
    return TestBed.configureTestingModule({
      imports: [
        SpinnerModule,
        ReactiveFormsModule,
        OutletModule,
        AddToCartComponent,
      ],
      providers: [
        { provide: ActiveCartFacade, useClass: MockActiveCartService },
        {
          provide: CurrentProductService,
          useClass: MockCurrentProductService,
        },
        {
          provide: CmsComponentData,
          useValue: toggleInventoryDisplay,
        },
        {
          provide: ProductListItemContext,
          useValue: undefined,
        },
        { provide: EventService, useClass: MockEventService },
        {
          provide: ProductAvailabilityAdapter,
          useClass: MockProductAvailabilityAdapter,
        },
        {
          provide: ProductCatalogService,
          useValue: mockProductCatalogService,
        },
      ],
    }).overrideComponent(AddToCartComponent, {
      remove: {
        imports: [TranslatePipe, CxDatePipe, ItemCounterComponent],
      },
      add: {
        imports: [MockTranslatePipe, MockDatePipe, MockItemCounterComponent],
      },
    });
  }

  function stubSeviceAndCreateComponent() {
    fixture = TestBed.createComponent(AddToCartComponent);
    addToCartComponent = fixture.componentInstance;
    activeCartFacade = TestBed.inject(ActiveCartFacade);
    currentProductService = TestBed.inject(CurrentProductService);
    el = fixture.debugElement;
    eventService = TestBed.inject(EventService);

    config$.next({
      inventoryDisplay: false,
    });

    fixture.detectChanges();
  }

  function getTextFromAddToCartButton(): string {
    return getButton().query(By.css('span')).nativeElement.textContent?.trim();
  }

  function getButton(): DebugElement {
    return el.query(By.css('button'));
  }

  function getItemCounter(): DebugElement {
    return el.query(By.css('cx-item-counter'));
  }

  describe('without ProductListItemContext', () => {
    beforeEach(() => {
      configureTestingModule();
      stubSeviceAndCreateComponent();
    });

    it('should be created', () => {
      expect(addToCartComponent).toBeTruthy();
    });

    describe('Product code provided', () => {
      it('should call ngOnInit()', () => {
        addToCartComponent.productCode = productCode;
        addToCartComponent.ngOnInit();
        expect(addToCartComponent.hasStock).toBe(true);
        expect(addToCartComponent.quantity).toBe(1);
      });

      it('should load entry by product code from currentProductService', () => {
        vi.spyOn(currentProductService, 'getProduct').mockReturnValue(
          of(mockProduct)
        );
        addToCartComponent.ngOnInit();
        expect(addToCartComponent.productCode).toEqual(mockProduct.code);
        expect(addToCartComponent.maxQuantity).toEqual(
          mockProduct.stock.stockLevel
        );
        expect(addToCartComponent.hasStock).toEqual(true);
      });

      it('should not have stock based on current product', () => {
        vi.spyOn(currentProductService, 'getProduct').mockReturnValue(
          of({
            stock: { stockLevelStatus: 'outOfStock' },
          })
        );
        addToCartComponent.ngOnInit();
        expect(addToCartComponent.hasStock).toEqual(false);
      });

      it('(not supported anymore) should always have stock based when productcode is passed', () => {
        addToCartComponent.productCode = '123';
        addToCartComponent.ngOnInit();
        expect(addToCartComponent.hasStock).toEqual(true);
      });
    });

    describe('Cart and order entry actions', () => {
      it('should render and activate the action for an entry product without a price', () => {
        addToCartComponent.product = {
          code: productCode,
          stock: { stockLevelStatus: 'inStock', stockLevel: 5 },
        };
        fixture.componentRef.setInput('options', { displayAddToCart: true });
        vi.spyOn(addToCartComponent, 'addToCart').mockImplementation(() => {});

        addToCartComponent.ngOnInit();
        addToCartComponent.unavailable = false;
        fixture.detectChanges();

        expect(getButton()).not.toBeNull();
        getButton().nativeElement.click();
        expect(addToCartComponent.addToCart).toHaveBeenCalled();
      });

      it('should hide the entry action when the product is explicitly not purchasable', () => {
        addToCartComponent.product = {
          code: productCode,
          stock: { stockLevelStatus: 'inStock', stockLevel: 5 },
          purchasable: false,
        };
        fixture.componentRef.setInput('options', { displayAddToCart: true });

        addToCartComponent.ngOnInit();
        fixture.detectChanges();

        expect(getButton()).toBeNull();
      });
    });

    describe('Product from page', () => {
      it('should reset counter value when changing product', () => {
        const currentProduct = new BehaviorSubject<Product>(mockProduct);

        //Product 1
        vi.spyOn(currentProductService, 'getProduct').mockReturnValue(
          currentProduct
        );
        addToCartComponent.ngOnInit();
        expect(addToCartComponent.productCode).toEqual(mockProduct.code);
        addToCartComponent.quantity = 5;
        addToCartComponent.addToCartForm.controls['quantity'].setValue(5);

        //Product 2
        currentProduct.next(mockProduct2);
        expect(addToCartComponent.productCode).toEqual(mockProduct2.code);
        //Quantity is expected to be reset to 1 since it is a new product page
        expect(addToCartComponent.quantity).toEqual(1);
        expect(addToCartComponent.addToCartForm.get('quantity')?.value).toEqual(
          1
        );
      });

      it('should disable input when the product has no stock', () => {
        vi.spyOn(currentProductService, 'getProduct').mockReturnValue(
          of(mockNoStockProduct)
        );
        addToCartComponent.ngOnInit();
        expect(addToCartComponent.productCode).toEqual(mockProduct.code);
        expect(addToCartComponent.maxQuantity).toBe(undefined);
        expect(addToCartComponent.hasStock).toEqual(false);
      });

      it('unavailable should be true if product is not in catalog', () => {
        addToCartComponent.product = mockProduct;
        addToCartComponent.ngOnInit();
        expect(addToCartComponent.unavailable).toBeTruthy();
      });
    });

    it('should call addToCart()', () => {
      addToCartComponent.productCode = productCode;
      addToCartComponent.ngOnInit();
      vi.spyOn(activeCartFacade, 'addEntry');
      vi.spyOn(activeCartFacade, 'getEntries').mockReturnValue(
        of([mockCartEntry])
      );
      vi.spyOn(activeCartFacade, 'isStable').mockReturnValue(of(true));
      addToCartComponent.quantity = 1;

      addToCartComponent.addToCart();
      expect(activeCartFacade.addEntry).toHaveBeenCalledWith(
        productCode,
        1,
        undefined
      );
    });

    describe('addToCart ', () => {
      const mockProductCode = 'pcode';
      it('should return if item qty is 0', () => {
        addToCartComponent.addToCartForm.get('quantity')?.setValue(0);
        addToCartComponent.productCode = mockProductCode;
        vi.spyOn(activeCartFacade, 'addEntry').mockImplementation(() => {});
        addToCartComponent.addToCart();
        expect(activeCartFacade.addEntry).not.toHaveBeenCalled();
      });
      it('should add item to cart via ActiveCartFacade', () => {
        addToCartComponent.addToCartForm.get('quantity')?.setValue(1);
        addToCartComponent.productCode = mockProductCode;
        vi.spyOn(activeCartFacade, 'addEntry').mockImplementation(() => {});
        addToCartComponent.addToCart();
        expect(activeCartFacade.addEntry).toHaveBeenCalledWith(
          mockProductCode,
          1,
          undefined
        );
      });
      it('should add pickup item to cart', () => {
        addToCartComponent.addToCartForm.get('quantity')?.setValue(1);
        addToCartComponent.productCode = mockProductCode;
        fixture.componentRef.setInput('pickupStore', 'testStore');
        vi.spyOn(activeCartFacade, 'addEntry').mockImplementation(() => {});
        addToCartComponent.addToCart();
        expect(activeCartFacade.addEntry).toHaveBeenCalledWith(
          mockProductCode,
          1,
          'testStore'
        );
      });
      it('should dispatch the add to cart UI event', () => {
        vi.spyOn(activeCartFacade, 'getEntries').mockReturnValue(
          of([{}, {}] as OrderEntry[])
        );
        vi.spyOn(eventService, 'dispatch');

        addToCartComponent.addToCartForm.get('quantity')?.setValue(1);
        addToCartComponent.productCode = mockProductCode;
        const uiEvent: CartUiEventAddToCart = new CartUiEventAddToCart();
        uiEvent.productCode = mockProductCode;
        uiEvent.numberOfEntriesBeforeAdd = 2;
        uiEvent.quantity = 1;
        vi.spyOn(
          addToCartComponent as any,
          'createCartUiEventAddToCart'
        ).mockReturnValue(uiEvent);

        addToCartComponent.addToCart();

        expect(eventService.dispatch).toHaveBeenCalledWith(uiEvent);
      });
    });

    describe('Saved cart', () => {
      it('should add to cart with correct quantity', () => {
        addToCartComponent.productCode = productCode;
        fixture.componentRef.setInput('savedCart', mockSavedCart);
        fixture.componentRef.setInput('showQuantity', false);
        addToCartComponent.ngOnInit();
        vi.spyOn(activeCartFacade, 'addEntry');
        vi.spyOn(activeCartFacade, 'getEntries').mockReturnValue(
          of([mockCartEntry])
        );
        vi.spyOn(activeCartFacade, 'isStable').mockReturnValue(of(true));

        addToCartComponent.addToCart();
        expect(activeCartFacade.addEntry).toHaveBeenCalledWith(
          productCode,
          7,
          undefined
        );
      });
    });

    describe('UI', () => {
      it('should show addToCart button with productCode input', () => {
        addToCartComponent.productCode = productCode;
        addToCartComponent.ngOnInit();
        fixture.detectChanges();
        expect(el.query(By.css('button')).nativeElement).toBeDefined();
      });

      it('should hide addToCart button with productCode input', () => {
        addToCartComponent.productCode = null;
        addToCartComponent.ngOnInit();
        fixture.detectChanges();
        expect(el.query(By.css('button'))).toBeNull();
      });

      it('should show addToCart button', () => {
        addToCartComponent.productCode = productCode;
        addToCartComponent.ngOnInit();
        fixture.detectChanges();

        expect(getTextFromAddToCartButton()).toEqual('addToCart.addToCart');
      });

      it('should disable addToCart button if unavailable is set to true', () => {
        addToCartComponent.productCode = productCode;
        addToCartComponent.unavailable = true;
        addToCartComponent.ngOnInit();
        fixture.detectChanges();

        expect(getButton().nativeElement.disabled).toEqual(true);
      });

      it('should use the provided string for add to cart button', () => {
        addToCartComponent.productCode = productCode;
        fixture.componentRef.setInput('options', {
          addToCartString: 'add to active cart',
        });
        addToCartComponent.ngOnInit();
        fixture.detectChanges();

        expect(getTextFromAddToCartButton()).toEqual('add to active cart');
      });

      it('should display add to cart if the string is not provided', () => {
        addToCartComponent.productCode = productCode;
        fixture.componentRef.setInput('options', {
          addToCartString: undefined,
        });
        addToCartComponent.ngOnInit();
        fixture.detectChanges();

        expect(getTextFromAddToCartButton()).toEqual('addToCart.addToCart');
      });

      it('should display unavailable string if unavailable property is set to true', () => {
        addToCartComponent.productCode = productCode;
        fixture.componentRef.setInput('options', {
          addToCartString: 'add to active cart',
        });
        addToCartComponent.unavailable = true;
        addToCartComponent.ngOnInit();
        fixture.detectChanges();

        expect(getTextFromAddToCartButton()).toEqual('addToCart.unavailable');
      });

      it('should not show any button if the product is not in stock', () => {
        addToCartComponent.productCode = productCode;
        addToCartComponent.ngOnInit();
        addToCartComponent.hasStock = false;
        fixture.detectChanges();

        expect(getButton()).toBeFalsy();
      });

      it('should show the addToCart button for currentProduct', () => {
        addToCartComponent.productCode = null;
        vi.spyOn(currentProductService, 'getProduct').mockReturnValue(
          of(mockProduct)
        );
        addToCartComponent.ngOnInit();
        fixture.detectChanges();
        expect(el.query(By.css('button')).nativeElement).toBeDefined();
      });
      it('should hide the addToCart button for currentProduct', () => {
        addToCartComponent.productCode = null;
        vi.spyOn(currentProductService, 'getProduct').mockReturnValue(
          of(mockNoStockProduct)
        );
        addToCartComponent.ngOnInit();
        fixture.detectChanges();
        expect(el.query(By.css('button'))).toBeNull();
      });

      describe('isPurchasable', () => {
        it('should hide the button when product has no price', () => {
          addToCartComponent.productCode = null;
          vi.spyOn(currentProductService, 'getProduct').mockReturnValue(
            of({
              code: 'code1',
              stock: { stockLevelStatus: 'inStock', stockLevel: 10 },
            })
          );
          addToCartComponent.ngOnInit();
          fixture.detectChanges();

          expect(getButton()).toBeNull();
        });

        it('should hide the button when product.purchasable is false', () => {
          addToCartComponent.productCode = null;
          vi.spyOn(currentProductService, 'getProduct').mockReturnValue(
            of({
              code: 'code1',
              price: { value: 10, formattedValue: '$10.00' },
              stock: { stockLevelStatus: 'inStock', stockLevel: 10 },
              purchasable: false,
            })
          );
          addToCartComponent.ngOnInit();
          fixture.detectChanges();

          expect(getButton()).toBeNull();
        });

        it('should show the button when product has price and purchasable is not set', () => {
          addToCartComponent.productCode = null;
          vi.spyOn(currentProductService, 'getProduct').mockReturnValue(
            of({
              code: 'code1',
              price: { value: 10, formattedValue: '$10.00' },
              stock: { stockLevelStatus: 'inStock', stockLevel: 10 },
            })
          );
          addToCartComponent.ngOnInit();
          fixture.detectChanges();

          expect(getButton()).not.toBeNull();
        });

        it('should hide the item counter when product has no price', () => {
          addToCartComponent.productCode = null;
          vi.spyOn(currentProductService, 'getProduct').mockReturnValue(
            of({
              code: 'code1',
              stock: { stockLevelStatus: 'inStock', stockLevel: 10 },
            })
          );
          addToCartComponent.ngOnInit();
          fixture.detectChanges();

          expect(getItemCounter()).toBeNull();
        });

        it('should hide the item counter when product.purchasable is false', () => {
          addToCartComponent.productCode = null;
          vi.spyOn(currentProductService, 'getProduct').mockReturnValue(
            of({
              code: 'code1',
              price: { value: 10, formattedValue: '$10.00' },
              stock: { stockLevelStatus: 'inStock', stockLevel: 10 },
              purchasable: false,
            })
          );
          addToCartComponent.ngOnInit();
          fixture.detectChanges();

          expect(getItemCounter()).toBeNull();
        });

        it('should show the item counter when product has price and is purchasable', () => {
          addToCartComponent.productCode = null;
          vi.spyOn(currentProductService, 'getProduct').mockReturnValue(
            of({
              code: 'code1',
              price: { value: 10, formattedValue: '$10.00' },
              stock: { stockLevelStatus: 'inStock', stockLevel: 10 },
            })
          );
          addToCartComponent.ngOnInit();
          fixture.detectChanges();

          expect(getItemCounter()).not.toBeNull();
        });
      });
    });

    it('should hide quantity if showQuantity is set to false', () => {
      fixture.componentRef.setInput('showQuantity', false);
      fixture.detectChanges();
      const quantityEl = el.query(By.css('.quantity'));
      expect(quantityEl).toBeNull();
    });

    describe('Inventory Display test', () => {
      it('should display inventory quantity when enabled', () => {
        vi.spyOn(currentProductService, 'getProduct').mockReturnValue(
          of(mockProduct)
        );

        config$.next({
          inventoryDisplay: true,
        });

        addToCartComponent.ngOnInit();
        fixture.detectChanges();

        expect(
          el.query(By.css('.info')).nativeElement.textContent?.trim()
        ).toEqual(mockProduct.stock?.stockLevel + ' addToCart.inStock');
      });

      it('should NOT display inventory when disabled', () => {
        vi.spyOn(currentProductService, 'getProduct').mockReturnValue(
          of(mockProduct)
        );

        addToCartComponent.ngOnInit();
        fixture.detectChanges();

        expect(
          el.query(By.css('.info')).nativeElement.textContent?.trim()
        ).toEqual('addToCart.inStock');
      });

      it('should display out of stock inventory when enabled and out of stock', () => {
        vi.spyOn(currentProductService, 'getProduct').mockReturnValue(
          of(mockNoStockProduct)
        );

        config$.next({
          inventoryDisplay: true,
        });

        addToCartComponent.ngOnInit();
        fixture.detectChanges();

        expect(
          el.query(By.css('.info')).nativeElement.textContent?.trim()
        ).toEqual('addToCart.outOfStock');
      });

      it('should display out of stock when inventory display disabled', () => {
        vi.spyOn(currentProductService, 'getProduct').mockReturnValue(
          of(mockNoStockProduct)
        );

        addToCartComponent.ngOnInit();
        fixture.detectChanges();

        expect(
          el.query(By.css('.info')).nativeElement.textContent?.trim()
        ).toEqual('addToCart.outOfStock');
      });

      it('should display `In Stock` when product forced in stock status and inventory display enabled', () => {
        vi.spyOn(currentProductService, 'getProduct').mockReturnValue(
          of(mockProduct2)
        );

        config$.next({
          inventoryDisplay: true,
        });

        addToCartComponent.ngOnInit();
        fixture.detectChanges();

        expect(
          el.query(By.css('.info')).nativeElement.textContent?.trim()
        ).toEqual('addToCart.inStock');
      });

      it('should display `+` when product stock level threshold applied when inventory display enabled', () => {
        vi.spyOn(currentProductService, 'getProduct').mockReturnValue(
          of(mockProduct3)
        );

        config$.next({
          inventoryDisplay: true,
        });

        addToCartComponent.ngOnInit();
        fixture.detectChanges();

        expect(
          el.query(By.css('.info')).nativeElement.textContent?.trim()
        ).toEqual(mockProduct3.stock?.stockLevel + '+ addToCart.inStock');
      });

      it('should return max quantity as string in getInventory()', () => {
        vi.spyOn(currentProductService, 'getProduct').mockReturnValue(
          of(mockProduct)
        );

        config$.next({
          inventoryDisplay: true,
        });

        addToCartComponent.ngOnInit();
        fixture.detectChanges();

        const obtained: string = addToCartComponent.getInventory();
        expect(obtained).toEqual(mockProduct.stock?.stockLevel + '');
      });

      it('should return empty string in getInventory() when out of stock', () => {
        vi.spyOn(currentProductService, 'getProduct').mockReturnValue(
          of(mockNoStockProduct)
        );

        addToCartComponent.ngOnInit();
        fixture.detectChanges();

        const obtained: string = addToCartComponent.getInventory();
        expect(obtained).toEqual('');
      });

      it('should return empty string in getInventory() when force InStock', () => {
        vi.spyOn(currentProductService, 'getProduct').mockReturnValue(
          of(mockProduct2)
        );

        addToCartComponent.ngOnInit();
        fixture.detectChanges();

        const obtained: string = addToCartComponent.getInventory();
        expect(obtained).toEqual('');
      });

      it('should return threshold value with + in getInventory()', () => {
        vi.spyOn(currentProductService, 'getProduct').mockReturnValue(
          of(mockProduct3)
        );

        config$.next({
          inventoryDisplay: true,
        });

        addToCartComponent.ngOnInit();
        fixture.detectChanges();

        const obtained: string = addToCartComponent.getInventory();
        expect(obtained).toEqual(mockProduct3.stock?.stockLevel + '+');
      });

      it('should return empty string for subscription products in getInventory()', () => {
        vi.spyOn(currentProductService, 'getProduct').mockReturnValue(
          of(mockProduct4)
        );

        config$.next({
          inventoryDisplay: true,
        });

        addToCartComponent.ngOnInit();
        fixture.detectChanges();

        const obtained: string = addToCartComponent.getInventory();
        expect(obtained).toEqual('');
      });
    });

    describe('subscribeToQuantityChanges', () => {
      let cartItemQuantityService: CartItemQuantityService;

      beforeEach(() => {
        cartItemQuantityService = TestBed.inject(CartItemQuantityService);
      });

      it('should call setQuantity with initial form value on init', () => {
        vi.spyOn(cartItemQuantityService, 'setQuantity');
        addToCartComponent.addToCartForm.get('quantity')?.setValue(3);

        addToCartComponent['subscribeToQuantityChanges']();

        expect(cartItemQuantityService.setQuantity).toHaveBeenCalledWith(3);
      });

      it('should call setQuantity when quantity form control value changes', () => {
        vi.spyOn(cartItemQuantityService, 'setQuantity');
        addToCartComponent['subscribeToQuantityChanges']();

        addToCartComponent.addToCartForm.get('quantity')?.setValue(5);

        expect(cartItemQuantityService.setQuantity).toHaveBeenCalledWith(5);
      });

      it('should fall back to 1 when quantity value is null', () => {
        vi.spyOn(cartItemQuantityService, 'setQuantity');
        addToCartComponent.addToCartForm.get('quantity')?.setValue(null);

        addToCartComponent['subscribeToQuantityChanges']();

        expect(cartItemQuantityService.setQuantity).toHaveBeenCalledWith(1);
      });
    });
  });

  describe('with ProductListItemContext', () => {
    it('should get product from ProductListItemContext', () => {
      configureTestingModule().overrideProvider(ProductListItemContext, {
        useValue: new MockProductListItemContext(),
      });
      TestBed.compileComponents();
      stubSeviceAndCreateComponent();

      vi.spyOn(currentProductService, 'getProduct').mockReturnValue(
        of(mockProduct)
      );
      addToCartComponent.productCode = undefined;
      addToCartComponent.ngOnInit();

      expect(currentProductService.getProduct).not.toHaveBeenCalled();
    });
  });
  describe('createCartUiEventAddToCart', () => {
    beforeEach(() => {
      configureTestingModule();
      stubSeviceAndCreateComponent();
    });
    it('should create even from provided arguments', () => {
      const newEvent = addToCartComponent['createCartUiEventAddToCart'](
        productCode,
        1,
        2
      );
      expect(newEvent.productCode).toEqual(productCode);
      expect(newEvent.quantity).toEqual(1);
      expect(newEvent.numberOfEntriesBeforeAdd).toEqual(2);
    });
  });
});
