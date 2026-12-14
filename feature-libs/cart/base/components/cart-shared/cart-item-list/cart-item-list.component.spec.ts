import { Component, input } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule, UntypedFormGroup } from '@angular/forms';
import {
  ActiveCartFacade,
  CartItemComponentOptions,
  CartModification,
  CartType,
  CartValidationFacade,
  ConsignmentEntry,
  MultiCartFacade,
  OrderEntry,
  PromotionLocation,
  SelectiveCartFacade,
} from '@spartacus/cart/base/root';
import {
  CartConfigService,
  CartItemValidationService,
  CartValidationStateService,
} from '@spartacus/cart/base/core';
import {
  CxDatePipe,
  FeatureToggles,
  I18nTestingModule,
  MockDatePipe,
  MockTranslatePipe,
  Product,
  ProductCatalogService,
  TranslatePipe,
  UserIdService,
} from '@spartacus/core';
import { OutletContextData, PromotionsModule } from '@spartacus/storefront';
import { provideMockFeatureToggles } from '@spartacus/core/testing/mock-feature-toggles';
import { firstValueFrom, Observable, ReplaySubject, Subject, of } from 'rxjs';
import { CartItemListRowComponent } from '../cart-item-list-row';
import { CartItemComponent } from '../cart-item/cart-item.component';
import { CartItemListComponent } from './cart-item-list.component';

class MockActiveCartService {
  updateEntry() {}
  removeEntry() {}
}

class MockUserIdService implements Partial<UserIdService> {
  getUserId(): Observable<string> {
    return of(mockUserId);
  }
}

class MockMultiCartService implements Partial<MultiCartFacade> {
  updateEntry(
    _userId: string,
    _cartId: string,
    _entryNumber: number,
    _quantity: number
  ): void {}

  removeEntry(_userId: string, _cartId: string, _entryNumber: number): void {}
}

const mockItem0 = {
  quantity: 1,
  entryNumber: 0,
  product: {
    code: 'PR0000',
  },
  updateable: true,
};
const mockItem1 = {
  quantity: 5,
  entryNumber: 1,
  product: {
    code: 'PR0001',
  },
  updateable: true,
};
const mockItems: OrderEntry[] = [mockItem0, mockItem1];

const nonUpdatableItem = {
  quantity: 1,
  entryNumber: 0,
  product: {
    code: 'PR0000',
  },
  updateable: false,
};

const mockConsignmentItems: ConsignmentEntry[] = [
  {
    quantity: 3,
    orderEntry: {
      quantity: 5,
      entryNumber: 1,
      product: {
        code: 'PR0000',
      },
    },
  },
];

const mockCartId = 'test-cart';
const mockUserId = 'test-user';

@Component({
  template: '',
  selector: '[cx-cart-item-list-row], cx-cart-item-list-row',
  imports: [ReactiveFormsModule, PromotionsModule, I18nTestingModule],
})
class MockCartItemComponent {
  readonly item = input(undefined);
  readonly readonly = input(undefined);
  readonly quantityControl = input(undefined);
  readonly promotionLocation = input<PromotionLocation>(
    PromotionLocation.ActiveCart
  );
  readonly options = input<CartItemComponentOptions>({
    isSaveForLater: false,
    optionalBtn: null,
  });
}

const mockContext = {
  readonly: true,
  hasHeader: true,
  options: { isSaveForLater: false },
  cartId: 'test',
  items: [mockItem0, mockItem1],
  promotionLocation: 'test',
  cartIsLoading: true,
};
const context$ = of(mockContext);

const mockFeatureToggles: FeatureToggles = {
  a11yPreventCartItemsFormRedundantRecreation: true,
};

const mockProductCatalogService = {
  isProductInCatalog: (_product?: Product) => true,
};

const validationResults$ = new ReplaySubject<CartModification[]>(1);
class MockCartValidationFacade implements Partial<CartValidationFacade> {
  getValidationResults() {
    return validationResults$.asObservable();
  }
  validateCart() {
    return of({ cartModifications: [] });
  }
}
class MockCartValidationStateService {
  updateValidationResultAndRoutingId = vi.fn();
}
class MockCartConfigService {
  isCartValidationEnabled = () => true;
}
const hasIssue$ = new ReplaySubject<boolean>(1);
class MockCartItemValidationService {
  enabled = true;
  isEnabled = () => this.enabled;
  hasValidationIssue$ = vi.fn(() => hasIssue$.asObservable());
}

describe('CartItemListComponent', () => {
  let component: CartItemListComponent;
  let fixture: ComponentFixture<CartItemListComponent>;
  let activeCartService: ActiveCartFacade;
  let multiCartService: MultiCartFacade;

  const mockSelectiveCartService = {
    removeEntry: vi.fn(),
    updateEntry: vi.fn(),
  };

  function configureTestingModule(): TestBed {
    return TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, PromotionsModule, CartItemListComponent],
      providers: [
        { provide: ActiveCartFacade, useClass: MockActiveCartService },
        { provide: SelectiveCartFacade, useValue: mockSelectiveCartService },
        { provide: MultiCartFacade, useClass: MockMultiCartService },
        { provide: UserIdService, useClass: MockUserIdService },
        provideMockFeatureToggles({ ...mockFeatureToggles }),
        {
          provide: CartValidationFacade,
          useClass: MockCartValidationFacade,
        },
        {
          provide: CartValidationStateService,
          useClass: MockCartValidationStateService,
        },
        {
          provide: CartConfigService,
          useClass: MockCartConfigService,
        },
        {
          provide: CartItemValidationService,
          useClass: MockCartItemValidationService,
        },
        {
          provide: ProductCatalogService,
          useValue: mockProductCatalogService,
        },
      ],
    }).overrideComponent(CartItemListComponent, {
      remove: {
        imports: [
          TranslatePipe,
          CxDatePipe,
          CartItemComponent,
          CartItemListRowComponent,
        ],
      },
      add: {
        imports: [MockTranslatePipe, MockDatePipe, MockCartItemComponent],
      },
    });
  }

  function stubServiceAndCreateComponent() {
    fixture = TestBed.createComponent(CartItemListComponent);
    activeCartService = TestBed.inject(ActiveCartFacade);
    multiCartService = TestBed.inject(MultiCartFacade);

    component = fixture.componentInstance;
    fixture.componentRef.setInput('items', [mockItem0, mockItem1]);
    fixture.componentRef.setInput('options', { isSaveForLater: false });

    vi.spyOn(activeCartService, 'updateEntry');
    vi.spyOn(multiCartService, 'updateEntry');
    vi.spyOn(multiCartService, 'removeEntry');

    fixture.detectChanges();
  }

  describe('Not use outlet with outlet context data', () => {
    beforeEach(() => {
      configureTestingModule();
      stubServiceAndCreateComponent();
    });

    it('should create', () => {
      expect(component).toBeTruthy();
    });

    describe('hasValidationIssue$', () => {
      it('should delegate to CartItemValidationService with the product code', async () => {
        const service = TestBed.inject(
          CartItemValidationService
        ) as unknown as MockCartItemValidationService;
        hasIssue$.next(true);

        const value = await firstValueFrom(
          component.hasValidationIssue$(mockItems[0])
        );

        expect(service.hasValidationIssue$).toHaveBeenCalledWith(
          mockItems[0].product.code
        );
        expect(value).toBe(true);
      });

      it('should emit false when the service reports no issue', async () => {
        hasIssue$.next(false);
        const value = await firstValueFrom(
          component.hasValidationIssue$(mockItems[1])
        );
        expect(value).toBe(false);
      });
    });

    describe('revalidateCart', () => {
      let validationStateService: MockCartValidationStateService;
      let validationFacade: CartValidationFacade;
      let itemValidationService: MockCartItemValidationService;

      beforeEach(() => {
        validationStateService = TestBed.inject(
          CartValidationStateService
        ) as unknown as MockCartValidationStateService;
        validationFacade = TestBed.inject(CartValidationFacade);
        itemValidationService = TestBed.inject(
          CartItemValidationService
        ) as unknown as MockCartItemValidationService;
      });

      it('should not validate when the feature is disabled', () => {
        itemValidationService.enabled = false;
        vi.spyOn(validationFacade, 'validateCart');
        validationStateService.updateValidationResultAndRoutingId.mockClear();

        component['revalidateCart']();

        expect(validationFacade.validateCart).not.toHaveBeenCalled();
        expect(
          validationStateService.updateValidationResultAndRoutingId
        ).not.toHaveBeenCalled();
      });

      it('should validate and publish results when enabled', () => {
        itemValidationService.enabled = true;
        const modifications = [{ statusCode: 'below_min_quantity' }];
        vi.spyOn(validationFacade, 'validateCart').mockReturnValue(
          of({ cartModifications: modifications })
        );

        component['revalidateCart']();

        expect(validationFacade.validateCart).toHaveBeenCalled();
        expect(
          validationStateService.updateValidationResultAndRoutingId
        ).toHaveBeenCalledWith(modifications);
      });

      it('should validate the cart on init when enabled and editable', () => {
        const editable = TestBed.createComponent(
          CartItemListComponent
        ).componentInstance;
        const facade = TestBed.inject(CartValidationFacade);
        vi.spyOn(facade, 'validateCart').mockReturnValue(
          of({ cartModifications: [] })
        );

        editable.ngOnInit();

        expect(facade.validateCart).toHaveBeenCalled();
      });

      it('should NOT validate on init for a read-only list', () => {
        const readonlyList = TestBed.createComponent(
          CartItemListComponent
        ).componentInstance;
        readonlyList.readonly.set(true);
        const facade = TestBed.inject(CartValidationFacade);
        vi.spyOn(facade, 'validateCart').mockReturnValue(
          of({ cartModifications: [] })
        );

        readonlyList.ngOnInit();

        expect(facade.validateCart).not.toHaveBeenCalled();
      });

      it('should NOT validate for a save-for-later list', () => {
        fixture.componentRef.setInput('options', { isSaveForLater: true });
        const facade = TestBed.inject(CartValidationFacade);
        vi.spyOn(facade, 'validateCart');

        component['revalidateCart']();

        expect(facade.validateCart).not.toHaveBeenCalled();
      });

      it('should NOT validate for a non-active (selective) cart list', () => {
        itemValidationService.enabled = true;
        fixture.componentRef.setInput('options', {
          cartType: CartType.SELECTIVE,
        });
        vi.spyOn(validationFacade, 'validateCart');

        component['revalidateCart']();

        expect(validationFacade.validateCart).not.toHaveBeenCalled();
      });

      it('should validate for an explicitly active cart list', () => {
        itemValidationService.enabled = true;
        fixture.componentRef.setInput('options', { cartType: CartType.ACTIVE });
        vi.spyOn(validationFacade, 'validateCart').mockReturnValue(
          of({ cartModifications: [] })
        );

        component['revalidateCart']();

        expect(validationFacade.validateCart).toHaveBeenCalled();
      });
    });

    it('should work with consignment entries', () => {
      fixture.componentRef.setInput('items', mockConsignmentItems);
      expect(component.items[0].quantity).toEqual(3);
      expect(component.items[0].product.code).toEqual('PR0000');
    });

    it('should return form control with quantity ', () => {
      const item = mockItems[0];
      component.getControl(item).subscribe((control) => {
        expect(control.get('quantity').value).toEqual(1);
      });
    });

    it('should return enabled form group', () => {
      const item = mockItems[0];
      let result: UntypedFormGroup;
      component
        .getControl(item)
        .subscribe((control) => {
          result = control;
        })
        .unsubscribe();

      expect(result.enabled).toEqual(true);
    });

    it('should return disabled form group when updatable is false', () => {
      fixture.componentRef.setInput('items', [nonUpdatableItem, mockItem1]);
      fixture.detectChanges();

      let result: UntypedFormGroup;
      component
        .getControl(nonUpdatableItem)
        .subscribe((control) => {
          result = control;
        })
        .unsubscribe();

      expect(result.disabled).toEqual(true);
    });

    it('should return disabled form group when readonly is true', () => {
      fixture.componentRef.setInput('readonly', true);
      fixture.componentRef.setInput('items', [mockItem0, mockItem1]);
      fixture.detectChanges();
      const item = mockItems[0];
      let result: UntypedFormGroup;
      component
        .getControl(item)
        .subscribe((control) => {
          result = control;
        })
        .unsubscribe();

      expect(result.disabled).toEqual(true);
    });

    it('should call cartService with an updated entry', () => {
      const item = mockItems[0];
      component
        .getControl(item)
        .subscribe((control) => {
          control.get('quantity').setValue(2);
          expect(activeCartService.updateEntry).toHaveBeenCalledWith(
            item.entryNumber as any,
            2
          );
        })
        .unsubscribe();
    });

    it('should call cartService.updateEntry during a remove with quantity 0', () => {
      const item = mockItems[0];
      component
        .getControl(item)
        .subscribe((control) => {
          control.get('quantity').setValue(0);
          expect(activeCartService.updateEntry).toHaveBeenCalledWith(
            item.entryNumber as any,
            0
          );
        })
        .unsubscribe();
    });

    it('should have controls updated on items change', () => {
      fixture.detectChanges();
      const multipleMockItems = [
        {
          quantity: 5,
          entryNumber: 1,
          product: {
            id: 1,
            code: 'PR0000',
          },
        },
        {
          quantity: 3,
          entryNumber: 2,
          product: {
            id: 2,
            code: 'PR0001',
          },
        },
      ];
      fixture.componentRef.setInput('items', multipleMockItems);
      fixture.detectChanges();
      expect(
        component.form.controls[multipleMockItems[0].entryNumber]
      ).toBeDefined();
      expect(
        component.form.controls[multipleMockItems[1].entryNumber]
      ).toBeDefined();
    });

    it('should update controls when quantity change', () => {
      fixture.detectChanges();
      const mockItem0Qty = mockItem0.quantity;
      mockItem0.quantity = 20;
      fixture.componentRef.setInput('items', [mockItem0, mockItem1]);
      expect(
        component.form.controls[mockItem0.entryNumber].get('quantity')?.value
      ).toEqual(20);
      mockItem0.quantity = mockItem0Qty;
    });

    it('should be able to remove entry with free promotion product ', () => {
      const mockItem3 = {
        quantity: 1,
        entryNumber: 2,
        product: {
          code: 'PR0000',
        },
        updateable: true,
      };
      fixture.componentRef.setInput('items', [mockItem0, mockItem1, mockItem3]);
      fixture.detectChanges();
      fixture.componentRef.setInput('items', [mockItem0]);
      fixture.detectChanges();
      expect(component.form.controls[mockItem0.entryNumber]).toBeDefined();
      expect(Object.keys(component.form.controls).length).toEqual(1);
    });

    it('remove entry from save for later list', () => {
      fixture.componentRef.setInput('options', { isSaveForLater: true });
      fixture.detectChanges();
      const item = mockItems[0];
      expect(component.form.controls[item.entryNumber]).toBeDefined();
      component.removeEntry(item);
      expect(mockSelectiveCartService.removeEntry).toHaveBeenCalledWith(item);
      expect(component.form.controls[item.entryNumber]).toBeUndefined();
    });

    it('remove entry from cart', () => {
      vi.spyOn(activeCartService, 'removeEntry');
      const item = mockItems[0];
      expect(component.form.controls[item.entryNumber]).toBeDefined();
      component.removeEntry(item);
      expect(activeCartService.removeEntry).toHaveBeenCalledWith(item);
      expect(component.form.controls[item.entryNumber]).toBeUndefined();
    });

    it('should handle null item lists properly', () => {
      fixture.componentRef.setInput('items', undefined);
      const itemCount = component.items.length;
      expect(itemCount).toEqual(0);
    });

    describe('when cartId input is defined', () => {
      beforeEach(() => {
        component.cartId = mockCartId;
        fixture.detectChanges();
      });

      it('should remove entry of multiCartService when cart input exist', () => {
        component.removeEntry(mockItems[0]);
        expect(multiCartService.removeEntry).toHaveBeenCalledWith(
          mockUserId,
          mockCartId,
          mockItems[0].entryNumber
        );
      });
      it('should update entry of multiCartService when cart input exist', () => {
        component
          .getControl(mockItems[0])
          .subscribe((control) => {
            control.get('quantity').setValue(8);
            expect(multiCartService.updateEntry).toHaveBeenCalledWith(
              mockUserId,
              mockCartId,
              mockItems[0].entryNumber,
              8
            );
          })
          .unsubscribe();
      });
    });

    it('should disable form if cart data is loading', () => {
      component.cartIsLoading = true;
      expect(component.form.disabled).toEqual(true);
    });

    it('should enable form if cart data finished loading', () => {
      component.cartIsLoading = false;
      expect(component.form.disabled).toEqual(false);
    });

    it('should remove unnecessary form control if object was removed in new values passed to component', () => {
      const removedObjectEntryName = mockItems[0].entryNumber.toString();
      const newItems = [mockItems[1]];
      expect(component.form.controls[removedObjectEntryName]).toBeDefined();
      fixture.componentRef.setInput('items', newItems);
      fixture.detectChanges();
      expect(component.form.controls[removedObjectEntryName]).toBeUndefined();
    });

    it('should call cartService with an updated entry', () => {
      fixture.componentRef.setInput('options', {
        ...component.options(),
        isSaveForLater: true,
      });
      const item = mockItems[0];
      component
        .getControl(item)
        .subscribe((control) => {
          control.get('quantity').setValue(2);
          expect(mockSelectiveCartService.updateEntry).toHaveBeenCalledWith(
            item.entryNumber as any,
            2
          );
        })
        .unsubscribe();
    });

    it('should disable item link only if product is not in catalog', () => {
      fixture.componentRef.setInput('options', mockContext.options);
      expect(component.getOptions(mockItem0)).toBe(component.options());
      mockProductCatalogService.isProductInCatalog = (_product?: Product) =>
        false;
      expect(component.getOptions(mockItem0)).toEqual({
        ...component.options(),
        disableItemLink: true,
      });
    });
  });

  describe('Use outlet with outlet context data', () => {
    afterEach(() => {
      vi.restoreAllMocks();
    });

    it('should be able to get inputs from outlet context data', () => {
      const newContext = structuredClone(mockContext);
      newContext.items = [mockItem0];
      const context$ = new Subject();
      configureTestingModule().overrideProvider(OutletContextData, {
        useValue: { context$ },
      });
      TestBed.compileComponents();
      stubServiceAndCreateComponent();

      vi.spyOn(<any>component, '_setItems');
      const cartIsLoading = vi.spyOn(component, 'cartIsLoading', 'set');
      component.ngOnInit();
      context$.next(newContext);
      expect(component.cartId).toEqual(newContext.cartId);
      expect(component.hasHeader()).toEqual(newContext.hasHeader);
      expect(component['_setItems']).toHaveBeenCalledWith(newContext.items, {
        forceRerender: true,
      });
      expect(component.options()).toEqual(newContext.options);
      expect(component.promotionLocation()).toEqual(
        newContext.promotionLocation
      );
      expect(component.readonly()).toEqual(newContext.readonly);
      expect(cartIsLoading).toHaveBeenCalledWith(newContext.cartIsLoading);
    });

    it('should mark view for check and force re-creation of item controls when outlet context emits with changed read-only flag', () => {
      const secondMockContext = structuredClone(mockContext);
      secondMockContext.readonly = false;
      const context$ = of(mockContext, secondMockContext);
      configureTestingModule().overrideProvider(OutletContextData, {
        useValue: { context$ },
      });
      TestBed.compileComponents();
      stubServiceAndCreateComponent();
      const control0 = component.form.get(mockItem0.entryNumber.toString());
      const control1 = component.form.get(mockItem1.entryNumber.toString());
      vi.spyOn(component['cd'], 'markForCheck');

      component.ngOnInit();

      expect(component['cd'].markForCheck).toHaveBeenCalled();
      expect(control0).not.toBe(
        component.form.get(mockItem0.entryNumber.toString())
      );
      expect(control1).not.toBe(
        component.form.get(mockItem1.entryNumber.toString())
      );
    });

    it('should not call _setItems when neither contextRequiresRerender nor isItemsChanged are true', () => {
      configureTestingModule()
        .overrideProvider(OutletContextData, {
          useValue: { context$ },
        })
        .overrideProvider(FeatureToggles, {
          useValue: { a11yPreventCartItemsFormRedundantRecreation: true },
        });
      TestBed.compileComponents();
      stubServiceAndCreateComponent();

      // Pre-conditions: readonly matches context (contextRequiresRerender=false),
      // items match context.items (isItemsChanged=false),
      // and feature toggle is explicitly enabled (dual-token issue under Vite)
      fixture.componentRef.setInput('readonly', mockContext.readonly);
      fixture.componentRef.setInput('items', mockContext.items);

      const spySetItems = vi.spyOn(<any>component, '_setItems');
      component.ngOnInit();

      expect(spySetItems).not.toHaveBeenCalled();
    });
  });
});
