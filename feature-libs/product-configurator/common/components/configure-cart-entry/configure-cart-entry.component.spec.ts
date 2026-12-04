import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink, RouterModule } from '@angular/router';
import { AbstractOrderContext } from '@spartacus/cart/base/components';
import { AbstractOrderType, OrderEntry } from '@spartacus/cart/base/root';
import {
  I18nTestingModule,
  RouterState,
  RoutingService,
  TranslatePipe,
  UrlPipe,
} from '@spartacus/core';
import {
  MockFeatureTogglesController,
  provideMockFeatureToggles,
} from 'core-libs/core/src/features-config/feature-toggles/testing';
import { UrlTestingModule } from 'core-libs/core/src/routing/configurable-routes/url-translation/testing/url-testing.module';
import { cold } from 'jasmine-marbles';
import { firstValueFrom, Observable, of } from 'rxjs';
import { delay, take } from 'rxjs/operators';
import {
  CommonConfigurator,
  ConfiguratorType,
  OrderEntryStatus,
  ReadOnlyPostfix,
} from '../../core/model/common-configurator.model';
import { CommonConfiguratorTestUtilsService } from '../../testing/common-configurator-test-utils.service';
import { ConfigureCartEntryComponent } from './configure-cart-entry.component';

const orderCode = '01008765';
const savedCartCode = '0108336';
const quoteCode = '01008764';
const productCode = 'PRODUCT_CODE';

class MockActivatedRoute {
  constructor(public snapshot: any) {}
}

class MockAbstractOrderContext {
  key$ = of({ id: quoteCode, type: AbstractOrderType.QUOTE });
}

const mockBaseRouterState: any = {
  state: {
    semanticRoute: 'home',
  },
};

let mockRouterState: RouterState;

class MockRoutingService {
  getRouterState(): Observable<RouterState> {
    return of(mockRouterState);
  }
}

describe('ConfigureCartEntryComponent', () => {
  let component: ConfigureCartEntryComponent;
  let fixture: ComponentFixture<ConfigureCartEntryComponent>;
  let htmlElem: HTMLElement;
  let featureToggles: MockFeatureTogglesController;
  const configuratorType = 'type';
  const orderOrCartEntry: OrderEntry = {};

  function configureTestingModule(): TestBed {
    return TestBed.configureTestingModule({
      imports: [RouterModule, ConfigureCartEntryComponent],
      providers: [
        { provide: ActivatedRoute, useValue: new MockActivatedRoute({}) },
        {
          provide: RoutingService,
          useClass: MockRoutingService,
        },
        ...provideMockFeatureToggles({
          productConfiguratorCPQContainer: false,
          productConfiguratorAlertRestyling: false,
        }),
      ],
    }).overrideComponent(ConfigureCartEntryComponent, {
      remove: { imports: [TranslatePipe, UrlPipe] },
      add: { imports: [I18nTestingModule, UrlTestingModule] },
    });
  }

  function assignTestArtifacts(): void {
    featureToggles = TestBed.inject(MockFeatureTogglesController);
    featureToggles.set('productConfiguratorCPQContainer', false);
    featureToggles.set('productConfiguratorAlertRestyling', false);
    mockRouterState = structuredClone(mockBaseRouterState);
    fixture = TestBed.createComponent(ConfigureCartEntryComponent);
    component = fixture.componentInstance;
    htmlElem = fixture.nativeElement;
    component.cartEntry = orderOrCartEntry;
  }

  describe('Without abstract order context', () => {
    beforeEach(async () => {
      await configureTestingModule().compileComponents();
      assignTestArtifacts();
    });

    it('should create component', () => {
      expect(component).toBeDefined();
    });

    describe('initialization', () => {
      it('should default abstractOrderKey to active cart in case context not provided', () => {
        fixture = TestBed.createComponent(ConfigureCartEntryComponent);
        component = fixture.componentInstance;
        expect(component.abstractOrderKey$).toBeObservable(
          cold('(a|)', { a: { type: AbstractOrderType.CART } })
        );
      });
    });
  });

  describe('getRoute', () => {
    beforeEach(async () => {
      await configureTestingModule().compileComponents();
      assignTestArtifacts();
    });

    it('should compile correct route for cart entry', () => {
      component.cartEntry = {
        entryNumber: 0,
        product: { configuratorType: configuratorType },
      };
      expect(component.getRoute()).toBe('configure' + configuratorType);
    });

    it('should compile correct route for order entry', () => {
      component.readOnly = true;
      component.cartEntry = {
        entryNumber: 0,
        product: { configuratorType: configuratorType },
      };
      expect(component.getRoute()).toBe('configureOverview' + configuratorType);
    });

    it('should compile correct route for read-only configurator type', () => {
      const readOnlyConfiguratorType = configuratorType + ReadOnlyPostfix;
      component.readOnly = true;
      component.cartEntry = {
        entryNumber: 0,
        product: { configuratorType: readOnlyConfiguratorType },
      };
      expect(component.getRoute()).toBe('configure' + readOnlyConfiguratorType);
    });
  });

  describe('getCpqContainerFragment', () => {
    beforeEach(async () => {
      await configureTestingModule().compileComponents();
      assignTestArtifacts();
      component.readOnly = true;
      component.rowId = 'row-1';
      component.cartEntry = {
        entryNumber: 0,
        product: { configuratorType: ConfiguratorType.CPQ },
      };
    });

    it('should return the row ID for a bundle line item link to the overview', () => {
      expect(component.getCpqContainerFragment()).toBe('row-1');
    });

    it('should return undefined for a link without row ID', () => {
      component.rowId = undefined;
      expect(component.getCpqContainerFragment()).toBeUndefined();
    });

    it('should return undefined for a bundle line item link to the configuration', () => {
      component.readOnly = false;
      expect(component.getCpqContainerFragment()).toBeUndefined();
    });

    it('should return undefined for a read-only configurator type', () => {
      component.cartEntry = {
        entryNumber: 0,
        product: { configuratorType: configuratorType + ReadOnlyPostfix },
      };
      expect(component.getCpqContainerFragment()).toBeUndefined();
    });

    it('should return undefined when resolving issues', () => {
      component.msgBanner = true;
      component.cartEntry = {
        entryNumber: 0,
        product: { configuratorType: ConfiguratorType.CPQ },
        statusSummaryList: [
          { status: OrderEntryStatus.Error, numberOfIssues: 3 },
        ],
      };
      expect(component.getCpqContainerFragment()).toBeUndefined();
    });
  });

  describe('getDisplayOnly', () => {
    beforeEach(async () => {
      await configureTestingModule().compileComponents();
      assignTestArtifacts();
    });
    it('should return true in case readOnly is true', () => {
      component.readOnly = true;
      expect(component.getDisplayOnly()).toBe(true);
    });

    it('should return true in case readOnly is false and product is undefined', () => {
      component.readOnly = false;
      component.cartEntry.product = {};
      expect(component.getDisplayOnly()).toBe(true);
    });

    it('should return true in case readOnly is false and configurator type is undefined', () => {
      component.readOnly = false;
      component.cartEntry.product = {
        configuratorType: undefined,
      };
      expect(component.getDisplayOnly()).toBe(true);
    });

    it('should return true in case readOnly is false and configurator type contains readOnly postfix', () => {
      component.readOnly = false;
      component.cartEntry.product = {
        configuratorType: ConfiguratorType.VARIANT + ReadOnlyPostfix,
      };
      expect(component.getDisplayOnly()).toBe(true);
    });

    it('should return false in case readOnly is false and configurator type is CPQCONFIGURATOR', () => {
      component.readOnly = false;
      component.cartEntry.product = {
        configuratorType: ConfiguratorType.VARIANT,
      };
      expect(component.getDisplayOnly()).toBe(false);
    });
  });

  describe('isInCheckout', () => {
    beforeEach(async () => {
      await configureTestingModule().compileComponents();
      assignTestArtifacts();
    });
    it('should return false in case the url does not contain checkoutReviewOrder', async () => {
      component['isInCheckout']()
        .pipe(take(1), delay(0))
        .subscribe((isInCheckout) => {
          expect(isInCheckout).toBe(false);
        });
    });

    it('should return true in case the url contains checkoutReviewOrder in case one comes from the checkout', async () => {
      mockRouterState.state.semanticRoute = 'checkoutReviewOrder';
      component['isInCheckout']()
        .pipe(take(1), delay(0))
        .subscribe((isInCheckout) => {
          expect(isInCheckout).toBe(true);
        });
    });
  });

  describe('With abstract order context', () => {
    beforeEach(async () => {
      await configureTestingModule()
        .overrideProvider(AbstractOrderContext, {
          useValue: new MockAbstractOrderContext(),
        })
        .compileComponents();
      assignTestArtifacts();
    });

    it('should create component', () => {
      expect(component).toBeDefined();
    });

    describe('initialization', () => {
      it('should provide abstractOrderKey from context', () => {
        expect(component.abstractOrderKey$).toBeObservable(
          cold('(a|)', { a: { id: quoteCode, type: AbstractOrderType.QUOTE } })
        );
      });
    });

    describe('retrieveOwnerTypeFromAbstractOrderType', () => {
      it('should find correct owner type in case entry knows order', () => {
        component.readOnly = true;
        expect(
          component.retrieveOwnerTypeFromAbstractOrderType({
            type: AbstractOrderType.ORDER,
            id: orderCode,
          })
        ).toBe(CommonConfigurator.OwnerType.ORDER_ENTRY);
      });

      it('should find owner type quoteEntry in case entry is from quote', () => {
        component.readOnly = true;
        expect(
          component.retrieveOwnerTypeFromAbstractOrderType({
            type: AbstractOrderType.QUOTE,
            id: quoteCode,
          })
        ).toBe(CommonConfigurator.OwnerType.QUOTE_ENTRY);
      });

      it('should find correct owner type cartEntry in case entry is from cart', () => {
        expect(
          component.retrieveOwnerTypeFromAbstractOrderType({
            type: AbstractOrderType.CART,
          })
        ).toBe(CommonConfigurator.OwnerType.CART_ENTRY);
      });

      it('should find correct owner type saved cart entry in case entry is from saved cart', () => {
        component.readOnly = true;
        expect(
          component.retrieveOwnerTypeFromAbstractOrderType({
            type: AbstractOrderType.SAVED_CART,
            id: savedCartCode,
          })
        ).toBe(CommonConfigurator.OwnerType.SAVED_CART_ENTRY);
      });
    });

    describe('retrieveEntityKey', () => {
      it('should take order code into account in case entry is owned by order', () => {
        component.cartEntry = { entryNumber: 0 };
        expect(
          component.retrieveEntityKey({
            type: AbstractOrderType.ORDER,
            id: orderCode,
          })
        ).toBe(orderCode + '+0');
      });

      it('should take quote code into account in case entry is from quote', () => {
        component.cartEntry = { entryNumber: 0 };
        expect(
          component.retrieveEntityKey({
            type: AbstractOrderType.QUOTE,
            id: quoteCode,
          })
        ).toBe(quoteCode + '+0');
      });

      it('should find correct entity key for saved cart entry', () => {
        component.cartEntry = { entryNumber: 0 };

        expect(
          component.retrieveEntityKey({
            type: AbstractOrderType.SAVED_CART,
            id: savedCartCode,
          })
        ).toBe(savedCartCode + '+0');
      });

      it('should find correct entity key for active cart entry', () => {
        component.cartEntry = { entryNumber: 0 };

        expect(
          component.retrieveEntityKey({
            type: AbstractOrderType.CART,
          })
        ).toBe('0');
      });

      it('should throw error if entry number not present in entry', () => {
        component.cartEntry = {};
        expect(() =>
          component.retrieveEntityKey({
            type: AbstractOrderType.CART,
          })
        ).toThrow();
      });
    });

    describe('getDisplayOnly', () => {
      it('should derive result from component if available', () => {
        component.readOnly = true;
        expect(component.getDisplayOnly()).toBe(true);
      });
    });

    describe('isDisabled', () => {
      it("should return 'false' for disabled when readOnly true", () => {
        component.readOnly = true;
        expect(component.isDisabled()).toBe(false);
      });

      it('should return disabled value when readOnly false', () => {
        component.readOnly = false;
        component.disabled = true;
        expect(component.isDisabled()).toBe(component.disabled);
      });
    });

    describe('Link text', () => {
      it("should be 'Display Configuration' in case component is included in readOnly mode", () => {
        component.readOnly = true;
        component.cartEntry = {
          entryNumber: 0,
          product: { configuratorType: configuratorType },
        };
        fixture.detectChanges();
        CommonConfiguratorTestUtilsService.expectElementToContainText(
          expect,
          htmlElem,
          'a',
          'configurator.header.displayConfiguration'
        );
      });

      it("should be 'Edit Configuration' in case component is included in edit mode", () => {
        component.readOnly = false;
        component.disabled = false;
        component.msgBanner = false;
        component.cartEntry = {
          entryNumber: 0,
          product: { configuratorType: configuratorType },
        };
        fixture.detectChanges();
        CommonConfiguratorTestUtilsService.expectElementToContainText(
          expect,
          htmlElem,
          'a',
          'configurator.header.editConfiguration'
        );
      });

      it("should be 'Edit Configuration' in edit mode for configurator type CPQCONFIGURATOR", () => {
        component.readOnly = false;
        component.disabled = false;
        component.msgBanner = false;
        component.cartEntry = {
          entryNumber: 0,
          product: { configuratorType: ConfiguratorType.VARIANT },
        };
        fixture.detectChanges();
        CommonConfiguratorTestUtilsService.expectElementToContainText(
          expect,
          htmlElem,
          'a',
          'configurator.header.editConfiguration'
        );
      });

      it("should be 'Edit Configuration' for CPQ when productConfiguratorCPQContainer is disabled", () => {
        component.readOnly = false;
        component.disabled = false;
        component.msgBanner = false;
        component.cartEntry = {
          entryNumber: 0,
          product: { configuratorType: ConfiguratorType.CPQ },
        };
        fixture.detectChanges();
        CommonConfiguratorTestUtilsService.expectElementToContainText(
          expect,
          htmlElem,
          'a',
          'configurator.header.editConfiguration'
        );
      });

      describe('with productConfiguratorCPQContainer enabled', () => {
        beforeEach(() => {
          featureToggles.set('productConfiguratorCPQContainer', true);
          featureToggles.set('productConfiguratorAlertRestyling', true);
        });

        it("should be 'Edit Bundle Configuration' in edit mode for configurator type CLOUDCPQCONFIGURATOR", () => {
          component.readOnly = false;
          component.disabled = false;
          component.msgBanner = false;
          component.cartEntry = {
            entryNumber: 0,
            product: { configuratorType: ConfiguratorType.CPQ },
          };
          fixture.detectChanges();
          CommonConfiguratorTestUtilsService.expectElementToContainText(
            expect,
            htmlElem,
            'button',
            'configurator.header.editBundleConfiguration'
          );
        });

        it("should be 'Edit Product Configuration' for a bundle line item link", () => {
          component.readOnly = false;
          component.disabled = false;
          component.msgBanner = false;
          component.rowId = 'row-1';
          component.cartEntry = {
            entryNumber: 0,
            product: { configuratorType: ConfiguratorType.CPQ },
          };
          fixture.detectChanges();
          CommonConfiguratorTestUtilsService.expectElementToContainText(
            expect,
            htmlElem,
            'button',
            'configurator.header.editProductConfiguration'
          );
        });

        it("should be 'Display Bundle Configuration' for a bundle overview link", () => {
          component.readOnly = true;
          component.isBundleOverviewLink = true;
          component.cartEntry = {
            entryNumber: 0,
            product: { configuratorType: configuratorType },
          };
          fixture.detectChanges();
          CommonConfiguratorTestUtilsService.expectElementToContainText(
            expect,
            htmlElem,
            'button',
            'configurator.header.displayBundleConfiguration'
          );
        });
      });

      it("should be 'Resolve Issues' in case component is used in banner", () => {
        component.readOnly = false;
        component.msgBanner = true;
        component.cartEntry = {
          entryNumber: 0,
          product: { configuratorType: configuratorType },
        };
        fixture.detectChanges();
        CommonConfiguratorTestUtilsService.expectElementToContainText(
          expect,
          htmlElem,
          'a',
          'configurator.header.resolveIssues'
        );
      });
    });

    describe('a', () => {
      it('should be disabled in case corresponding component attribute is disabled', () => {
        component.disabled = true;
        component.cartEntry = {
          entryNumber: 0,
          product: { configuratorType: configuratorType },
        };
        fixture.detectChanges();

        CommonConfiguratorTestUtilsService.expectElementPresent(
          expect,
          htmlElem,
          'label.disabled-link'
        );

        CommonConfiguratorTestUtilsService.expectElementNotPresent(
          expect,
          htmlElem,
          'a.link'
        );
      });

      it('should be enabled in case corresponding component attribute is enabled', () => {
        component.disabled = false;
        component.cartEntry = {
          entryNumber: 0,
          product: { configuratorType: configuratorType },
        };
        fixture.detectChanges();
        CommonConfiguratorTestUtilsService.expectElementPresent(
          expect,
          htmlElem,
          'a.link'
        );

        CommonConfiguratorTestUtilsService.expectElementNotPresent(
          expect,
          htmlElem,
          'label.disabled-link'
        );
      });

      describe('productConfiguratorCPQContainer feature toggle', () => {
        it('should render link text when productConfiguratorCPQContainer is disabled', () => {
          component.disabled = true;
          component.cartEntry = {
            entryNumber: 0,
            product: { configuratorType: ConfiguratorType.CPQ },
          };
          fixture.detectChanges();

          CommonConfiguratorTestUtilsService.expectElementToContainText(
            expect,
            htmlElem,
            'label.disabled-link',
            'configurator.header.editConfiguration'
          );
          CommonConfiguratorTestUtilsService.expectElementNotPresent(
            expect,
            htmlElem,
            'a.link'
          );
        });

        it('should render CPQ container link text when productConfiguratorCPQContainer is enabled', async () => {
          TestBed.resetTestingModule();
          await configureTestingModule()
            .overrideProvider(AbstractOrderContext, {
              useValue: new MockAbstractOrderContext(),
            })
            .compileComponents();
          TestBed.inject(MockFeatureTogglesController).set(
            'productConfiguratorCPQContainer',
            true
          );
          fixture = TestBed.createComponent(ConfigureCartEntryComponent);
          component = fixture.componentInstance;
          htmlElem = fixture.nativeElement;
          component.disabled = true;
          component.readOnly = false;
          component.cartEntry = {
            entryNumber: 0,
            product: { configuratorType: ConfiguratorType.CPQ },
          };
          expect(component.isDisabled()).toBe(true);
          fixture.detectChanges();

          CommonConfiguratorTestUtilsService.expectElementToContainText(
            expect,
            htmlElem,
            'label.disabled-link',
            'configurator.header.editBundleConfiguration'
          );
          CommonConfiguratorTestUtilsService.expectElementNotPresent(
            expect,
            htmlElem,
            'a.link'
          );
          CommonConfiguratorTestUtilsService.expectElementNotPresent(
            expect,
            htmlElem,
            'button.link'
          );
        });

        it('should render a button when productConfiguratorCPQContainer and productConfiguratorAlertRestyling are enabled', () => {
          featureToggles.set('productConfiguratorCPQContainer', true);
          featureToggles.set('productConfiguratorAlertRestyling', true);
          component.disabled = false;
          component.readOnly = false;
          component.cartEntry = {
            entryNumber: 0,
            product: { configuratorType: ConfiguratorType.CPQ },
          };
          fixture.detectChanges();

          CommonConfiguratorTestUtilsService.expectElementPresent(
            expect,
            htmlElem,
            'button.link.cx-action-link'
          );
          CommonConfiguratorTestUtilsService.expectElementNotPresent(
            expect,
            htmlElem,
            'a.link.cx-action-link'
          );
        });

        it('should render an anchor when productConfiguratorCPQContainer is enabled and productConfiguratorAlertRestyling is disabled', () => {
          featureToggles.set('productConfiguratorCPQContainer', true);
          featureToggles.set('productConfiguratorAlertRestyling', false);
          component.disabled = false;
          component.readOnly = false;
          component.cartEntry = {
            entryNumber: 0,
            product: { configuratorType: ConfiguratorType.CPQ },
          };
          fixture.detectChanges();

          CommonConfiguratorTestUtilsService.expectElementPresent(
            expect,
            htmlElem,
            'a.link.cx-action-link'
          );
          CommonConfiguratorTestUtilsService.expectElementNotPresent(
            expect,
            htmlElem,
            'button.link.cx-action-link'
          );
        });

        describe('productConfiguratorAlertRestyling feature toggle', () => {
          beforeEach(() => {
            component.disabled = false;
            component.readOnly = false;
            component.cartEntry = {
              entryNumber: 0,
              product: { configuratorType: configuratorType },
            };
          });

          it('should render an anchor on the legacy link path when alert restyling is disabled', () => {
            featureToggles.set('productConfiguratorCPQContainer', false);
            featureToggles.set('productConfiguratorAlertRestyling', false);
            fixture.detectChanges();

            CommonConfiguratorTestUtilsService.expectElementPresent(
              expect,
              htmlElem,
              'a.link.cx-action-link'
            );
            CommonConfiguratorTestUtilsService.expectElementNotPresent(
              expect,
              htmlElem,
              'button.link.cx-action-link'
            );
          });

          it('should render a button on the legacy link path when alert restyling is enabled', () => {
            featureToggles.set('productConfiguratorCPQContainer', false);
            featureToggles.set('productConfiguratorAlertRestyling', true);
            fixture.detectChanges();

            CommonConfiguratorTestUtilsService.expectElementPresent(
              expect,
              htmlElem,
              'button.link.cx-action-link'
            );
            CommonConfiguratorTestUtilsService.expectElementNotPresent(
              expect,
              htmlElem,
              'a.link.cx-action-link'
            );
          });
        });

        describe('fragment of a bundle line item link to the overview', () => {
          function getRouterLink(): RouterLink {
            return fixture.debugElement
              .query(By.directive(RouterLink))
              .injector.get(RouterLink);
          }

          beforeEach(() => {
            component.readOnly = true;
            component.rowId = 'row-1';
            component.cartEntry = {
              entryNumber: 0,
              product: { configuratorType: ConfiguratorType.CPQ },
            };
          });

          it('should be the row ID when productConfiguratorCPQContainer is enabled', () => {
            featureToggles.set('productConfiguratorCPQContainer', true);
            fixture.detectChanges();
            expect(getRouterLink().fragment).toBe('row-1');
          });

          it('should not be set when productConfiguratorCPQContainer is disabled', () => {
            fixture.detectChanges();
            expect(getRouterLink().fragment).toBeUndefined();
          });
        });
      });
    });

    describe('getResolveIssuesA11yDescription', () => {
      it("should return 'undefined' if the expected conditions are not met", () => {
        component.readOnly = true;
        component.msgBanner = true;
        component.cartEntry = {
          entryNumber: 0,
          product: { configuratorType: configuratorType },
        };
        fixture.detectChanges();
        expect(component.getResolveIssuesA11yDescription()).toBeUndefined();
      });

      it('should return ID for error message containing cart entry number for a HTML element if the expected conditions are met', () => {
        component.readOnly = false;
        component.msgBanner = true;
        component.cartEntry = {
          entryNumber: 0,
          product: { configuratorType: configuratorType },
        };
        fixture.detectChanges();
        expect(component.getResolveIssuesA11yDescription()).toEqual(
          'cx-error-msg-0'
        );
      });

      it('should return the provided a11yDescriptionId with precedence', () => {
        component.readOnly = true;
        component.msgBanner = false;
        component.a11yDescriptionId = 'cx-item-list-info-3';
        component.cartEntry = {
          entryNumber: 0,
          product: { configuratorType: configuratorType },
        };
        fixture.detectChanges();
        expect(component.getResolveIssuesA11yDescription()).toEqual(
          'cx-item-list-info-3'
        );
      });
    });

    describe('queryParam$', () => {
      it('should contain "navigateToCheckout" parameter in case the navigation to the cart is relevant', async () => {
        mockRouterState.state.semanticRoute = 'checkoutReviewOrder';
        component.queryParams$
          .pipe(take(1), delay(0))
          .subscribe((queryParams) => {
            expect(queryParams.navigateToCheckout).toBe(true);
          });
      });

      it('should set "isBundleOverview" for a bundle overview link', async () => {
        component.isBundleOverviewLink = true;
        component.cpqContainerQueryParams$
          .pipe(take(1), delay(0))
          .subscribe((queryParams) => {
            expect(queryParams.isBundleOverview).toBe(true);
          });
      });

      it('should not set "isBundleOverview" for a regular configuration link', async () => {
        component.isBundleOverviewLink = false;
        component.cpqContainerQueryParams$
          .pipe(take(1), delay(0))
          .subscribe((queryParams) => {
            expect(queryParams.isBundleOverview).toBe(false);
          });
      });

      it('should not set "isBundleOverview" for a bundle overview link when in checkout', async () => {
        mockRouterState.state.semanticRoute = 'checkoutReviewOrder';
        component.isBundleOverviewLink = true;
        component.cpqContainerQueryParams$
          .pipe(take(1), delay(0))
          .subscribe((queryParams) => {
            expect(queryParams.isBundleOverview).toBe(false);
            expect(queryParams.navigateToCheckout).toBe(true);
          });
      });

      it('should contain "productCode" parameter in case product code is relevant', async () => {
        component.cartEntry = {
          entryNumber: 0,
          product: { configuratorType: configuratorType, code: productCode },
        };
        fixture.detectChanges();
        const queryParams = await firstValueFrom(component.queryParams$);
        expect(queryParams.productCode).toBe(productCode);
      });

      it('should contain "rowId" and omit "productCode" for a bundle line item link', async () => {
        component.rowId = 'row-abc';
        component.cartEntry = {
          entryNumber: 0,
          product: { configuratorType: configuratorType, code: productCode },
        };
        fixture.detectChanges();
        const queryParams = await firstValueFrom(
          component.cpqContainerQueryParams$
        );
        expect(queryParams.rowId).toBe('row-abc');
        expect(queryParams.productCode).toBeUndefined();
      });

      it('should not contain "resolveIssues" parameter in case no issues exist', async () => {
        component.readOnly = false;
        component.msgBanner = false;
        component.cartEntry = {
          entryNumber: 0,
          product: { configuratorType: configuratorType, code: productCode },
        };
        fixture.detectChanges();
        component.queryParams$
          .pipe(take(1), delay(0))
          .subscribe((queryParams) => {
            expect(queryParams.resolveIssues).toBe(false);
          });
      });

      it('should contain "resolveIssues" parameter in case issues exist', async () => {
        component.readOnly = false;
        component.msgBanner = true;
        component.cartEntry = {
          entryNumber: 0,
          product: { configuratorType: configuratorType, code: productCode },
          statusSummaryList: [
            { status: OrderEntryStatus.Error, numberOfIssues: 3 },
          ],
        };
        fixture.detectChanges();
        component.queryParams$
          .pipe(take(1), delay(0))
          .subscribe((queryParams) => {
            expect(queryParams.resolveIssues).toBe(true);
          });
      });

      it('should omit "rowId" when resolving issues from the cart banner', async () => {
        component.readOnly = false;
        component.msgBanner = true;
        component.rowId = 'row-abc';
        component.cartEntry = {
          entryNumber: 0,
          product: { configuratorType: configuratorType, code: productCode },
          statusSummaryList: [
            { status: OrderEntryStatus.Error, numberOfIssues: 3 },
          ],
        };
        fixture.detectChanges();
        const queryParams = await firstValueFrom(
          component.cpqContainerQueryParams$
        );
        expect(queryParams.resolveIssues).toBe(true);
        expect(queryParams.rowId).toBeUndefined();
      });
    });

    describe('Accessibility', () => {
      it('should contain link element with ID for error message containing cart entry number and aria-describedby attribute that refers to the corresponding resolve issue message', function () {
        component.readOnly = false;
        component.msgBanner = true;
        component.cartEntry = {
          entryNumber: 0,
          product: { configuratorType: configuratorType },
        };
        fixture.detectChanges();

        CommonConfiguratorTestUtilsService.expectElementContainsA11y(
          expect,
          htmlElem,
          'a',
          'cx-action-link',
          undefined,
          'aria-describedby',
          'cx-error-msg-0'
        );
      });

      it('should not render aria-label when productConfiguratorCPQContainer is disabled', () => {
        component.readOnly = false;
        component.msgBanner = false;
        component.cartEntry = {
          entryNumber: 0,
          product: { configuratorType: ConfiguratorType.CPQ, name: 'Train' },
        };
        fixture.detectChanges();
        expect(htmlElem.querySelector('a')?.hasAttribute('aria-label')).toBe(
          false
        );
      });

      describe('with productConfiguratorCPQContainer enabled', () => {
        beforeEach(() => {
          featureToggles.set('productConfiguratorCPQContainer', true);
          featureToggles.set('productConfiguratorAlertRestyling', true);
          component.readOnly = false;
          component.disabled = false;
          component.msgBanner = false;
        });

        it("should render aria-label 'Edit Bundle Configuration for' the product of the cart entry", () => {
          component.cartEntry = {
            entryNumber: 0,
            product: { configuratorType: ConfiguratorType.CPQ, name: 'Train' },
          };
          fixture.detectChanges();
          CommonConfiguratorTestUtilsService.expectElementContainsA11y(
            expect,
            htmlElem,
            'button',
            'cx-action-link',
            undefined,
            'aria-label',
            'configurator.a11y.editBundleConfigurationForProduct product:Train'
          );
        });

        it("should render aria-label 'Edit Product Configuration for' the given product name of a bundle line item", () => {
          component.rowId = 'row-1';
          component.productName = 'Locomotive';
          component.cartEntry = {
            entryNumber: 0,
            product: { configuratorType: ConfiguratorType.CPQ, name: 'Train' },
          };
          fixture.detectChanges();
          CommonConfiguratorTestUtilsService.expectElementContainsA11y(
            expect,
            htmlElem,
            'button',
            'cx-action-link',
            undefined,
            'aria-label',
            'configurator.a11y.editProductConfigurationForProduct product:Locomotive'
          );
        });

        it("should render aria-label 'Edit Configuration for' the product of a non-CPQ cart entry", () => {
          component.cartEntry = {
            entryNumber: 0,
            product: { configuratorType: configuratorType, name: 'Camera' },
          };
          fixture.detectChanges();
          CommonConfiguratorTestUtilsService.expectElementContainsA11y(
            expect,
            htmlElem,
            'button',
            'cx-action-link',
            undefined,
            'aria-label',
            'configurator.a11y.editConfigurationForProduct product:Camera'
          );
        });

        it("should render aria-label 'Resolve Issues for' the product of the cart entry and keep aria-describedby", () => {
          component.msgBanner = true;
          component.cartEntry = {
            entryNumber: 0,
            product: { configuratorType: ConfiguratorType.CPQ, name: 'Train' },
          };
          fixture.detectChanges();
          CommonConfiguratorTestUtilsService.expectElementContainsA11y(
            expect,
            htmlElem,
            'button',
            'cx-action-link',
            undefined,
            'aria-label',
            'configurator.a11y.resolveIssuesForProduct product:Train'
          );
          CommonConfiguratorTestUtilsService.expectElementContainsA11y(
            expect,
            htmlElem,
            'button',
            'cx-action-link',
            undefined,
            'aria-describedby',
            'cx-error-msg-0'
          );
        });

        it("should render aria-label 'Display Configuration for' the product in display only mode", () => {
          component.readOnly = true;
          component.cartEntry = {
            entryNumber: 0,
            product: { configuratorType: ConfiguratorType.CPQ, name: 'Train' },
          };
          fixture.detectChanges();
          CommonConfiguratorTestUtilsService.expectElementContainsA11y(
            expect,
            htmlElem,
            'button',
            'cx-action-link',
            undefined,
            'aria-label',
            'configurator.a11y.displayConfigurationForProduct product:Train'
          );
        });

        it('should not render aria-label for a bundle overview link', () => {
          component.readOnly = true;
          component.isBundleOverviewLink = true;
          component.cartEntry = {
            entryNumber: 0,
            product: { configuratorType: ConfiguratorType.CPQ, name: 'Train' },
          };
          fixture.detectChanges();
          expect(
            htmlElem.querySelector('button')?.hasAttribute('aria-label')
          ).toBe(false);
        });
      });

      describe('getCpqContainerLinkA11yResourceKey', () => {
        beforeEach(() => {
          component.readOnly = false;
          component.msgBanner = false;
          component.cartEntry = {
            entryNumber: 0,
            product: { configuratorType: ConfiguratorType.CPQ, name: 'Train' },
          };
        });

        it('should return undefined for a bundle overview link', () => {
          component.isBundleOverviewLink = true;
          expect(
            component.getCpqContainerLinkA11yResourceKey()
          ).toBeUndefined();
        });

        it('should return the display configuration key in display only mode, also for a resolve issues link', () => {
          component.readOnly = true;
          component.msgBanner = true;
          expect(component.getCpqContainerLinkA11yResourceKey()).toBe(
            'configurator.a11y.displayConfigurationForProduct'
          );
        });

        it('should return the resolve issues key for a resolve issues link', () => {
          component.msgBanner = true;
          expect(component.getCpqContainerLinkA11yResourceKey()).toBe(
            'configurator.a11y.resolveIssuesForProduct'
          );
        });

        it('should prefer the resolve issues key over the bundle line item key', () => {
          component.msgBanner = true;
          component.rowId = 'row-1';
          expect(component.getCpqContainerLinkA11yResourceKey()).toBe(
            'configurator.a11y.resolveIssuesForProduct'
          );
        });

        it('should return undefined if no product name is known', () => {
          component.cartEntry = {
            entryNumber: 0,
            product: { configuratorType: ConfiguratorType.CPQ },
          };
          expect(
            component.getCpqContainerLinkA11yResourceKey()
          ).toBeUndefined();
        });
      });

      describe('getLinkProductName', () => {
        it('should prefer the given product name', () => {
          component.productName = 'Locomotive';
          component.cartEntry = { product: { name: 'Train' } };
          expect(component.getLinkProductName()).toBe('Locomotive');
        });

        it('should fall back to the product name of the cart entry', () => {
          component.cartEntry = { product: { name: 'Train' } };
          expect(component.getLinkProductName()).toBe('Train');
        });
      });
    });
  });
});
