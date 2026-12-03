import { EventEmitter } from '@angular/core';
import { ProductReference } from '@spartacus/core';
import { firstValueFrom, of } from 'rxjs';
import { skip } from 'rxjs/operators';
import { VisualPickingProductFilterService } from './visual-picking-product-filter.service';

describe('VisualPickingProductFilterService', () => {
  it('should match on product code', async () => {
    const visualPickingProductFilterService =
      new VisualPickingProductFilterService();

    const productReferences: ProductReference[] = [
      {
        target: {
          code: 'productCodeX',
        },
      },
      {
        target: {
          code: 'productCodeY',
        },
      },
      {
        target: {
          code: 'productCodeZ',
        },
      },
    ];

    const emission = firstValueFrom(
      visualPickingProductFilterService
        .getFilteredProducts(of(productReferences))
        .pipe(skip(1))
    );

    visualPickingProductFilterService.filter = 'y';

    const filteredProductReferences: ProductReference[] = await emission;

    expect(filteredProductReferences).toBeTruthy();
    expect(filteredProductReferences.length).toBe(1);
    expect(filteredProductReferences[0].target?.code).toBe('productCodeY');
  });

  describe('set filter', () => {
    it('should do nothing when setting existing value', async () => {
      const visualPickingProductFilterService =
        new VisualPickingProductFilterService();

      const filter$ = visualPickingProductFilterService[
        'filter$'
      ] as EventEmitter<string>;
      const spy = vi.spyOn(filter$, 'emit').mockImplementation(vi.fn());

      visualPickingProductFilterService.filter = '';
      await new Promise((resolve) => setTimeout(resolve, 0));
      expect(spy).toHaveBeenCalledTimes(0);
    });
  });

  describe('get filter', () => {
    it('should return value that was set', () => {
      const visualPickingProductFilterService =
        new VisualPickingProductFilterService();

      expect(visualPickingProductFilterService.filter).toEqual('');
      visualPickingProductFilterService.filter = 'yyyy';
      expect(visualPickingProductFilterService.filter).toEqual('yyyy');
    });
  });

  describe('getFilteredProducts', () => {
    it('should match on product description', async () => {
      const visualPickingProductFilterService =
        new VisualPickingProductFilterService();

      const productReferences: ProductReference[] = [
        {
          target: {
            code: 'productCode1',
            name: 'x',
          },
        },
        {
          target: {
            code: 'productCode2',
            name: 'y',
          },
        },
        {
          target: {
            code: 'productCode3',
            name: 'z',
          },
        },
      ];

      const emission = firstValueFrom(
        visualPickingProductFilterService
          .getFilteredProducts(of(productReferences))
          .pipe(skip(1))
      );

      visualPickingProductFilterService.filter = 'X';

      const filteredProductReferences: ProductReference[] = await emission;

      expect(filteredProductReferences).toBeTruthy();
      expect(filteredProductReferences.length).toBe(1);
      expect(filteredProductReferences[0].target?.code).toBe('productCode1');
    });

    it('should match multiple', async () => {
      const visualPickingProductFilterService =
        new VisualPickingProductFilterService();

      const productReferences: ProductReference[] = [
        {
          target: {
            code: 'productCode1',
            name: 'xx',
          },
        },
        {
          target: {
            code: 'productCode2',
            name: 'xy',
          },
        },
        {
          target: {
            code: 'productCode3',
            name: 'xz',
          },
        },
      ];

      const emission = firstValueFrom(
        visualPickingProductFilterService
          .getFilteredProducts(of(productReferences))
          .pipe(skip(1))
      );

      visualPickingProductFilterService.filter = 'X';

      const filteredProductReferences: ProductReference[] = await emission;

      expect(filteredProductReferences).toBeTruthy();
      expect(filteredProductReferences.length).toBe(3);
      expect(filteredProductReferences[0].target?.code).toBe('productCode1');
      expect(filteredProductReferences[1].target?.code).toBe('productCode2');
      expect(filteredProductReferences[2].target?.code).toBe('productCode3');
    });

    it('should not filter when empty string used as filter string', async () => {
      const visualPickingProductFilterService =
        new VisualPickingProductFilterService();

      const productReferences: ProductReference[] = [
        {
          target: {
            code: 'productCode1',
            name: 'x',
          },
        },
        {
          target: {
            code: 'productCode2',
            name: 'y',
          },
        },
        {
          target: {
            code: 'productCode3',
            name: 'z',
          },
        },
      ];

      const emission = firstValueFrom(
        visualPickingProductFilterService
          .getFilteredProducts(of(productReferences))
          .pipe(skip(2))
      );

      // use a value other than ''
      visualPickingProductFilterService.filter = 'yyyyy';
      // set back to ''
      visualPickingProductFilterService.filter = '';

      const filteredProductReferences: ProductReference[] = await emission;

      expect(filteredProductReferences).toBeTruthy();
      expect(filteredProductReferences.length).toBe(3);
      expect(filteredProductReferences[0].target?.code).toBe('productCode1');
      expect(filteredProductReferences[1].target?.code).toBe('productCode2');
      expect(filteredProductReferences[2].target?.code).toBe('productCode3');
    });
  });
});
