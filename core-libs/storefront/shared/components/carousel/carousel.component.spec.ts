import { Component, OnDestroy, TemplateRef, input } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import {
  FeatureDirective as CxFeatureDirective,
  FeatureToggles,
  LoggerService,
  MockTranslatePipe,
  Product,
  TranslatePipe,
} from '@spartacus/core';
import { ICON_TYPE, IconComponent } from '@spartacus/storefront';
import { EMPTY, Observable, of } from 'rxjs';
import { CarouselComponent } from './carousel.component';
import { CarouselService } from './carousel.service';
import { MockFeatureDirective } from '@spartacus/storefront/testing/mock-feature-directive';

class MockCarouselService {
  getItemsPerSlide(
    _nativeElement: HTMLElement,
    _itemWidth: number
  ): Observable<number> {
    return EMPTY;
  }
}

@Component({
  selector: 'cx-icon',
  template: '',
})
class MockCxIconComponent {
  readonly type = input<ICON_TYPE>();
}

@Component({
  template: ` <div id="templateEl"></div> `,
})
class MockTemplateComponent {}

function checkIndicatorAriaLabels(
  fixture: ComponentFixture<CarouselComponent>
) {
  const els = fixture.debugElement.queryAll(By.css('div.indicators button'));
  let currentSlide = 1;
  els.forEach((el) => {
    expect(el.nativeNode.ariaLabel).toContain(currentSlide);
    currentSlide++;
  });
}

describe('Carousel Component', () => {
  let component: CarouselComponent;
  let fixture: ComponentFixture<CarouselComponent>;
  let service: CarouselService;

  let templateFixture: ComponentFixture<MockTemplateComponent>;
  let template: TemplateRef<any>;
  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [CarouselComponent, MockTemplateComponent],
      providers: [
        { provide: CarouselService, useClass: MockCarouselService },
        {
          provide: FeatureToggles,
          useValue: { a11yCarouselPreventIndicatorFocus: true },
        },
      ],
    })
      .overrideComponent(CarouselComponent, {
        add: {
          imports: [
            MockCxIconComponent,
            MockTranslatePipe,
            MockFeatureDirective,
          ],
        },
        remove: {
          imports: [IconComponent, TranslatePipe, CxFeatureDirective],
        },
      })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CarouselComponent);
    component = fixture.componentInstance;
    service = TestBed.inject(CarouselService);

    templateFixture = TestBed.createComponent(MockTemplateComponent);
    const compiled = templateFixture.debugElement.nativeElement;
    template = compiled.querySelector('#templateEl');
  });

  describe('component tests', () => {
    it('should be created', () => {
      expect(component).toBeTruthy();
    });

    it('should log an error when there is no render template given', () => {
      const logger = TestBed.inject(LoggerService);
      vi.spyOn(logger, 'error');
      component.ngOnInit();
      expect(logger.error).toHaveBeenCalledWith(
        'No template reference provided to render the carousel items for the `cx-carousel`'
      );
    });

    it('should have a size of 4 items per slide', () => {
      vi.spyOn(service, 'getItemsPerSlide').mockReturnValue(of(4));
      fixture.componentRef.setInput('template', template);
      component.ngOnInit();
      let results: number;
      component.ngOnChanges();
      component.size$.subscribe((value) => (results = value)).unsubscribe();

      expect(results).toEqual(4);
    });

    it('should default to first activeSlide', () => {
      vi.spyOn(service, 'getItemsPerSlide').mockReturnValue(of(4));
      fixture.componentRef.setInput('template', template);
      component.ngOnInit();
      component.ngOnChanges();
      component.size$.subscribe().unsubscribe();
      expect(component.activeSlide).toEqual(0);
    });

    it('should default to 300px itemWidth', () => {
      expect(component.itemWidth()).toEqual('300px');
    });

    it('should default hideIndicators to false', () => {
      expect(component.hideIndicators()).toEqual(false);
    });

    it('indicatorIcon should default to "CIRCLE"', () => {
      expect(component.indicatorIcon()).toEqual('CIRCLE');
    });

    it('indicatorIcon should default to "CARET_LEFT"', () => {
      expect(component.previousIcon()).toEqual('CARET_LEFT');
    });

    it('indicatorIcon should default to "CARET_RIGHT"', () => {
      expect(component.nextIcon()).toEqual('CARET_RIGHT');
    });
  });

  describe('(UI tests)', () => {
    beforeEach(() => {
      fixture.componentRef.setInput('template', template);
    });
    describe('carousel title', () => {
      beforeEach(() => {
        vi.spyOn(service, 'getItemsPerSlide').mockReturnValue(of(1));
        component.items = [EMPTY];
      });

      it('should have h2 with title', () => {
        component.title = 'test carousel with title';
        component.ngOnInit();
        component.ngOnChanges();
        fixture.detectChanges();

        const el = fixture.debugElement.query(By.css('h2'));
        expect(el.nativeElement).toBeTruthy();

        expect((<HTMLElement>el.nativeElement).textContent).toEqual(
          'test carousel with title'
        );
      });

      it('should not have a h3', () => {
        component.ngOnInit();
        fixture.detectChanges();

        const el = fixture.debugElement.query(By.css('h3'));
        expect(el).toBeNull();
      });
    });

    describe('carousel buttons', () => {
      beforeEach(() => {
        vi.spyOn(service, 'getItemsPerSlide').mockReturnValue(of(4));
        component.items = [EMPTY, EMPTY, EMPTY, EMPTY, EMPTY];
        component.ngOnInit();
        component.ngOnChanges();
        fixture.detectChanges();
      });

      it('should have previous button', () => {
        const el = fixture.debugElement.query(By.css('button.previous'));
        expect(el.nativeElement).toBeTruthy();
      });

      it('should have next button', () => {
        const el = fixture.debugElement.query(By.css('button.next'));
        expect(el.nativeElement).toBeTruthy();
      });

      it('should have disabled previous button on slide 1', () => {
        const el = fixture.debugElement.query(
          By.css('button.previous[aria-disabled="true"]')
        );
        expect(el.nativeElement).toBeTruthy();
      });

      it('should have enabled next button on slide 1', () => {
        const el = fixture.debugElement.query(By.css('button.next[disabled]'));
        expect(el).toBeNull();
      });

      it('should have disabled state after clicking on next button', () => {
        const el = fixture.debugElement.query(By.css('button.next'));
        (<HTMLElement>el.nativeElement).click();
        fixture.detectChanges();
        expect(el.nativeElement.getAttribute('aria-disabled')).toBe('true');
      });

      it('should enabled previous button after clicking on next button', () => {
        const prevButton = fixture.debugElement.query(
          By.css('button.previous')
        );
        expect(prevButton.nativeElement.getAttribute('aria-disabled')).toBe(
          'true'
        );

        const nextButton = fixture.debugElement.query(By.css('button.next'));
        (<HTMLElement>nextButton.nativeElement).click();

        fixture.detectChanges();
        expect(prevButton.nativeElement.getAttribute('aria-disabled')).toBe(
          'false'
        );
      });

      it('should toggle disabled state of previous/next buttons after navigating to next slide', () => {
        const prevButton = fixture.debugElement.query(
          By.css('button.previous')
        );
        const nextButton = fixture.debugElement.query(By.css('button.next'));
        (<HTMLElement>nextButton.nativeElement).click();

        fixture.detectChanges();
        expect(prevButton.nativeElement.getAttribute('aria-disabled')).toBe(
          'false'
        );
        expect(nextButton.nativeElement.getAttribute('aria-disabled')).toBe(
          'true'
        );
      });

      it('should have 2 indicators', () => {
        const el = fixture.debugElement.queryAll(
          By.css('div.indicators button')
        );
        expect(el.length).toEqual(2);
      });

      it('should have disabled indicator', () => {
        const el = fixture.debugElement.queryAll(
          By.css('div.indicators button')
        );
        expect(el[0].nativeElement.getAttribute('aria-disabled')).toBe('true');
      });

      it('should have enabled indicator', () => {
        const el = fixture.debugElement.queryAll(
          By.css('div.indicators button')
        );
        expect(el[1].nativeElement.disabled).toEqual(false);
      });

      it('should toggle disabled state after navigating with the indicators', () => {
        const indicators = fixture.debugElement.queryAll(
          By.css('div.indicators button')
        );

        expect(indicators[0].nativeElement.getAttribute('aria-disabled')).toBe(
          'true'
        );
        expect(indicators[1].nativeElement.getAttribute('aria-disabled')).toBe(
          'false'
        );

        indicators[1].nativeElement.click();

        fixture.detectChanges();
        expect(indicators[0].nativeElement.getAttribute('aria-disabled')).toBe(
          'false'
        );
        expect(indicators[1].nativeElement.getAttribute('aria-disabled')).toBe(
          'true'
        );
      });

      it('should preventDefault on mousedown of previous and next buttons', () => {
        const prevButton = fixture.debugElement.query(
          By.css('button.previous')
        );
        const nextButton = fixture.debugElement.query(By.css('button.next'));
        const prevEvent = new MouseEvent('mousedown', { cancelable: true });
        const nextEvent = new MouseEvent('mousedown', { cancelable: true });

        prevButton.triggerEventHandler('mousedown', prevEvent);
        nextButton.triggerEventHandler('mousedown', nextEvent);

        expect(prevEvent.defaultPrevented).toBe(true);
        expect(nextEvent.defaultPrevented).toBe(true);
      });

      it('should preventDefault on mousedown of indicator buttons', () => {
        const indicators = fixture.debugElement.queryAll(
          By.css('div.indicators button')
        );
        const event = new MouseEvent('mousedown', { cancelable: true });

        indicators[1].triggerEventHandler('mousedown', event);

        expect(event.defaultPrevented).toBe(true);
      });

      it('should stop click propagation on indicator buttons', () => {
        const indicators = fixture.debugElement.queryAll(
          By.css('div.indicators button')
        );
        const event = new MouseEvent('click', {
          cancelable: true,
          bubbles: true,
        });
        vi.spyOn(event, 'stopPropagation');

        indicators[1].triggerEventHandler('click', event);

        expect(event.stopPropagation).toHaveBeenCalled();
        expect(component.activeSlide).toBe(4);
      });
    });

    describe('carousel with 5 items divided by 2 slides', () => {
      beforeEach(() => {
        vi.spyOn(service, 'getItemsPerSlide').mockReturnValue(of(4));
        component.items = [EMPTY, EMPTY, EMPTY, EMPTY, EMPTY];
        component.ngOnInit();
        component.ngOnChanges();
        fixture.detectChanges();
      });

      it('should have previous button', () => {
        const el = fixture.debugElement.query(By.css('button.previous'));
        expect(el.nativeElement).toBeTruthy();
      });

      it('should have next button', () => {
        const el = fixture.debugElement.query(By.css('button.next'));
        expect(el.nativeElement).toBeTruthy();
      });

      it('should have a size-4 class', () => {
        const el = fixture.debugElement.query(
          By.css('div.carousel-panel.size-4')
        );
        expect(el.nativeElement).toBeTruthy();
      });

      it('should have 2 indicators', () => {
        const el = fixture.debugElement.queryAll(
          By.css('div.indicators button')
        );
        expect(el.length).toEqual(2);
      });

      it('should have the correct indicator labels', () => {
        checkIndicatorAriaLabels(fixture);
      });
    });

    describe('carousel with 7 items divided by 3 slides', () => {
      beforeEach(() => {
        vi.spyOn(service, 'getItemsPerSlide').mockReturnValue(of(3));
        component.title = 'test carousel with title';
        component.items = [
          EMPTY,
          EMPTY,
          EMPTY,
          EMPTY,
          EMPTY,
          EMPTY,
          EMPTY,
          EMPTY,
        ];
        component.ngOnInit();
        component.ngOnChanges();
        fixture.detectChanges();
      });

      it('should have previous button', () => {
        const el = fixture.debugElement.query(By.css('button.previous'));
        expect(el.nativeElement).toBeTruthy();
      });

      it('should have next button', () => {
        const el = fixture.debugElement.query(By.css('button.next'));
        expect(el.nativeElement).toBeTruthy();
      });

      it('should have a size-3 class', () => {
        const el = fixture.debugElement.query(
          By.css('div.carousel-panel.size-3')
        );
        expect(el.nativeElement).toBeTruthy();
      });

      it('should have 3 indicators', () => {
        const el = fixture.debugElement.queryAll(
          By.css('div.indicators button')
        );
        expect(el.length).toEqual(3);
      });

      it('should have the correct indicator labels', () => {
        checkIndicatorAriaLabels(fixture);
      });
    });

    describe('carousel with 3 items divided by 1 slide', () => {
      beforeEach(() => {
        vi.spyOn(service, 'getItemsPerSlide').mockReturnValue(of(3));
        component.title = 'test carousel with title';
        component.items = [EMPTY, EMPTY, EMPTY];
        component.ngOnInit();
        component.ngOnChanges();
        fixture.detectChanges();
      });

      it('should not have a previous button', () => {
        const el = fixture.debugElement.query(By.css('button.previous'));
        expect(el).toBeNull();
      });

      it('should not have a next button', () => {
        const el = fixture.debugElement.query(By.css('button.next'));
        expect(el).toBeNull();
      });

      it('should have no indicators', () => {
        const el = fixture.debugElement.queryAll(
          By.css('div.indicators button')
        );
        expect(el.length).toEqual(0);
      });

      it('should have a size-3 class', () => {
        const el = fixture.debugElement.query(
          By.css('div.carousel-panel.size-3')
        );
        expect(el.nativeElement).toBeTruthy();
      });
    });

    describe('empty carousel', () => {
      beforeEach(() => {
        vi.spyOn(service, 'getItemsPerSlide').mockReturnValue(of(1));
        component.items = [];
      });

      it('should not render the carousel', () => {
        component.ngOnInit();
        fixture.detectChanges();

        const el = fixture.debugElement.query(By.css('div.carousel-panel'));
        expect(el).toBeNull();
      });
    });

    describe('new input items', () => {
      const mockProduct: Product = {
        name: 'mockProduct',
        code: 'code1',
        stock: { stockLevelStatus: 'inStock', stockLevel: 20 },
      };

      it('should reset slider', () => {
        component.activeSlide = 1;
        const mockProductArr: Observable<Product>[] = [of(mockProduct)];
        component.setItems = mockProductArr;
        expect(component.activeSlide).toEqual(0);
      });
    });
  });

  describe('navigation event handlers', () => {
    it('should preventDefault on onNavigationMouseDown', () => {
      const event = {
        preventDefault: vi.fn(),
      } as unknown as MouseEvent;

      component.onNavigationMouseDown(event);

      expect(event.preventDefault).toHaveBeenCalled();
    });

    it('should preventDefault on onIndicatorMouseDown when the feature toggle is enabled', () => {
      const event = {
        preventDefault: vi.fn(),
      } as unknown as MouseEvent;

      component.onIndicatorMouseDown(event);

      expect(event.preventDefault).toHaveBeenCalled();
    });

    it('should not preventDefault on onIndicatorMouseDown when the feature toggle is disabled', () => {
      component['featureToggles'] = {
        a11yCarouselPreventIndicatorFocus: false,
      };
      const event = {
        preventDefault: vi.fn(),
      } as unknown as MouseEvent;

      component.onIndicatorMouseDown(event);

      expect(event.preventDefault).not.toHaveBeenCalled();
    });

    it('should stopPropagation and set activeSlide on onIndicatorClick', () => {
      const event = {
        stopPropagation: vi.fn(),
      } as unknown as MouseEvent;
      component.activeSlide = 0;

      component.onIndicatorClick(event, 3);

      expect(event.stopPropagation).toHaveBeenCalled();
      expect(component.activeSlide).toBe(3);
    });
  });

  describe('getSlideNumber', () => {
    it('should return the 3rd slide', () => {
      expect(component.getSlideNumber(1, 2)).toBe(3);
    });

    it('should return the 1st slide', () => {
      expect(component.getSlideNumber(4, 3)).toBe(1);
    });

    it('should return the 6th slide', () => {
      expect(component.getSlideNumber(5, 27)).toBe(6);
    });
  });

  describe('keyboard navigation', () => {
    let nativeElement: HTMLElement;
    const sizeMock = 4;
    beforeEach(() => {
      fixture.componentRef.setInput('template', template);
      nativeElement = fixture.nativeElement;

      for (let i = 0; i < 10; i++) {
        const element = document.createElement('div');
        element.setAttribute('cxFocusableCarouselItem', '');
        element.addEventListener(
          'keydown',
          (e) => component.onItemKeydown(e, sizeMock),
          { once: true }
        );
        nativeElement.appendChild(element);
      }
      fixture.detectChanges();
    });

    describe('onItemKeydown', () => {
      it('should call focusNextPrevItem with +1 when ArrowRight is pressed', () => {
        vi.spyOn(<any>component, 'focusNextPrevItem');
        const keyboardEvent = new KeyboardEvent('keydown', {
          key: 'ArrowRight',
        });

        const targetElement = nativeElement.querySelector(
          '[cxFocusableCarouselItem]'
        );
        targetElement?.dispatchEvent(keyboardEvent);

        expect(component['focusNextPrevItem']).toHaveBeenCalledWith(
          targetElement,
          1,
          sizeMock
        );
      });

      it('should call focusNextPrevItem with -1 when ArrowLeft is pressed', () => {
        vi.spyOn(<any>component, 'focusNextPrevItem');
        const keyboardEvent = new KeyboardEvent('keydown', {
          key: 'ArrowLeft',
        });

        const targetElement = nativeElement.querySelector(
          '[cxFocusableCarouselItem]'
        );
        targetElement?.dispatchEvent(keyboardEvent);

        expect(component['focusNextPrevItem']).toHaveBeenCalledWith(
          targetElement,
          -1,
          sizeMock
        );
      });

      it('should not handle keydown events other than ArrowRight or ArrowLeft', () => {
        vi.spyOn(<any>component, 'focusNextPrevItem');
        const keyboardEvent = new KeyboardEvent('keydown', { key: 'ArrowUp' });

        const targetElement = nativeElement.querySelector(
          '[cxFocusableCarouselItem]'
        );
        targetElement?.dispatchEvent(keyboardEvent);

        expect(component['focusNextPrevItem']).not.toHaveBeenCalled();
      });
    });

    describe('focusNextPrevItem', () => {
      let focusableElements: NodeListOf<HTMLElement>;
      beforeEach(() => {
        nativeElement = fixture.nativeElement;
        component.activeSlide = 0;
        fixture.detectChanges();
        focusableElements = nativeElement.querySelectorAll(
          '[cxFocusableCarouselItem]'
        );
      });

      it('should focus the next item within the current slide', () => {
        const initialIndex = 0;
        const targetIndex = 1;
        vi.spyOn(focusableElements[targetIndex], 'focus');

        component['focusNextPrevItem'](
          focusableElements[initialIndex],
          1,
          sizeMock
        );

        expect(focusableElements[targetIndex].focus).toHaveBeenCalled();
        expect(component.activeSlide).toBe(0);
      });

      it('should update the active slide and focus next item when crossing boundary', () => {
        const initialIndex = 3;
        const targetIndex = 4;

        vi.spyOn(focusableElements[targetIndex], 'addEventListener');

        component['focusNextPrevItem'](
          focusableElements[initialIndex],
          1,
          sizeMock
        );

        expect(
          focusableElements[targetIndex].addEventListener
        ).toHaveBeenCalledWith('transitionend', expect.any(Function), {
          once: true,
        });
        expect(component.activeSlide).toBe(4);
      });

      it('should handle transitionend event to focus the target element', async () => {
        const initialIndex = 3;
        const targetIndex = 4;
        const focusableElements = nativeElement.querySelectorAll(
          '[cxFocusableCarouselItem]'
        );
        const targetElement = focusableElements[targetIndex] as HTMLElement;
        vi.spyOn(targetElement, 'focus');

        component['focusNextPrevItem'](
          focusableElements[initialIndex],
          1,
          sizeMock
        );

        const event = new Event('transitionend');
        targetElement.dispatchEvent(event);

        await new Promise((resolve) => setTimeout(resolve, 100));
        expect(targetElement.focus).toHaveBeenCalled();
      });

      it('should not change focus if attempting to navigate out of bounds', () => {
        const initialIndex = 0;
        vi.spyOn(focusableElements[initialIndex], 'focus');

        component['focusNextPrevItem'](
          focusableElements[initialIndex],
          -1,
          sizeMock
        );

        expect(focusableElements[initialIndex].focus).not.toHaveBeenCalled();
        expect(component.activeSlide).toBe(0);
      });
    });

    describe('skipTabForCarouselItems', () => {
      let carouselItems: HTMLElement[] = [];
      beforeEach(() => {
        fixture.componentRef.setInput('template', template);
        nativeElement = fixture.nativeElement;

        for (let i = 0; i < 10; i++) {
          const element = document.createElement('div');
          element.setAttribute('cxFocusableCarouselItem', '');
          nativeElement.appendChild(element);
          carouselItems.push(element);
        }
        fixture.detectChanges();
      });

      afterEach(() => {
        carouselItems.forEach((item) => nativeElement.removeChild(item));
        carouselItems = [];
      });

      it('should set tabIndex to -1 for all carousel items', () => {
        component['skipTabForCarouselItems']();
        carouselItems.forEach((item) => {
          expect(item.tabIndex).toBe(-1);
        });
      });

      it('should restore tabIndex to 0 after a short delay', async () => {
        vi.useFakeTimers();
        component['skipTabForCarouselItems']();

        await vi.advanceTimersByTimeAsync(100);
        vi.useRealTimers();

        carouselItems.forEach((item) => {
          expect(item.tabIndex).toBe(0);
        });
      });
    });
  });

  describe('default @Input trackByFn', () => {
    it('should return the item', () => {
      const item = { id: '123' };
      expect(component.trackByFn()(999, item)).toBe(item);
    });
  });
});

@Component({
  selector: 'cx-test-child',
  template: ` Test Carousel Item
    <div>
      Item testProperty:
      <span class="child-item">{{ item().testProperty }}</span>
    </div>
    <div>
      itemIndex:
      <span class="child-itemIndex">{{ itemIndex() }}</span>
    </div>`,
})
class TestChildComponent implements OnDestroy {
  readonly item = input<any>();
  readonly itemIndex = input<number>();

  static destroyedCount = 0;
  ngOnDestroy() {
    TestChildComponent.destroyedCount++;
  }
}

@Component({
  selector: 'cx-test-parent',
  template: `
    <cx-carousel
      [items]="mockItems"
      [title]="mockTitle"
      [template]="carouselItem"
      [trackByFn]="carouselTrackByFn"
    />
    <ng-template #carouselItem let-item="item" let-itemIndex="itemIndex">
      <cx-test-child [item]="item" [itemIndex]="itemIndex" />
    </ng-template>
  `,
  imports: [TestChildComponent, CarouselComponent],
})
class TestParentComponent {
  mockTitle = 'Test Carousel';
  mockItems = [
    of({ testProperty: 'A', customID: 1 }),
    of({ testProperty: 'B', customID: 2 }),
    of({ testProperty: 'C', customID: 3 }),
    of({ testProperty: 'D', customID: 4 }),
    of({ testProperty: 'E', customID: 5 }),
  ];
  carouselTrackByFn = (_index: number, item: any) => item.customID;
}

describe('Carousel Component tested in TestParentComponent', () => {
  let parentFixture: ComponentFixture<TestParentComponent>;
  let service: CarouselService;

  beforeEach(async () => {
    TestChildComponent.destroyedCount = 0;
    TestBed.configureTestingModule({
      imports: [CarouselComponent, TestParentComponent, TestChildComponent],
      providers: [
        { provide: CarouselService, useClass: MockCarouselService },
        {
          provide: FeatureToggles,
          useValue: { a11yCarouselPreventIndicatorFocus: true },
        },
      ],
    })
      .overrideComponent(CarouselComponent, {
        remove: { imports: [IconComponent, TranslatePipe] },
        add: { imports: [MockCxIconComponent, MockTranslatePipe] },
      })
      .compileComponents();

    service = TestBed.inject(CarouselService);
    vi.spyOn(service, 'getItemsPerSlide').mockReturnValue(of(2));
  });

  beforeEach(() => {
    parentFixture = TestBed.createComponent(TestParentComponent);
    parentFixture.detectChanges();
  });

  it('should render 5 items', () => {
    const items = parentFixture.debugElement.queryAll(By.css('.item'));
    expect(items.length).toBe(5);
  });

  it(`should pass item's data to each child template context`, () => {
    const itemsData = parentFixture.debugElement.queryAll(
      By.css('.child-item')
    );
    expect(itemsData.length).toBe(5);
    expect(itemsData[0].nativeElement.textContent).toBe('A');
    expect(itemsData[1].nativeElement.textContent).toBe('B');
    expect(itemsData[2].nativeElement.textContent).toBe('C');
    expect(itemsData[3].nativeElement.textContent).toBe('D');
    expect(itemsData[4].nativeElement.textContent).toBe('E');
  });

  it(`should pass itemIndex to child each template context`, () => {
    const itemIndexes = parentFixture.debugElement.queryAll(
      By.css('.child-itemIndex')
    );
    expect(itemIndexes.length).toBe(5);
    expect(itemIndexes[0].nativeElement.textContent).toBe('0');
    expect(itemIndexes[1].nativeElement.textContent).toBe('1');
    expect(itemIndexes[2].nativeElement.textContent).toBe('2');
    expect(itemIndexes[3].nativeElement.textContent).toBe('3');
    expect(itemIndexes[4].nativeElement.textContent).toBe('4');
  });

  it('should not destroy child components when getting a new deep copy of the array, while trackByFn is used', () => {
    parentFixture.detectChanges();
    const oldChildEls = parentFixture.debugElement.queryAll(
      By.css('cx-test-child')
    );
    // Replace with a new array (same objects/ids)
    parentFixture.componentInstance.mockItems = [
      of({ testProperty: 'A', customID: 1 }),
      of({ testProperty: 'B', customID: 2 }),
      of({ testProperty: 'C', customID: 3 }),
      of({ testProperty: 'D', customID: 4 }),
      of({ testProperty: 'E', customID: 5 }),
    ];
    parentFixture.detectChanges();

    expect(TestChildComponent.destroyedCount).toBe(0);

    const newChildEls = parentFixture.debugElement.queryAll(
      By.css('cx-test-child')
    );
    expect(newChildEls.length).toEqual(oldChildEls.length);
    expect(newChildEls[0].nativeElement.textContent).toContain('A');
    expect(newChildEls[1].nativeElement.textContent).toContain('B');
    expect(newChildEls[2].nativeElement.textContent).toContain('C');
    expect(newChildEls[3].nativeElement.textContent).toContain('D');
    expect(newChildEls[4].nativeElement.textContent).toContain('E');
  });
});
