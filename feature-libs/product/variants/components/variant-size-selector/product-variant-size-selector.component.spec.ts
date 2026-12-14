import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { NavigationExtras } from '@angular/router';
import {
  BaseOption,
  I18nTestingModule,
  Product,
  ProductService,
  RoutingService,
  TranslationService,
  UrlCommands,
  VariantOptionQualifier,
  VariantQualifier,
} from '@spartacus/core';
import { Observable, of } from 'rxjs';
import { ProductVariantSizeSelectorComponent } from './product-variant-size-selector.component';

class MockTranslationService {
  translate() {
    return of('of');
  }
}

const mockVariants = {
  options: [
    {
      code: '300785814',
      variantOptionQualifiers: [
        {
          name: 'Style',
          qualifier: 'style',
          value: 'plaid',
        },
        {
          name: 'Size',
          qualifier: 'size',
          value: 'LXL',
        },
      ],
    },
    {
      code: '300785815',
      variantOptionQualifiers: [
        {
          name: 'Style',
          qualifier: 'style',
          value: 'plaid',
        },
        {
          name: 'Size',
          qualifier: 'size',
          value: 'SM',
        },
      ],
    },
  ],
};

const mockProduct = {
  code: 'p1',
  name: 'product 1',
};

const mockQualifiers = [
  {
    value: 'p1555',
    image: {
      url: 'http://test1-thumbnail.com',
    },
    qualifier: VariantQualifier.SIZE,
  },
  {
    value: '555',
    qualifier: VariantQualifier.STYLE,
  },
];
const mockQualifiers2 = {} as VariantOptionQualifier;

class MockRoutingService {
  go(
    _commands: any[] | UrlCommands,
    _query?: object,
    _extras?: NavigationExtras
  ): void {}
}

class MockProductService {
  get(): Observable<Product> {
    return of(mockProduct);
  }
}
describe('ProductVariantSizeSelectorComponent', () => {
  let component: ProductVariantSizeSelectorComponent;
  let fixture: ComponentFixture<ProductVariantSizeSelectorComponent>;
  let routingService: RoutingService;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [I18nTestingModule, ProductVariantSizeSelectorComponent],
      providers: [
        { provide: TranslationService, useClass: MockTranslationService },
        { provide: RoutingService, useClass: MockRoutingService },
        {
          provide: ProductService,
          useClass: MockProductService,
        },
      ],
    }).compileComponents();
    routingService = TestBed.inject(RoutingService);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductVariantSizeSelectorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should send emit', () => {
    vi.spyOn(component, 'changeSize').mockImplementation(() => {});

    component.changeSize('code');

    expect(component.changeSize).toHaveBeenCalledWith('code');
  });

  it('should go to product given code', () => {
    vi.spyOn(routingService, 'go');
    component.changeSize('p1');
    expect(routingService.go).toHaveBeenCalledWith({
      cxRoute: 'product',
      params: mockProduct,
    });
  });

  it('should find variant with proper qualifier', () => {
    const result = component.getVariantOptionValue(mockQualifiers);
    expect(result).toEqual(mockQualifiers[0].value);
  });

  it('should not find variant', () => {
    const result = component.getVariantOptionValue([mockQualifiers2]);
    expect(result).toEqual('');
  });

  it('should append an aria-label to options', () => {
    fixture = TestBed.createComponent(ProductVariantSizeSelectorComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput(
      'variants',
      mockVariants as unknown as BaseOption
    );
    fixture.detectChanges();
    const options = fixture.debugElement.queryAll(By.css('option'));
    expect(options.length).toEqual(2);
    options.forEach((option, index: number) => {
      expect(option.nativeElement.getAttribute('aria-label')).toContain(
        `${index + 1} of ${options.length}`
      );
    });
  });
});
