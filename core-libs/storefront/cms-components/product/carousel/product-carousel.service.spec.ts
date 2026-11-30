/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { TestBed } from '@angular/core/testing';
import {
  Product,
  ProductService,
  SemanticPathService,
  UrlCommands,
} from '@spartacus/core';
import { firstValueFrom, of } from 'rxjs';
import { ProductCarouselService } from './product-carousel.service';

class MockProductService implements Partial<ProductService> {
  get = vi.fn();
}

class MockSemanticPathService implements Partial<SemanticPathService> {
  transform(commands: UrlCommands): any[] {
    return [`/${commands.cxRoute}`, `${commands.params.code}`];
  }
}

const fullProduct: Product = {
  code: 'p1',
  name: 'Test Product',
  price: { formattedValue: '$9.99' },
  images: {
    PRIMARY: { zoom: { url: '/img/zoom.jpg' } },
  },
};

describe('ProductCarouselService', () => {
  let service: ProductCarouselService;
  let productService: MockProductService;
  let semanticPathService: SemanticPathService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ProductCarouselService,
        { provide: ProductService, useClass: MockProductService },
        { provide: SemanticPathService, useClass: MockSemanticPathService },
      ],
    });

    productService = TestBed.inject(
      ProductService
    ) as unknown as MockProductService;

    semanticPathService = TestBed.inject(SemanticPathService);
    vi.spyOn(semanticPathService, 'transform');

    service = TestBed.inject(ProductCarouselService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('loadProduct()', () => {
    it('should request the product by code', async () => {
      productService.get.mockReturnValue(of(fullProduct));

      await firstValueFrom(service.loadProduct('p1'));

      expect(productService.get).toHaveBeenCalledWith('p1');
    });

    it('should filter out undefined product emissions', async () => {
      productService.get.mockReturnValue(of(undefined, fullProduct));

      const result = await firstValueFrom(service.loadProduct('p1'));

      expect(result).toBeDefined();
    });

    it('should map title from product name', async () => {
      productService.get.mockReturnValue(of(fullProduct));

      const item = await firstValueFrom(service.loadProduct('p1'));

      expect(item.title).toBe('Test Product');
    });

    it('should map price from product price formattedValue', async () => {
      productService.get.mockReturnValue(of(fullProduct));

      const item = await firstValueFrom(service.loadProduct('p1'));

      expect(item.price).toBe('$9.99');
    });

    it('should map PRIMARY image as media with product format', async () => {
      productService.get.mockReturnValue(of(fullProduct));

      const item = await firstValueFrom(service.loadProduct('p1'));

      expect(item.media).toEqual({
        container: fullProduct.images?.PRIMARY,
        format: 'product',
      });
    });

    it('should map route via SemanticPathService', async () => {
      productService.get.mockReturnValue(of(fullProduct));
      const MOCK_ROUTE = ['/product', 'p1'];

      const item = await firstValueFrom(service.loadProduct('p1'));

      expect(semanticPathService.transform).toHaveBeenCalledWith({
        cxRoute: 'product',
        params: fullProduct,
      });
      expect(item.route).toEqual(MOCK_ROUTE);
    });

    it('should omit title when product has no name', async () => {
      const product: Product = { ...fullProduct, name: undefined };
      productService.get.mockReturnValue(of(product));

      const item = await firstValueFrom(service.loadProduct('p1'));

      expect(item.title).toBeUndefined();
    });

    it('should omit price when product has no price', async () => {
      const product: Product = { ...fullProduct, price: undefined };
      productService.get.mockReturnValue(of(product));

      const item = await firstValueFrom(service.loadProduct('p1'));

      expect(item.price).toBeUndefined();
    });

    it('should omit price when price has no formattedValue', async () => {
      const product: Product = { ...fullProduct, price: {} };
      productService.get.mockReturnValue(of(product));

      const item = await firstValueFrom(service.loadProduct('p1'));

      expect(item.price).toBeUndefined();
    });

    it('should omit media when product has no images', async () => {
      const product: Product = { ...fullProduct, images: undefined };
      productService.get.mockReturnValue(of(product));

      const item = await firstValueFrom(service.loadProduct('p1'));

      expect(item.media).toBeUndefined();
    });
  });
});
