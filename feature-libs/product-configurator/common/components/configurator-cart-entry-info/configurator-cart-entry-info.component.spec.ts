import { ChangeDetectorRef, Component, Input } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  ControlContainer,
  ReactiveFormsModule,
  UntypedFormControl,
} from '@angular/forms';
import { By } from '@angular/platform-browser';
import {
  CartItemContext,
  OrderEntry,
  PromotionLocation,
} from '@spartacus/cart/base/root';
import { CxDatePipe, I18nTestingModule, TranslatePipe } from '@spartacus/core';
import {
  MockFeatureTogglesController,
  provideMockFeatureToggles,
} from 'core-libs/core/src/features-config/feature-toggles/testing';
import { BehaviorSubject, EMPTY, ReplaySubject } from 'rxjs';
import { take, toArray } from 'rxjs/operators';
import { CommonConfiguratorTestUtilsService } from '../../testing/common-configurator-test-utils.service';
import { ConfigureCartEntryComponent } from '../configure-cart-entry';
import { ConfiguratorType } from './../../core/model/common-configurator.model';
import { ConfiguratorCartEntryInfoComponent } from './configurator-cart-entry-info.component';

class MockCartItemContext implements Partial<CartItemContext> {
  item$ = new ReplaySubject<OrderEntry>(1);
  readonly$ = new ReplaySubject<boolean>(1);
  quantityControl$ = new ReplaySubject<UntypedFormControl>(1);
  location$ = new BehaviorSubject<PromotionLocation>(
    PromotionLocation.SaveForLater
  );
}

@Component({
  selector: 'cx-configure-cart-entry',
  template: '',
  imports: [ReactiveFormsModule, I18nTestingModule],
})
class MockConfigureCartEntryComponent {
  @Input() cartEntry: OrderEntry;
  @Input() readOnly: boolean;
  @Input() msgBanner: boolean;
  @Input() disabled: boolean;
}

describe('ConfiguratorCartEntryInfoComponent', () => {
  let component: ConfiguratorCartEntryInfoComponent;
  let fixture: ComponentFixture<ConfiguratorCartEntryInfoComponent>;
  let changeDetectorRef: ChangeDetectorRef;
  let htmlElem: HTMLElement;
  let mockCartItemContext: MockCartItemContext;
  let featureToggles: MockFeatureTogglesController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, ConfiguratorCartEntryInfoComponent],
      providers: [
        { provide: CartItemContext, useClass: MockCartItemContext },
        {
          provide: ControlContainer,
        },
        ...provideMockFeatureToggles({
          productConfiguratorCartEntryInfo: false,
        }),
      ],
    })
      .overrideComponent(ConfiguratorCartEntryInfoComponent, {
        remove: {
          imports: [TranslatePipe, CxDatePipe, ConfigureCartEntryComponent],
        },
        add: {
          imports: [I18nTestingModule, MockConfigureCartEntryComponent],
        },
      })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ConfiguratorCartEntryInfoComponent);
    component = fixture.componentInstance;
    changeDetectorRef = fixture.componentRef.injector.get(ChangeDetectorRef);
    htmlElem = fixture.nativeElement;
    mockCartItemContext = TestBed.inject(CartItemContext) as any;
    featureToggles = TestBed.inject(MockFeatureTogglesController);
    featureToggles.set('productConfiguratorCartEntryInfo', false);
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should expose orderEntry$', async () => {
    fixture.detectChanges();
    const orderEntry: OrderEntry = { orderCode: '123' };
    component.orderEntry$.pipe(take(1)).subscribe((value) => {
      expect(value).toBe(orderEntry);
    });

    mockCartItemContext.item$.next(orderEntry);
  });

  it('should expose quantityControl$', async () => {
    fixture.detectChanges();
    const quantityControl = new UntypedFormControl();
    component.quantityControl$.pipe(take(1)).subscribe((value) => {
      expect(value).toBe(quantityControl);
    });

    mockCartItemContext.quantityControl$.next(quantityControl);
  });

  it('should expose readonly$', async () => {
    fixture.detectChanges();
    component.readonly$.pipe(take(2), toArray()).subscribe((values) => {
      expect(values).toEqual([true, false]);
    });
    mockCartItemContext.readonly$.next(true);
    mockCartItemContext.readonly$.next(false);
  });

  describe('configuration infos', () => {
    it('should not be displayed if model provides empty array', () => {
      mockCartItemContext.item$.next({
        statusSummaryList: undefined,
        configurationInfos: undefined,
      });
      mockCartItemContext.readonly$.next(false);

      fixture.detectChanges();
      const htmlElementAfterChanges = fixture.nativeElement;
      expect(
        htmlElementAfterChanges.querySelectorAll('.cx-configuration-info')
          .length
      ).toBe(0);
    });

    it('should be displayed if model provides a success entry', () => {
      mockCartItemContext.item$.next({
        statusSummaryList: undefined,
        configurationInfos: [
          {
            configurationLabel: 'Color',
            configurationValue: 'Blue',
            configuratorType: ConfiguratorType.VARIANT,
            status: 'SUCCESS',
          },
        ],
      });
      mockCartItemContext.readonly$.next(false);

      fixture.detectChanges();
      const htmlElementAfterChanges = fixture.nativeElement;
      expect(
        htmlElementAfterChanges.querySelectorAll('.cx-configuration-info')
          .length
      ).toBe(1);
    });

    it('should be displayed if model provides a warning entry', () => {
      mockCartItemContext.item$.next({
        statusSummaryList: undefined,
        configurationInfos: [
          {
            configurationLabel: 'Pricing',
            configurationValue: 'could not be carried out',
            configuratorType: ConfiguratorType.VARIANT,
            status: 'WARNING',
          },
        ],
      });
      mockCartItemContext.readonly$.next(false);

      fixture.detectChanges();
      expect(htmlElem.querySelectorAll('.cx-configuration-info').length).toBe(
        1
      );
    });

    describe('entries without label and value', () => {
      const configuredInfo = {
        configurationLabel: 'Color',
        configurationValue: 'Blue',
        configuratorType: ConfiguratorType.VARIANT,
        status: 'SUCCESS',
      };
      const emptyInfo = {
        configuratorType: ConfiguratorType.VARIANT,
        status: 'SUCCESS',
      };

      describe('with feature toggle productConfiguratorCartEntryInfo inactive', () => {
        it('should render configuration infos without label and value', () => {
          mockCartItemContext.item$.next({
            configurationInfos: [emptyInfo, emptyInfo],
          });
          fixture.detectChanges();

          expect(
            htmlElem.querySelectorAll('.cx-configuration-info').length
          ).toBe(2);
          expect(htmlElem.querySelectorAll('.cx-intro').length).toBe(1);
          expect(htmlElem.querySelector('.cx-label')?.textContent?.trim()).toBe(
            ':'
          );
        });
      });

      describe('with feature toggle productConfiguratorCartEntryInfo active', () => {
        beforeEach(() => {
          featureToggles.set('productConfiguratorCartEntryInfo', true);
        });

        it('should not render configuration infos without label and value', () => {
          mockCartItemContext.item$.next({
            configurationInfos: [emptyInfo, emptyInfo],
          });
          fixture.detectChanges();

          expect(
            htmlElem.querySelectorAll('.cx-configuration-info').length
          ).toBe(0);
          expect(htmlElem.querySelectorAll('.cx-intro').length).toBe(0);
        });

        it('should only render configuration infos carrying label and value', () => {
          mockCartItemContext.item$.next({
            configurationInfos: [emptyInfo, configuredInfo],
          });
          fixture.detectChanges();

          expect(
            htmlElem.querySelectorAll('.cx-configuration-info').length
          ).toBe(1);
          expect(htmlElem.querySelectorAll('.cx-intro').length).toBe(1);
          expect(htmlElem.querySelector('.cx-label')?.textContent?.trim()).toBe(
            'Color:'
          );
          expect(htmlElem.querySelector('.cx-value')?.textContent?.trim()).toBe(
            'Blue'
          );
          expect(
            htmlElem
              .querySelector('.cx-configuration-info')
              ?.getAttribute('aria-describedby')
          ).toBe('cx-configuration-hidden-info-0');
        });

        it('should still render the edit configuration link', () => {
          mockCartItemContext.location$.next(PromotionLocation.ActiveCart);
          mockCartItemContext.readonly$.next(false);
          mockCartItemContext.quantityControl$.next(new UntypedFormControl());
          mockCartItemContext.item$.next({
            product: { configurable: true },
            configurationInfos: [emptyInfo],
          });
          fixture.detectChanges();

          expect(
            htmlElem.querySelectorAll('cx-configure-cart-entry').length
          ).toBe(1);
        });
      });
    });

    describe('hasStatus', () => {
      it('should be true if first entry of status summary is in error status and has a definition of the configurator type', () => {
        fixture.detectChanges();
        const entry: OrderEntry = {
          configurationInfos: [
            { status: 'ERROR', configuratorType: ConfiguratorType.VARIANT },
          ],
        };
        expect(component.hasStatus(entry)).toBe(true);
      });

      it('should be false if first entry of status summary carries no status', () => {
        fixture.detectChanges();
        const entry: OrderEntry = { configurationInfos: [{ status: 'NONE' }] };
        expect(component.hasStatus(entry)).toBe(false);
      });

      it('should be false if no configuration infos are present', () => {
        fixture.detectChanges();
        const entry: OrderEntry = {};
        expect(component.hasStatus(entry)).toBe(false);
      });

      it('should be false if configuration infos are empty', () => {
        fixture.detectChanges();
        const entry: OrderEntry = { configurationInfos: [] };
        expect(component.hasStatus(entry)).toBe(false);
      });
    });

    describe('getDisplayableInfos', () => {
      it('should skip entries without label and value', () => {
        const info = {
          configurationLabel: 'Color',
          configurationValue: 'Blue',
        };
        const entry: OrderEntry = {
          configurationInfos: [{ status: 'SUCCESS' }, info],
        };
        expect(component.getDisplayableInfos(entry)).toEqual([info]);
      });

      it('should return empty array if no configuration infos are present', () => {
        expect(component.getDisplayableInfos({})).toEqual([]);
      });
    });

    describe('isAttributeBasedConfigurator', () => {
      it('should return true if for CCP based configurator', () => {
        fixture.detectChanges();
        const entry: OrderEntry = {
          configurationInfos: [
            { status: 'ERROR', configuratorType: ConfiguratorType.VARIANT },
          ],
        };
        expect(component.isAttributeBasedConfigurator(entry)).toBe(true);
      });
      it('should return false if no configurationInfos are provided', () => {
        fixture.detectChanges();
        const entry: OrderEntry = {};
        expect(component.isAttributeBasedConfigurator(entry)).toBe(false);
      });
    });

    describe('shouldShowButton', () => {
      beforeEach(() => {
        const quantityControl = new UntypedFormControl();

        mockCartItemContext.quantityControl$.next(quantityControl);
        mockCartItemContext.item$.next({
          statusSummaryList: undefined,
          product: { configurable: true },
          configurationInfos: [
            {
              configuratorType: ConfiguratorType.VARIANT,
            },
          ],
        });
      });

      describe('readonly$', () => {
        beforeEach(() => {
          mockCartItemContext.location$.next(PromotionLocation.ActiveCart);
        });

        it('should expose readonly$ as false in case readonly$ is undefined', () => {
          (
            mockCartItemContext.readonly$ as ReplaySubject<
              boolean | null | undefined
            >
          ).next(undefined);
          fixture.detectChanges();
          const component = fixture.debugElement.query(
            By.css('cx-configure-cart-entry')
          ).componentInstance;

          expect(component.readOnly).toBe(false);
        });

        it('should expose readonly$ as false in case readonly$ is null', () => {
          (
            mockCartItemContext.readonly$ as ReplaySubject<
              boolean | null | undefined
            >
          ).next(null);
          fixture.detectChanges();
          const component = fixture.debugElement.query(
            By.css('cx-configure-cart-entry')
          ).componentInstance;

          expect(component.readOnly).toBe(false);
        });

        it('should expose readonly$ as false in case readonly$ is false', () => {
          mockCartItemContext.readonly$?.next(false);
          fixture.detectChanges();
          const component = fixture.debugElement.query(
            By.css('cx-configure-cart-entry')
          ).componentInstance;

          expect(component.readOnly).toBe(false);
        });

        it('should expose readonly$ as true in case readonly$ is true', () => {
          mockCartItemContext.readonly$?.next(true);
          fixture.detectChanges();
          const component = fixture.debugElement.query(
            By.css('cx-configure-cart-entry')
          ).componentInstance;

          expect(component.readOnly).toBe(true);
        });
      });

      it('should prevent the rendering of "edit configuration" if context is SaveForLater', () => {
        mockCartItemContext.location$.next(PromotionLocation.SaveForLater);
        fixture.detectChanges();

        const htmlElementAfterChanges = fixture.nativeElement;
        expect(
          htmlElementAfterChanges.querySelectorAll('.cx-configure-cart-entry')
            .length
        ).toBe(0);
      });

      it('should allow the rendering of "edit configuration" if context is active cart', () => {
        mockCartItemContext.location$.next(PromotionLocation.ActiveCart);
        (
          mockCartItemContext.readonly$ as ReplaySubject<
            boolean | null | undefined
          >
        ).next(null);
        fixture.detectChanges();

        const htmlElementAfterChanges = fixture.nativeElement;
        expect(
          htmlElementAfterChanges.querySelectorAll('cx-configure-cart-entry')
            .length
        ).toBe(1);
      });

      it('should disable the edit configuration link when the quantity control is disabled after render', () => {
        mockCartItemContext.location$.next(PromotionLocation.ActiveCart);
        mockCartItemContext.readonly$.next(false);
        const quantityControl = new UntypedFormControl();
        mockCartItemContext.quantityControl$.next(quantityControl);
        fixture.detectChanges();

        const getLinkComponent = () =>
          fixture.debugElement.query(By.css('cx-configure-cart-entry'))
            .componentInstance;

        expect(getLinkComponent().disabled).toBe(false);

        quantityControl.disable({ emitEvent: false });
        // Same FormControl reference: default CD must refresh [disabled] without
        // fixture.detectChanges() (triggers dev-mode NG0100 on this binding).
        changeDetectorRef.detectChanges();

        expect(getLinkComponent().disabled).toBe(true);
      });
    });

    describe('Accessibility', () => {
      beforeEach(() => {
        mockCartItemContext.item$.next({
          statusSummaryList: undefined,
          configurationInfos: [
            {
              configurationLabel: 'Color',
              configurationValue: 'Blue',
              configuratorType: ConfiguratorType.VARIANT,
              status: 'WARNING',
            },
          ],
        });
        mockCartItemContext.readonly$.next(false);

        fixture.detectChanges();
      });

      it("should contain span element with class name 'cx-visually-hidden' that contains a hidden introduction", function () {
        CommonConfiguratorTestUtilsService.expectElementContainsA11y(
          expect,
          htmlElem,
          'span',
          'cx-visually-hidden',
          0,
          undefined,
          undefined,
          'configurator.a11y.cartEntryInfoIntro'
        );
      });

      it("should contain div element with 'cx-configuration-info' and aria-describedby attribute that refers to a corresponding attribute-value pair", () => {
        CommonConfiguratorTestUtilsService.expectElementContainsA11y(
          expect,
          htmlElem,
          'div',
          'cx-configuration-info',
          undefined,
          'aria-describedby',
          'cx-configuration-hidden-info-0'
        );
      });

      it("should contain span element with class name 'cx-visually-hidden' that refers to a corresponding attribute-value pair", () => {
        CommonConfiguratorTestUtilsService.expectElementContainsA11y(
          expect,
          htmlElem,
          'span',
          'cx-visually-hidden',
          1,
          undefined,
          undefined,
          'configurator.a11y.cartEntryInfo'
        );
      });

      it('should contain div elements for label and value with corresponding content', () => {
        CommonConfiguratorTestUtilsService.expectElementContainsA11y(
          expect,
          htmlElem,
          'div',
          'cx-label',
          undefined,
          'aria-hidden',
          'true',
          'Color'
        );

        CommonConfiguratorTestUtilsService.expectElementContainsA11y(
          expect,
          htmlElem,
          'div',
          'cx-value',
          undefined,
          'aria-hidden',
          'true',
          'Blue'
        );
      });
    });
  });
});

describe('ConfiguratorCartEntryInfoComponent without cart item context', () => {
  let component: ConfiguratorCartEntryInfoComponent;
  let fixture: ComponentFixture<ConfiguratorCartEntryInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfiguratorCartEntryInfoComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ConfiguratorCartEntryInfoComponent);
    component = fixture.componentInstance;
  });

  it('should contain empty observables for orderEntry, quantityControl and readOnly', () => {
    expect(component).toBeTruthy();
    expect(component.orderEntry$).toBe(EMPTY);
    expect(component.quantityControl$).toBe(EMPTY);
    expect(component.readonly$).toBe(EMPTY);
  });
});
