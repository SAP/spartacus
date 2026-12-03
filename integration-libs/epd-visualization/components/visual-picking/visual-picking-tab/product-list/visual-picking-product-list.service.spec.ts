import { TestBed } from '@angular/core/testing';
import {
  Product,
  ProductReference,
  ProductReferenceService,
  ProductScope,
  provideConfigFactory,
  provideDefaultConfigFactory,
} from '@spartacus/core';
import { getEpdVisualizationDefaultConfig } from '@spartacus/epd-visualization/root';
import { CurrentProductService } from '@spartacus/storefront';
import { firstValueFrom, from, Observable, of } from 'rxjs';
import { skip, take, toArray } from 'rxjs/operators';
import { getTestConfig } from '../../../../root/testing/epd-visualization-test-config';
import { VisualPickingProductFilterService } from '../product-filter/visual-picking-product-filter.service';
import { VisualPickingProductListItem } from './model/visual-picking-product-list-item.model';
import { VisualPickingProductListService } from './visual-picking-product-list.service';

const SPAREPART = 'SPAREPART';

const currentProduct: Product = {
  code: 'currentProduct',
};

const sparePart1: ProductReference = {
  referenceType: SPAREPART,
  target: {
    code: 'sparePart1',
  },
};

const sparePart2: ProductReference = {
  referenceType: SPAREPART,
  target: {
    code: 'sparePart2',
  },
};

const sparePart3: ProductReference = {
  referenceType: SPAREPART,
  target: {
    code: 'sparePart3',
    name: '2',
  },
};

const productReferences = [sparePart1, sparePart2, sparePart3];

class MockCurrentProductService {
  getProduct(
    scopes?: (ProductScope | string)[] | ProductScope | string
  ): Observable<Product | null> {
    expect(scopes).toBeUndefined();

    return of(currentProduct);
  }
}

class MockProductReferenceService {
  private _productReferences: ProductReference[] = [];

  loadProductReferences(
    productCode: string,
    referenceType?: string,
    pageSize?: number
  ): void {
    expect(productCode).toBe(currentProduct.code);
    expect(referenceType).toBe(SPAREPART);
    expect(pageSize).toBeUndefined();

    this._productReferences = productReferences;
  }

  getProductReferences(
    productCode: string,
    referenceType: string
  ): Observable<ProductReference[]> {
    expect(productCode).toBe(currentProduct.code);
    expect(referenceType).toBe(SPAREPART);

    return of(this._productReferences);
  }

  cleanReferences(): void {
    this._productReferences = [];
  }
}

class MockVisualPickingProductFilterService {
  set filter(filter: string) {
    this._filter = filter;
  }
  get filter() {
    return this._filter;
  }
  _filter = '';

  getFilteredProducts(
    _unfilteredProductReferences$: Observable<ProductReference[]>
  ): Observable<ProductReference[]> {
    return of([sparePart2, sparePart3]);
  }
}

describe('VisualPickingProductListService', () => {
  let visualPickingProductListService: VisualPickingProductListService;
  let visualPickingProductFilterService: VisualPickingProductFilterService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        provideConfigFactory(getTestConfig),
        provideDefaultConfigFactory(getEpdVisualizationDefaultConfig),
        {
          provide: CurrentProductService,
          useClass: MockCurrentProductService,
        },
        {
          provide: ProductReferenceService,
          useClass: MockProductReferenceService,
        },
        {
          provide: VisualPickingProductFilterService,
          useClass: MockVisualPickingProductFilterService,
        },
      ],
    }).compileComponents();

    visualPickingProductListService = TestBed.inject(
      VisualPickingProductListService
    );

    visualPickingProductFilterService = TestBed.inject(
      VisualPickingProductFilterService
    );
  });

  describe('getProductReferences()', () => {
    it('should clear filter during initialization', () => {
      const filterSetterSpy = vi
        .spyOn(visualPickingProductFilterService, 'filter', 'set')
        .mockImplementation(vi.fn());

      visualPickingProductListService.initialize();

      expect(filterSetterSpy).toHaveBeenCalledWith('');
    });

    it('should filter out undefined values returned by ProductReferenceService', async () => {
      visualPickingProductListService['currentProduct$'] = of(currentProduct);

      vi.spyOn(
        visualPickingProductListService['productReferenceService'],
        'loadProductReferences'
      ).mockImplementation(vi.fn());

      const fromValues: ArrayLike<ProductReference[] | undefined> = [
        undefined,
        productReferences,
      ];

      vi.spyOn(
        visualPickingProductListService['productReferenceService'],
        'getProductReferences'
      ).mockReturnValue(from(fromValues));

      const emission = firstValueFrom(
        visualPickingProductListService.getProductReferences()
      );

      visualPickingProductListService.initialize();

      const productRefs: ProductReference[] = await emission;

      expect(productRefs).toEqual(productReferences);
    });

    it('should produce one value for each set of product references', async () => {
      visualPickingProductListService['currentProduct$'] = of(currentProduct);

      vi.spyOn(
        visualPickingProductListService['productReferenceService'],
        'loadProductReferences'
      ).mockImplementation(vi.fn());

      const oneProductReference = [sparePart1];

      const fromValues: ArrayLike<ProductReference[]> = [
        [],
        [],
        oneProductReference,
        oneProductReference,
        productReferences,
      ];
      vi.spyOn(
        visualPickingProductListService['productReferenceService'],
        'getProductReferences'
      ).mockReturnValue(from(fromValues));

      const emissions = firstValueFrom(
        visualPickingProductListService
          .getProductReferences()
          .pipe(take(5), toArray())
      );
      visualPickingProductListService.initialize();
      expect(await emissions).toEqual([
        [],
        [],
        oneProductReference,
        oneProductReference,
        productReferences,
      ]);
    });
  });

  describe('getCurrentProductReferences', () => {
    it('should produce product references for the current product', async () => {
      const emission = firstValueFrom(
        visualPickingProductListService.getProductReferences()
      );

      visualPickingProductListService.initialize();

      const productReferencesList: ProductReference[] = await emission;

      expect(productReferencesList).toBeTruthy();
      expect(productReferencesList.length).toBe(3);
      expect(productReferencesList[0].referenceType).toBe(SPAREPART);
      expect(productReferencesList[0].target?.code).toBe(
        sparePart1.target?.code
      );
      expect(productReferencesList[1].referenceType).toBe(SPAREPART);
      expect(productReferencesList[1].target?.code).toBe(
        sparePart2.target?.code
      );
      expect(productReferencesList[2].referenceType).toBe(SPAREPART);
      expect(productReferencesList[2].target?.code).toBe(
        sparePart3.target?.code
      );
    });
  });

  describe('getFilteredProductReferences', () => {
    it('should produce product references for the current product that have been filtered by the VisualPickingProductFilterService', async () => {
      const filterSetterSpy = vi
        .spyOn(visualPickingProductFilterService, 'filter', 'set')
        .mockImplementation(vi.fn());

      visualPickingProductFilterService.filter = '2';
      const filteredProductReferences: ProductReference[] =
        await firstValueFrom(
          visualPickingProductListService.getFilteredProductReferences()
        );

      expect(filteredProductReferences).toBeTruthy();
      expect(filteredProductReferences.length).toBe(2);
      expect(filteredProductReferences[0].referenceType).toBe(SPAREPART);
      expect(filteredProductReferences[0].target?.code).toBe(
        sparePart2.target?.code
      );
      expect(filteredProductReferences[1].referenceType).toBe(SPAREPART);
      expect(filteredProductReferences[1].target?.code).toBe(
        sparePart3.target?.code
      );

      expect(filterSetterSpy).toHaveBeenCalledWith('2');
      expect(filterSetterSpy).toHaveBeenCalledTimes(1);
    });
  });

  describe('getVisualPickingProductListItems', () => {
    it('should create VisualPickingProductListItem from provided product references and list of selected product codes', async () => {
      const visualPickingProductListItems: VisualPickingProductListItem[] =
        await firstValueFrom(
          visualPickingProductListService.getVisualPickingProductListItems(
            of([sparePart1, sparePart2, sparePart3]),
            of([
              sparePart1.target?.code as string,
              sparePart3.target?.code as string,
            ])
          )
        );

      expect(visualPickingProductListItems).toBeTruthy();
      expect(visualPickingProductListItems.length).toBe(3);
      expect(visualPickingProductListItems[0].selected).toBe(true);
      expect(visualPickingProductListItems[0].product?.code).toBe(
        sparePart1.target?.code
      );
      expect(visualPickingProductListItems[1].selected).toBe(false);
      expect(visualPickingProductListItems[1].product?.code).toBe(
        sparePart2.target?.code
      );
      expect(visualPickingProductListItems[2].selected).toBe(true);
      expect(visualPickingProductListItems[2].product?.code).toBe(
        sparePart3.target?.code
      );
    });
  });

  describe('set selectedProductCodes', () => {
    it('activeSlideIndex should be updated if required', async () => {
      visualPickingProductListService.itemsPerSlide = 1;

      const expectedSelectedProductCodes = ['sparePart3'];
      const expectedSelectedIndex = 1;

      expect(visualPickingProductListService.activeSlideStartIndex).toBe(0);

      const emission = firstValueFrom(
        visualPickingProductListService.filteredItems$.pipe(skip(1))
      );

      visualPickingProductListService.initialize();

      expect(visualPickingProductListService.selectedProductCodes).toEqual([]);

      visualPickingProductListService.selectedProductCodes =
        expectedSelectedProductCodes;

      expect(visualPickingProductListService.selectedProductCodes).toEqual(
        expectedSelectedProductCodes
      );
      const filteredItems = await emission;
      expect(filteredItems.length).toEqual(2);
      expect(filteredItems[0].product.code).toEqual(sparePart2.target?.code);
      expect(filteredItems[0].selected).toEqual(false);

      expect(filteredItems[1].product.code).toEqual(sparePart3.target?.code);
      expect(filteredItems[1].selected).toEqual(true);

      await new Promise((resolve) => setTimeout(resolve, 0));
      expect(visualPickingProductListService.activeSlideStartIndex).toBe(
        expectedSelectedIndex
      );
    });
  });
});
