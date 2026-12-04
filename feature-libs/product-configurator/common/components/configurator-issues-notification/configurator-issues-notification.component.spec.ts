import { ChangeDetectorRef, Component, Input } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UntypedFormControl } from '@angular/forms';
import { By } from '@angular/platform-browser';
import {
  CartItemContext,
  OrderEntry,
  PromotionLocation,
} from '@spartacus/cart/base/root';
import { I18nTestingModule, TranslatePipe } from '@spartacus/core';
import {
  MockFeatureTogglesController,
  provideMockFeatureToggles,
} from 'core-libs/core/src/features-config/feature-toggles/testing';
import { IconComponent, IconTestingModule } from '@spartacus/storefront';
import { BehaviorSubject, EMPTY, ReplaySubject } from 'rxjs';
import { take, toArray } from 'rxjs/operators';
import { CommonConfiguratorTestUtilsService } from '../../testing/common-configurator-test-utils.service';
import { ConfigureCartEntryComponent } from '../configure-cart-entry';
import {
  ConfigurationInfo,
  OrderEntryStatus,
  StatusSummary,
} from './../../core/model/common-configurator.model';
import { ConfiguratorIssuesNotificationComponent } from './configurator-issues-notification.component';

@Component({
  selector: 'cx-configure-cart-entry',
  template: '',
})
class MockConfigureCartEntryComponent {
  @Input() cartEntry: OrderEntry;
  @Input() readOnly: boolean;
  @Input() msgBanner: boolean;
  @Input() disabled: boolean;
}

class MockCartItemContext implements Partial<CartItemContext> {
  item$ = new ReplaySubject<OrderEntry>(1);
  readonly$ = new ReplaySubject<boolean>(1);
  quantityControl$ = new ReplaySubject<UntypedFormControl>(1);
  location$ = new BehaviorSubject<PromotionLocation>(
    PromotionLocation.ActiveCart
  );
}

describe('ConfigureIssuesNotificationComponent', () => {
  let component: ConfiguratorIssuesNotificationComponent;
  let fixture: ComponentFixture<ConfiguratorIssuesNotificationComponent>;
  let changeDetectorRef: ChangeDetectorRef;
  let htmlElem: HTMLElement;
  let mockCartItemContext: MockCartItemContext;

  function emitNewContextValue(testData: {
    statusSummary: StatusSummary[];
    configurationInfos: ConfigurationInfo[];
    readOnly: boolean;
    productConfigurable: boolean;
  }) {
    mockCartItemContext.item$.next({
      statusSummaryList: testData.statusSummary,
      configurationInfos: testData.configurationInfos,
      product: { configurable: testData.productConfigurable ?? true },
      entryNumber: 0,
    });
    mockCartItemContext.readonly$.next(testData.readOnly);
    mockCartItemContext.quantityControl$.next(new UntypedFormControl());
  }
  describe('with cart item context', () => {
    let featureToggles: MockFeatureTogglesController;

    beforeEach(async () => {
      await TestBed.configureTestingModule({
        imports: [ConfiguratorIssuesNotificationComponent],
        providers: [
          { provide: CartItemContext, useClass: MockCartItemContext },
          ...provideMockFeatureToggles({
            productConfiguratorAlertRestyling: true,
          }),
        ],
      })
        .overrideComponent(ConfiguratorIssuesNotificationComponent, {
          remove: {
            imports: [
              TranslatePipe,
              IconComponent,
              ConfigureCartEntryComponent,
            ],
          },
          add: {
            imports: [
              I18nTestingModule,
              IconTestingModule,
              MockConfigureCartEntryComponent,
            ],
          },
        })
        .compileComponents();
    });

    beforeEach(() => {
      featureToggles = TestBed.inject(MockFeatureTogglesController);
      featureToggles.set('productConfiguratorAlertRestyling', true);
      fixture = TestBed.createComponent(
        ConfiguratorIssuesNotificationComponent
      );
      component = fixture.componentInstance;
      changeDetectorRef = fixture.componentRef.injector.get(ChangeDetectorRef);
      htmlElem = fixture.nativeElement;
      mockCartItemContext = TestBed.inject(
        CartItemContext
      ) as MockCartItemContext;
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

    it('should display configure from cart in case issues are present', () => {
      emitNewContextValue({
        statusSummary: [{ numberOfIssues: 2, status: OrderEntryStatus.Error }],
        configurationInfos: [],
        readOnly: false,
        productConfigurable: true,
      });

      fixture.detectChanges();

      expect(
        htmlElem.querySelectorAll('cx-configure-cart-entry').length
      ).toBeGreaterThan(0);
    });

    describe('productConfiguratorAlertRestyling', () => {
      const issueContext = {
        statusSummary: [{ numberOfIssues: 2, status: OrderEntryStatus.Error }],
        configurationInfos: [] as ConfigurationInfo[],
        readOnly: false,
        productConfigurable: true,
      };

      it('should render Spartacus alert markup when enabled', () => {
        emitNewContextValue(issueContext);
        featureToggles.set('productConfiguratorAlertRestyling', true);
        fixture.detectChanges();
        CommonConfiguratorTestUtilsService.expectElementPresent(
          expect,
          htmlElem,
          '.alert.alert-danger'
        );
      });

      it('should render legacy markup when disabled', () => {
        emitNewContextValue(issueContext);
        featureToggles.set('productConfiguratorAlertRestyling', false);
        fixture.detectChanges();
        CommonConfiguratorTestUtilsService.expectElementNotPresent(
          expect,
          htmlElem,
          '.alert'
        );
        CommonConfiguratorTestUtilsService.expectElementPresent(
          expect,
          htmlElem,
          'cx-icon'
        );
      });
    });

    it('should not display configure from cart in case issues are present but product not configurable', () => {
      emitNewContextValue({
        statusSummary: [{ numberOfIssues: 2, status: OrderEntryStatus.Error }],
        configurationInfos: [],
        readOnly: false,
        productConfigurable: false,
      });

      fixture.detectChanges();

      expect(htmlElem.querySelectorAll('cx-configure-cart-entry').length).toBe(
        0
      );
    });

    it('should return false if number of issues of ERROR status is = 0', () => {
      emitNewContextValue({
        statusSummary: [
          { numberOfIssues: 2, status: OrderEntryStatus.Success },
        ],
        configurationInfos: [],
        readOnly: false,
        productConfigurable: true,
      });

      fixture.detectChanges();
      expect(htmlElem.querySelectorAll('cx-configure-cart-entry').length).toBe(
        0
      );
    });

    describe('hasIssues with configuratorIssuesNotificationForConfigurableOnly toggle', () => {
      const errorEntry: OrderEntry = {
        statusSummaryList: [
          { numberOfIssues: 2, status: OrderEntryStatus.Error },
        ],
        product: { configurable: false },
      };

      it('should report issues for a non-configurable product when the toggle is off', () => {
        component[
          'featureToggles'
        ].configuratorIssuesNotificationForConfigurableOnly = false;
        expect(component.hasIssues(errorEntry)).toBe(true);
      });

      it('should NOT report issues for a non-configurable product when the toggle is on', () => {
        component[
          'featureToggles'
        ].configuratorIssuesNotificationForConfigurableOnly = true;
        expect(component.hasIssues(errorEntry)).toBe(false);
      });

      it('should still report issues for a configurable product when the toggle is on', () => {
        component[
          'featureToggles'
        ].configuratorIssuesNotificationForConfigurableOnly = true;
        expect(
          component.hasIssues({
            ...errorEntry,
            product: { configurable: true },
          })
        ).toBe(true);
      });
    });

    describe('shouldShowButton', () => {
      beforeEach(() => {
        const quantityControl = new UntypedFormControl();

        mockCartItemContext.quantityControl$.next(quantityControl);
        mockCartItemContext.item$.next({
          statusSummaryList: [
            { numberOfIssues: 2, status: OrderEntryStatus.Error },
          ],
          product: { configurable: true },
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
          mockCartItemContext.readonly$.next(false);
          fixture.detectChanges();
          const component = fixture.debugElement.query(
            By.css('cx-configure-cart-entry')
          ).componentInstance;

          expect(component.readOnly).toBe(false);
        });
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
        fixture.detectChanges();

        const htmlElementAfterChanges = fixture.nativeElement;
        expect(
          htmlElementAfterChanges.querySelectorAll('cx-configure-cart-entry')
            .length
        ).toBe(1);
      });

      it('should prevent the rendering of "edit configuration" in case readonly$ is true', () => {
        mockCartItemContext.location$.next(PromotionLocation.ActiveCart);
        mockCartItemContext.readonly$.next(true);

        fixture.detectChanges();

        const htmlElementAfterChanges = fixture.nativeElement;
        expect(
          htmlElementAfterChanges.querySelectorAll('.cx-configure-cart-entry')
            .length
        ).toBe(0);
      });
    });

    describe('Notification banner', () => {
      it('should contain div element with ID for error message containing cart entry number', function () {
        emitNewContextValue({
          statusSummary: [
            { numberOfIssues: 2, status: OrderEntryStatus.Error },
          ],
          configurationInfos: [],
          readOnly: false,
          productConfigurable: true,
        });

        fixture.detectChanges();

        CommonConfiguratorTestUtilsService.expectElementPresent(
          expect,
          htmlElem,
          '#cx-error-msg-0'
        );
      });
    });
  });
  describe('without cart item context', () => {
    beforeEach(async () => {
      await TestBed.configureTestingModule({
        imports: [ConfiguratorIssuesNotificationComponent],
        providers: [{ provide: CartItemContext, useValue: null }],
      })
        .overrideComponent(ConfiguratorIssuesNotificationComponent, {
          remove: {
            imports: [
              // TranslatePipe,  // Note: TranslatePipe is used as a pipe, not a component import
              // CxIconComponent,  // Note: These would be the real components if they existed
              // ConfigureCartEntryComponent,
            ],
          },
          add: {
            imports: [
              I18nTestingModule,
              IconTestingModule,
              MockConfigureCartEntryComponent,
            ],
          },
        })
        .compileComponents();
    });

    beforeEach(() => {
      fixture = TestBed.createComponent(
        ConfiguratorIssuesNotificationComponent
      );
      component = fixture.componentInstance;
    });

    it('should create', () => {
      expect(component).toBeTruthy();
    });

    it('should initialize its members with EMPTY', () => {
      expect(component.orderEntry$).toBe(EMPTY);
      expect(component.quantityControl$).toBe(EMPTY);
      expect(component.readonly$).toBe(EMPTY);
    });
  });
});
