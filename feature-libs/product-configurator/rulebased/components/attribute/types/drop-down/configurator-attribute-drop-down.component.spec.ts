import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { ListboxValueChangeEvent } from '@angular/cdk/listbox';
import { STANDARD_DROPDOWN_BELOW_POSITIONS } from '@angular/cdk/overlay';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { StoreModule } from '@ngrx/store';
import {
  FeatureConfigService,
  FeatureLevelDirective,
  I18nTestingModule,
  LoggerTestingModule,
} from '@spartacus/core';
import {
  MockFeatureTogglesController,
  provideMockFeatureToggles,
} from 'core-libs/core/src/features-config/feature-toggles/testing';
import { ConfiguratorShowMoreComponent } from '@spartacus/product-configurator/rulebased';
import {
  FocusDirective,
  KeyboardFocusTestingModule,
} from '@spartacus/storefront';
import { MockFeatureLevelDirective } from 'core-libs/storefront/shared/test/mock-feature-level-directive';
import { Observable, of } from 'rxjs';
import { CommonConfiguratorTestUtilsService } from '../../../../../common/testing/common-configurator-test-utils.service';
import { ConfiguratorCommonsService } from '../../../../core/facade/configurator-commons.service';
import { Configurator } from '../../../../core/model/configurator.model';
import { CONFIGURATOR_FEATURE } from '../../../../core/state/configurator-state';
import { getConfiguratorReducers } from '../../../../core/state/reducers';
import { defaultNumericAttributeMetadata } from '../../../../testing/configurator-test-data';
import { ConfiguratorTestUtils } from '../../../../testing/configurator-test-utils';
import {
  ConfiguratorPriceComponent,
  ConfiguratorPriceComponentOptions,
} from '../../../price/configurator-price.component';
import { ConfiguratorStorefrontUtilsService } from '../../../service/configurator-storefront-utils.service';
import { ConfiguratorAttributeCompositionContext } from '../../composition/configurator-attribute-composition.model';
import { ConfiguratorAttributePriceChangeService } from '../../price-change/configurator-attribute-price-change.service';
import {
  ConfiguratorAttributeQuantityComponent,
  ConfiguratorAttributeQuantityComponentOptions,
} from '../../quantity/configurator-attribute-quantity.component';
import { ConfiguratorAttributeDropDownComponent } from './configurator-attribute-drop-down.component';

function createValue(
  code: string,
  name: string,
  isSelected: boolean,
  withPrice?: boolean
) {
  const value: Configurator.Value = {
    valueCode: code,
    valueDisplay: name,
    name: name,
    selected: isSelected,
    valuePrice: withPrice
      ? {
          currencyIso: 'EUR',
          value: 10,
        }
      : undefined,
  };
  return value;
}

function createListboxValueChangeEvent(
  value: readonly string[]
): ListboxValueChangeEvent<string> {
  return {
    value,
    listbox: {} as ListboxValueChangeEvent<string>['listbox'],
    option: null,
  };
}

@Component({
  selector: 'cx-configurator-attribute-quantity',
  template: '',
  imports: [ReactiveFormsModule, NgSelectModule, I18nTestingModule],
})
class MockConfiguratorAttributeQuantityComponent {
  @Input() quantityOptions: ConfiguratorAttributeQuantityComponentOptions;
  @Output() changeQuantity = new EventEmitter<number>();
}

@Component({
  selector: 'cx-configurator-price',
  template: '',
  imports: [ReactiveFormsModule, NgSelectModule, I18nTestingModule],
})
class MockConfiguratorPriceComponent {
  @Input() formula: ConfiguratorPriceComponentOptions;
}

@Component({
  selector: 'cx-configurator-show-more',
  template: '',
  imports: [ReactiveFormsModule, NgSelectModule, I18nTestingModule],
})
class MockConfiguratorShowMoreComponent {
  @Input() text: string;
  @Input() textSize = 60;
  @Input() productName: string;
  @Input() attributeLabel?: string;
  @Input() valueLabel?: string;
  @Input() itemLabel?: string;
}

class MockConfiguratorCommonsService {
  updateConfiguration(): void {}
  isConfigurationLoading(): Observable<boolean> {
    return of(false);
  }
}

let showRequiredErrorMessage: boolean;

class MockConfigUtilsService {
  isCartEntryOrGroupVisited(): Observable<boolean> {
    return of(showRequiredErrorMessage);
  }
}

class MockConfiguratorAttributePriceChangeService {
  getChangedPrices(): Observable<Record<string, Configurator.PriceDetails>[]> {
    return of([]);
  }
}

const ATTRIBUTE_VALUES_MISSING = 'attribute values are missing';

describe('ConfiguratorAttributeDropDownComponent', () => {
  let component: ConfiguratorAttributeDropDownComponent;
  let htmlElem: HTMLElement;
  let fixture: ComponentFixture<ConfiguratorAttributeDropDownComponent>;
  const ownerKey = 'theOwnerKey';
  const name = 'group1@attribute_1_1';
  const groupId = 'theGroupId';
  const selectedValue = 'selectedValue';

  function createComponentWithData(
    isCartEntryOrGroupVisited: boolean = true
  ): ConfiguratorAttributeDropDownComponent {
    showRequiredErrorMessage = isCartEntryOrGroupVisited;

    fixture = TestBed.createComponent(ConfiguratorAttributeDropDownComponent);
    htmlElem = fixture.nativeElement;
    component = fixture.componentInstance;
    const value1 = createValue(
      Configurator.RetractValueCode,
      'Please select a value',
      true,
      true
    );
    const value2 = createValue('2', 'value_1_1', false);
    const value3 = createValue('3', 'value_1_2', false);
    const values: Configurator.Value[] = [value1, value2, value3];

    component.attribute = {
      key: name,
      name: name,
      label: name,
      attrCode: 444,
      dataType: Configurator.DataType.USER_SELECTION_QTY_ATTRIBUTE_LEVEL,
      uiType: Configurator.UiType.DROPDOWN,
      selectedSingleValue: selectedValue,
      quantity: 1,
      groupId: groupId,
      required: true,
      incomplete: true,
      values,
    };
    return component;
  }

  beforeEach(async () => {
    TestBed.overrideComponent(ConfiguratorAttributeDropDownComponent, {
      set: {
        providers: [
          {
            provide: ConfiguratorAttributePriceChangeService,
            useClass: MockConfiguratorAttributePriceChangeService,
          },
        ],
      },
    });
    await TestBed.configureTestingModule({
      imports: [
        LoggerTestingModule,
        ReactiveFormsModule,
        NgSelectModule,
        StoreModule.forRoot({}),
        StoreModule.forFeature(CONFIGURATOR_FEATURE, getConfiguratorReducers),
        ConfiguratorAttributeDropDownComponent,
      ],
      providers: [
        {
          provide: ConfiguratorAttributeCompositionContext,
          useValue: ConfiguratorTestUtils.getAttributeContext(),
        },
        {
          provide: ConfiguratorCommonsService,
          useClass: MockConfiguratorCommonsService,
        },
        {
          provide: ConfiguratorStorefrontUtilsService,
          useClass: MockConfigUtilsService,
        },
        ...provideMockFeatureToggles({
          productConfiguratorDropDownList: false,
        }),
      ],
    })
      .overrideProvider(FeatureConfigService, {
        useFactory: () => {
          const ctrl = TestBed.inject(
            MockFeatureTogglesController
          ) as unknown as Record<string, unknown>;
          return {
            isEnabled: (feature: string) => {
              const negated = feature.startsWith('!');
              const key = negated ? feature.slice(1) : feature;
              const val = !!ctrl[key];
              return negated ? !val : val;
            },
            isLevel: () => false,
          };
        },
      })
      .overrideComponent(ConfiguratorAttributeDropDownComponent, {
        remove: {
          imports: [
            FocusDirective,
            ConfiguratorAttributeQuantityComponent,
            ConfiguratorPriceComponent,
            FeatureLevelDirective,
            ConfiguratorShowMoreComponent,
          ],
        },
        add: {
          imports: [
            KeyboardFocusTestingModule,
            MockConfiguratorAttributeQuantityComponent,
            MockConfiguratorPriceComponent,
            MockFeatureLevelDirective,
            MockConfiguratorShowMoreComponent,
          ],
        },
      })
      .overrideComponent(ConfiguratorAttributeDropDownComponent, {
        set: { changeDetection: ChangeDetectionStrategy.Default },
      })
      .compileComponents();
  });

  // jsdom does not implement the Popover API; without it the CDK falls back to the
  // body-level overlay container. Stub it so the inline popover path used in browsers is tested.
  // `scrollIntoView` is stubbed as well because CdkListbox scrolls the active option into view.
  const domMethods = ['showPopover', 'hidePopover', 'scrollIntoView'] as const;

  beforeEach(() => {
    domMethods.forEach((method) =>
      Object.defineProperty(HTMLElement.prototype, method, {
        configurable: true,
        writable: true,
        value: () => {},
      })
    );
  });

  afterEach(() => {
    domMethods.forEach(
      (method) => delete (HTMLElement.prototype as Partial<HTMLElement>)[method]
    );
  });

  it('should create', () => {
    createComponentWithData();
    fixture.detectChanges();
    expect(component).toBeTruthy();
    CommonConfiguratorTestUtilsService.expectElementPresent(
      expect,
      htmlElem,
      'select.cx-required-error-msg'
    );
  });

  it('should render an empty component in case showRequiredErrorMessage$ is `false`', () => {
    createComponentWithData(false);
    fixture.detectChanges();
    CommonConfiguratorTestUtilsService.expectElementNotPresent(
      expect,
      htmlElem,
      'select.cx-required-error-msg'
    );
  });

  it('should render cx-value-label-pair div', () => {
    createComponentWithData();
    fixture.detectChanges();
    CommonConfiguratorTestUtilsService.expectElementPresent(
      expect,
      htmlElem,
      '.cx-value-label-pair'
    );
  });

  it('should render description', () => {
    createComponentWithData();
    (component.attribute.values ?? [{ description: '' }])[0].description =
      'Here is a description at value level';
    fixture.detectChanges();
    CommonConfiguratorTestUtilsService.expectElementPresent(
      expect,
      htmlElem,
      'cx-configurator-show-more'
    );
  });

  it('should set selectedSingleValue on init', () => {
    createComponentWithData();
    fixture.detectChanges();
    expect(component.attributeDropDownForm.value).toEqual(selectedValue);
  });

  it('should call updateConfiguration on select', () => {
    createComponentWithData();
    fixture.detectChanges();
    component.ownerKey = ownerKey;
    vi.spyOn(component['configuratorCommonsService'], 'updateConfiguration');
    component.onSelect(component.attributeDropDownForm.value);
    expect(
      component['configuratorCommonsService'].updateConfiguration
    ).toHaveBeenCalledWith(
      ownerKey,
      {
        ...component.attribute,
        selectedSingleValue: component.attributeDropDownForm.value,
      },
      Configurator.UpdateType.ATTRIBUTE
    );
  });

  describe('attribute level', () => {
    beforeEach(() => {
      createComponentWithData();
    });

    it('should not display quantity and price in case attribute does not carry quantity', () => {
      component.attribute.dataType =
        Configurator.DataType.USER_SELECTION_NO_QTY;
      fixture.detectChanges();

      CommonConfiguratorTestUtilsService.expectElementNotPresent(
        expect,
        htmlElem,
        '.cx-attribute-level-quantity-price'
      );
    });

    it('should display quantity and no price in case value price not present', () => {
      component.attribute.quantity = 5;
      component.attribute.attributePriceTotal = {
        currencyIso: '$',
        formattedValue: '500.00$',
        value: 500,
      };

      const attributeValues = component.attribute.values;
      if (attributeValues) {
        attributeValues[0].selected = false;
        attributeValues[1].selected = true;
      } else {
        fail(ATTRIBUTE_VALUES_MISSING);
      }

      fixture.detectChanges();

      CommonConfiguratorTestUtilsService.expectElementPresent(
        expect,
        htmlElem,
        'cx-configurator-attribute-quantity'
      );

      CommonConfiguratorTestUtilsService.expectElementNotPresent(
        expect,
        htmlElem,
        '.cx-attribute-level-quantity-price cx-configurator-price'
      );
    });

    it('should display quantity and price in case attribute carries quantity and selected value has price', () => {
      component.attribute.quantity = 5;
      component.attribute.attributePriceTotal = {
        currencyIso: '$',
        formattedValue: '500.00$',
        value: 500,
      };
      if (component.attribute.values) {
        component.attribute.values[1].selected = true;
        component.attribute.values[1].valuePrice = {
          currencyIso: '$',
          formattedValue: '$100.00',
          value: 100,
        };
      } else {
        fail(ATTRIBUTE_VALUES_MISSING);
      }

      fixture.detectChanges();

      CommonConfiguratorTestUtilsService.expectElementPresent(
        expect,
        htmlElem,
        'cx-configurator-attribute-quantity'
      );

      CommonConfiguratorTestUtilsService.expectElementPresent(
        expect,
        htmlElem,
        '.cx-attribute-level-quantity-price cx-configurator-price'
      );
    });
  });

  describe('value level', () => {
    beforeEach(() => {
      createComponentWithData();
    });

    it('should not display quantity', () => {
      component.attribute.dataType =
        Configurator.DataType.USER_SELECTION_NO_QTY;
      fixture.detectChanges();
      CommonConfiguratorTestUtilsService.expectElementNotPresent(
        expect,
        htmlElem,
        'cx-configurator-attribute-quantity'
      );
    });

    it('should display price formula', () => {
      if (component.attribute.values) {
        component.attribute.values[0].valuePrice = {
          currencyIso: '$',
          formattedValue: '$100.00',
          value: 100,
        };
      } else {
        fail(ATTRIBUTE_VALUES_MISSING);
      }

      fixture.detectChanges();

      CommonConfiguratorTestUtilsService.expectElementPresent(
        expect,
        htmlElem,
        'cx-configurator-price'
      );
    });
  });

  describe('getSelectedValueDescription', () => {
    it('should return blank if no description provided at model level on any selected value', () => {
      createComponentWithData();
      fixture.detectChanges();
      component.attribute.values = [];
      expect(component.getSelectedValueDescription()).toBe('');
    });

    it('should return description of the selected value when present', () => {
      createComponentWithData();
      const values = component.attribute.values;
      if (values) {
        values[0].description = 'Selected value description';
      } else {
        fail(ATTRIBUTE_VALUES_MISSING);
      }
      expect(component.getSelectedValueDescription()).toBe(
        'Selected value description'
      );
    });
  });

  describe('component API', () => {
    beforeEach(() => {
      createComponentWithData();
      fixture.detectChanges();
    });

    it('should return empty listbox value when no option is selected', () => {
      const values = component.attribute.values;
      if (values) {
        values.forEach((v) => (v.selected = false));
      } else {
        fail(ATTRIBUTE_VALUES_MISSING);
      }
      component['refreshValue']();
      expect(component.value).toEqual([]);
    });

    it('should return selected value code in listbox value', () => {
      expect(component.value).toEqual([Configurator.RetractValueCode]);
    });

    it('should return empty selected-value aria-label when nothing is selected', () => {
      const values = component.attribute.values;
      if (values) {
        values.forEach((v) => (v.selected = false));
      } else {
        fail(ATTRIBUTE_VALUES_MISSING);
      }
      expect(component.getSelectedValueAriaLabel({})).toBe('');
    });

    it('should prefix positive option prices with a plus sign', () => {
      const value = createValue('price-pos', 'priced', false, true);
      value.valuePrice = {
        currencyIso: 'EUR',
        formattedValue: '€10.00',
        value: 10,
      };
      expect(component.getOptionPriceDisplay(value, {})).toBe('+€10.00');
    });

    it('should not prefix negative option prices with a plus sign', () => {
      const value = createValue('price-neg', 'discount', false);
      value.valuePrice = {
        currencyIso: 'EUR',
        formattedValue: '-€5.00',
        value: -5,
      };
      expect(component.getOptionPriceDisplay(value, {})).toBe('-€5.00');
    });

    it('should hide option price for selected values', () => {
      const value = createValue('sel', 'selected', true, true);
      expect(component.getOptionPriceDisplay(value, {})).toBeUndefined();
    });

    it('should persist selection via selectOption and close the panel', () => {
      component.ownerKey = ownerKey;
      component.isOpen = true;
      vi.spyOn(component['configuratorCommonsService'], 'updateConfiguration');

      component.selectOption('2');

      expect(component.attributeDropDownForm.value).toBe('2');
      expect(
        component['configuratorCommonsService'].updateConfiguration
      ).toHaveBeenCalled();
      expect(component.isOpen).toBe(false);
    });

    it('should delegate listbox value changes to selectOption', () => {
      const selectSpy = vi.spyOn(component, 'selectOption');
      component.onValueChange(createListboxValueChangeEvent(['3']));
      expect(selectSpy).toHaveBeenCalledWith('3');
    });

    it('should ignore listbox changes without a value', () => {
      const selectSpy = vi.spyOn(component, 'selectOption');
      component.onValueChange(createListboxValueChangeEvent([]));
      expect(selectSpy).not.toHaveBeenCalled();
    });

    it('should close an open panel when toggle is called again', () => {
      component.isOpen = true;
      component.toggle();
      expect(component.isOpen).toBe(false);
    });

    it('should no-op close when the panel is already closed', () => {
      component.isOpen = false;
      component.close();
      expect(component.isOpen).toBe(false);
    });

    it('should mark keyboard open when Enter is pressed on the trigger', () => {
      TestBed.inject(MockFeatureTogglesController).set(
        'productConfiguratorDropDownList',
        true
      );
      fixture.detectChanges();
      component.onTriggerKeydown(
        new KeyboardEvent('keydown', { key: 'Enter' })
      );
      component.toggle();
      expect(component.panelArrowKeyNavigation).toBe(true);
    });

    it('should mark keyboard open when Space is pressed on the trigger', () => {
      component.onTriggerKeydown(new KeyboardEvent('keydown', { key: ' ' }));
      component.toggle();
      expect(component.panelArrowKeyNavigation).toBe(true);
    });

    it('should enable panel arrow-key styling after vertical navigation', () => {
      component.onPanelKeydown(
        new KeyboardEvent('keydown', { key: 'ArrowDown' })
      );
      expect(component.panelArrowKeyNavigation).toBe(true);
      component.onPanelKeydown(
        new KeyboardEvent('keydown', { key: 'ArrowUp' })
      );
      expect(component.panelArrowKeyNavigation).toBe(true);
    });

    it('should ignore non-Tab keys on the overlay', () => {
      component.isOpen = true;
      component.onOverlayKeydown(
        new KeyboardEvent('keydown', { key: 'ArrowDown' })
      );
      expect(component.isOpen).toBe(true);
    });

    it('should open the panel on ArrowUp and Alt+ArrowDown on the trigger', () => {
      component.onTriggerKeydown(
        new KeyboardEvent('keydown', { key: 'ArrowUp' })
      );
      expect(component.isOpen).toBe(true);
      expect(component.panelArrowKeyNavigation).toBe(true);
      component.close();
      component.onTriggerKeydown(
        new KeyboardEvent('keydown', { key: 'ArrowDown', altKey: true })
      );
      expect(component.isOpen).toBe(true);
    });

    it('should not toggle an open panel on ArrowDown on the trigger', () => {
      component.isOpen = true;
      const toggleSpy = vi.spyOn(component, 'toggle');
      component.onTriggerKeydown(
        new KeyboardEvent('keydown', { key: 'ArrowDown' })
      );
      expect(toggleSpy).not.toHaveBeenCalled();
      expect(component.isOpen).toBe(true);
    });

    it('should enable panel keyboard styling on Home, End and typeahead', () => {
      ['Home', 'End', 'v'].forEach((key) => {
        component.panelArrowKeyNavigation = false;
        component.onPanelKeydown(new KeyboardEvent('keydown', { key }));
        expect(component.panelArrowKeyNavigation).toBe(true);
      });
    });

    it('should not enable panel keyboard styling on Tab and Escape', () => {
      ['Tab', 'Escape'].forEach((key) => {
        component.panelArrowKeyNavigation = false;
        component.onPanelKeydown(new KeyboardEvent('keydown', { key }));
        expect(component.panelArrowKeyNavigation).toBe(false);
      });
    });

    it('should close without restoring focus on outside click', () => {
      const closeSpy = vi.spyOn(component, 'close');
      component.onOutsideClick();
      expect(closeSpy).toHaveBeenCalledWith(false);
    });

    it('should use the standard CDK drop-down positions', () => {
      expect(component.overlayPositions).toBe(
        STANDARD_DROPDOWN_BELOW_POSITIONS
      );
    });

    it('should disable panel arrow-key styling on pointer use', () => {
      component.panelArrowKeyNavigation = true;
      component.onPanelPointerDown();
      expect(component.panelArrowKeyNavigation).toBe(false);
    });

    it('should skip panel focus when the overlay closes before the next render', () => {
      TestBed.inject(MockFeatureTogglesController).set(
        'productConfiguratorDropDownList',
        true
      );
      fixture.detectChanges();
      component.toggle();
      component.close();
      fixture.detectChanges();
      expect(component.isOpen).toBe(false);
    });
  });

  describe('Rendering for additional value', () => {
    beforeEach(() => {
      createComponentWithData();
    });

    it('should provide input field for alpha numeric value ', () => {
      component.attribute.uiType =
        Configurator.UiType.DROPDOWN_ADDITIONAL_INPUT;
      component.attribute.validationType = Configurator.ValidationType.NONE;
      fixture.detectChanges();
      htmlElem = fixture.nativeElement;
      CommonConfiguratorTestUtilsService.expectElementPresent(
        expect,
        htmlElem,
        'cx-configurator-attribute-input-field'
      );
    });

    it('should provide input field for date value in case additional input is allowed ', () => {
      component.attribute.uiType =
        Configurator.UiType.DROPDOWN_ADDITIONAL_INPUT;
      component.attribute.validationType = Configurator.ValidationType.SAP_DATE;
      fixture.detectChanges();
      htmlElem = fixture.nativeElement;
      CommonConfiguratorTestUtilsService.expectElementPresent(
        expect,
        htmlElem,
        'cx-configurator-attribute-input-field'
      );
    });

    it('should provide input field for numeric value ', () => {
      component.attribute.uiType =
        Configurator.UiType.DROPDOWN_ADDITIONAL_INPUT;
      component.attribute.validationType = Configurator.ValidationType.NUMERIC;
      Object.assign(component.attribute, defaultNumericAttributeMetadata);
      fixture.detectChanges();
      htmlElem = fixture.nativeElement;
      CommonConfiguratorTestUtilsService.expectElementPresent(
        expect,
        htmlElem,
        'cx-configurator-attribute-numeric-input-field'
      );
    });
  });

  describe('Accessibility', () => {
    beforeEach(() => {
      createComponentWithData();
    });

    it("should contain label element with class name 'cx-visually-hidden' that hides label content on the UI", () => {
      fixture.detectChanges();
      CommonConfiguratorTestUtilsService.expectElementContainsA11y(
        expect,
        htmlElem,
        'label',
        'cx-visually-hidden',
        0,
        undefined,
        undefined,
        'configurator.a11y.listbox count:' +
          (component.attribute.values ? component.attribute.values.length : 0)
      );
    });

    it("should contain select element with class name 'form-control' and 'aria-describedby' attribute that indicates the ID of the element that describe the elements", () => {
      fixture.detectChanges();
      CommonConfiguratorTestUtilsService.expectElementContainsA11y(
        expect,
        htmlElem,
        'select',
        'form-control',
        0,
        'aria-describedby',
        'cx-configurator--label--group1@attribute_1_1'
      );
    });

    it("should contain option elements with 'aria-label' attribute for value without price that defines an accessible name to label the current element", () => {
      let value2;
      if (component.attribute.values) {
        value2 = component.attribute.values[1];
        value2.valuePrice = undefined;
        component.attribute.values[0].selected = false;
        value2.selected = true;
        value2.valuePrice = undefined;
      } else {
        fail(ATTRIBUTE_VALUES_MISSING);
      }
      fixture.detectChanges();
      CommonConfiguratorTestUtilsService.expectElementContainsA11y(
        expect,
        htmlElem,
        'option',
        undefined,
        1,
        'aria-label',
        'configurator.a11y.selectedValueOfAttributeFull attribute:' +
          component.attribute.label +
          ' value:' +
          value2?.valueDisplay,
        value2?.valueDisplay
      );
    });

    it("should contain option elements with 'aria-label' attribute for value with price that defines an accessible name to label the current element", () => {
      let value2;
      if (component.attribute.values) {
        value2 = component.attribute.values[1];
        value2.selected = true;
        value2.valuePrice = {
          currencyIso: '$',
          formattedValue: '$100.00',
          value: 100,
        };
      } else {
        fail(ATTRIBUTE_VALUES_MISSING);
      }

      fixture.detectChanges();

      CommonConfiguratorTestUtilsService.expectElementContainsA11y(
        expect,
        htmlElem,
        'option',
        undefined,
        1,
        'aria-label',
        'configurator.a11y.selectedValueOfAttributeFullWithPrice attribute:' +
          component.attribute.label +
          ' price:' +
          value2?.valuePrice?.formattedValue +
          ' value:' +
          value2?.valueDisplay,
        value2?.valueDisplay
      );
    });

    it("should contain option elements with 'aria-label' attribute for value with total price that defines an accessible name to label the current element", () => {
      let value2;
      if (component.attribute.values) {
        value2 = component.attribute.values[1];
        value2.selected = true;
        value2.valuePriceTotal = {
          currencyIso: '$',
          formattedValue: '$100.00',
          value: 100,
        };
      } else {
        fail(ATTRIBUTE_VALUES_MISSING);
      }

      fixture.detectChanges();

      CommonConfiguratorTestUtilsService.expectElementContainsA11y(
        expect,
        htmlElem,
        'option',
        undefined,
        1,
        'aria-label',
        'configurator.a11y.selectedValueOfAttributeFullWithPrice attribute:' +
          component.attribute.label +
          ' price:' +
          value2?.valuePriceTotal?.formattedValue +
          ' value:' +
          value2?.valueDisplay,
        value2?.valueDisplay
      );
    });
  });

  describe('feature toggle productConfiguratorDropDownList', () => {
    beforeEach(() => {
      createComponentWithData();
    });

    describe('when toggle is disabled (default)', () => {
      it('should render native select element', () => {
        fixture.detectChanges();
        CommonConfiguratorTestUtilsService.expectElementPresent(
          expect,
          htmlElem,
          'select'
        );
      });

      it('should report the drop-down list as disabled', () => {
        expect(component.isDropDownListEnabled()).toBe(false);
      });

      it('should not hide the selected value price from assistive technologies', () => {
        component.attribute.dataType =
          Configurator.DataType.USER_SELECTION_NO_QTY;
        fixture.detectChanges();
        const price = htmlElem.querySelector('.cx-value-price');
        expect(price).toBeTruthy();
        expect(price?.hasAttribute('aria-hidden')).toBe(false);
      });

      it('should not render custom dropdown', () => {
        fixture.detectChanges();
        CommonConfiguratorTestUtilsService.expectElementNotPresent(
          expect,
          htmlElem,
          '.cx-dropdown'
        );
      });
    });

    describe('when toggle is enabled', () => {
      beforeEach(() => {
        TestBed.inject(MockFeatureTogglesController).set(
          'productConfiguratorDropDownList',
          true
        );
      });

      it('should report the drop-down list as enabled', () => {
        expect(component.isDropDownListEnabled()).toBe(true);
      });

      it('should hide the selected value price from assistive technologies', () => {
        component.attribute.dataType =
          Configurator.DataType.USER_SELECTION_NO_QTY;
        fixture.detectChanges();
        expect(
          htmlElem.querySelector('.cx-value-price')?.getAttribute('aria-hidden')
        ).toBe('true');
      });

      it('should render custom dropdown', () => {
        fixture.detectChanges();
        CommonConfiguratorTestUtilsService.expectElementPresent(
          expect,
          htmlElem,
          '.cx-dropdown'
        );
      });

      it('should not render native select element', () => {
        fixture.detectChanges();
        CommonConfiguratorTestUtilsService.expectElementNotPresent(
          expect,
          htmlElem,
          'select'
        );
      });

      it('should render dropdown trigger button with aria-haspopup listbox', () => {
        fixture.detectChanges();
        CommonConfiguratorTestUtilsService.expectElementContainsA11y(
          expect,
          htmlElem,
          'button',
          'cx-trigger',
          0,
          'aria-haspopup',
          'listbox'
        );
      });

      it('should show CDK listbox panel when trigger is clicked', () => {
        component.toggle();
        fixture.detectChanges();
        CommonConfiguratorTestUtilsService.expectElementPresent(
          expect,
          htmlElem,
          '.cx-panel[cdklistbox]'
        );
      });

      function getTriggerWithFocusSpy(): HTMLButtonElement {
        fixture.detectChanges();
        const trigger =
          htmlElem.querySelector<HTMLButtonElement>('button.cx-trigger');
        if (!trigger) {
          throw new Error('trigger button not rendered');
        }
        vi.spyOn(trigger, 'focus');
        return trigger;
      }

      it('should close on Tab in the overlay without restoring focus to the trigger', async () => {
        const trigger = getTriggerWithFocusSpy();
        component.isOpen = true;
        component.onOverlayKeydown(
          new KeyboardEvent('keydown', { key: 'Tab' })
        );
        await Promise.resolve();
        expect(component.isOpen).toBe(false);
        expect(trigger.focus).not.toHaveBeenCalled();
      });

      it('should restore focus to the trigger on close by default', async () => {
        const trigger = getTriggerWithFocusSpy();
        component.isOpen = true;
        component.close();
        await Promise.resolve();
        expect(component.isOpen).toBe(false);
        expect(trigger.focus).toHaveBeenCalled();
      });

      it('should render the panel inline right after the trigger', () => {
        component.toggle();
        fixture.detectChanges();
        const trigger = htmlElem.querySelector('button.cx-trigger');
        const pane = trigger?.nextElementSibling?.querySelector(
          '.cdk-overlay-pane.cx-overlay-pane'
        );
        expect(pane).toBeTruthy();
        expect(pane?.querySelector('.cx-panel')).toBeTruthy();
      });

      it('should close the panel when the already selected option is clicked', () => {
        const selectSpy = vi.spyOn(component, 'selectOption');
        component.toggle();
        fixture.detectChanges();
        htmlElem
          .querySelector<HTMLElement>(
            `li.cx-option[data-value-code="${Configurator.RetractValueCode}"]`
          )
          ?.click();
        fixture.detectChanges();
        expect(selectSpy).not.toHaveBeenCalled();
        expect(component.isOpen).toBe(false);
      });

      it('should select and close when another option is clicked', () => {
        const selectSpy = vi.spyOn(component, 'selectOption');
        component.toggle();
        fixture.detectChanges();
        htmlElem
          .querySelector<HTMLElement>('li.cx-option[data-value-code="2"]')
          ?.click();
        fixture.detectChanges();
        expect(selectSpy).toHaveBeenCalledWith('2');
        expect(component.isOpen).toBe(false);
      });

      it('should close the panel when Enter confirms the already selected option', () => {
        component.toggle();
        fixture.detectChanges();
        component['dropdownPanel']?.focus();
        const panel = htmlElem.querySelector<HTMLElement>('.cx-panel');
        panel?.dispatchEvent(
          new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })
        );
        fixture.detectChanges();
        expect(component.isOpen).toBe(false);
      });

      it('should keep the panel open on Enter when no option is active', () => {
        component.isOpen = true;
        component.onPanelKeydown(
          new KeyboardEvent('keydown', { key: 'Enter' })
        );
        expect(component.isOpen).toBe(true);
      });

      it('should not render a backdrop when dropdown is open', () => {
        component.toggle();
        fixture.detectChanges();
        CommonConfiguratorTestUtilsService.expectElementNotPresent(
          expect,
          document.body,
          '.cdk-overlay-backdrop'
        );
      });

      it('should close the panel on a click outside of it without restoring focus', async () => {
        const trigger = getTriggerWithFocusSpy();
        trigger.click();
        fixture.detectChanges();
        expect(component.isOpen).toBe(true);
        document.body.dispatchEvent(
          new MouseEvent('pointerdown', { bubbles: true })
        );
        document.body.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        fixture.detectChanges();
        await Promise.resolve();
        expect(component.isOpen).toBe(false);
        CommonConfiguratorTestUtilsService.expectElementNotPresent(
          expect,
          htmlElem,
          '.cx-panel'
        );
        expect(trigger.focus).not.toHaveBeenCalled();
      });

      it('should restore focus without scrolling the page', async () => {
        const trigger = getTriggerWithFocusSpy();
        component.isOpen = true;
        component.close();
        await Promise.resolve();
        expect(trigger.focus).toHaveBeenCalledWith({ preventScroll: true });
      });

      it('should reference the listbox via aria-controls only while open', () => {
        fixture.detectChanges();
        const trigger = htmlElem.querySelector('button.cx-trigger');
        expect(trigger?.hasAttribute('aria-controls')).toBe(false);
        trigger?.dispatchEvent(new MouseEvent('click'));
        fixture.detectChanges();
        const listbox = htmlElem.querySelector('.cx-panel');
        expect(listbox?.id).toBe(component.getListboxId());
        expect(trigger?.getAttribute('aria-controls')).toBe(listbox?.id);
      });

      it('should label the listbox with the attribute label', () => {
        component.toggle();
        fixture.detectChanges();
        expect(
          htmlElem.querySelector('.cx-panel')?.getAttribute('aria-labelledby')
        ).toBe(component.getAttributeLabelId());
      });

      it('should not set aria-live on the trigger', () => {
        component.listenForPriceChanges = true;
        fixture.detectChanges();
        expect(
          htmlElem.querySelector('button.cx-trigger')?.hasAttribute('aria-live')
        ).toBe(false);
      });

      it('should render a live region with the selected value when listening for price changes', () => {
        component.listenForPriceChanges = true;
        fixture.detectChanges();
        const liveRegion = htmlElem.querySelector(
          '.cx-dropdown [aria-live="polite"]'
        );
        expect(liveRegion?.textContent?.trim()).toBe(
          component.getSelectedValueAriaLabel({})
        );
      });

      it('should not render a live region when not listening for price changes', () => {
        component.listenForPriceChanges = false;
        fixture.detectChanges();
        CommonConfiguratorTestUtilsService.expectElementNotPresent(
          expect,
          htmlElem,
          '.cx-dropdown [aria-live]'
        );
      });

      it('should open the panel in keyboard mode on ArrowDown on the trigger', () => {
        fixture.detectChanges();
        const event = new KeyboardEvent('keydown', {
          key: 'ArrowDown',
          cancelable: true,
        });
        htmlElem.querySelector('button.cx-trigger')?.dispatchEvent(event);
        fixture.detectChanges();
        expect(event.defaultPrevented).toBe(true);
        expect(component.isOpen).toBe(true);
        expect(component.panelArrowKeyNavigation).toBe(true);
        CommonConfiguratorTestUtilsService.expectElementPresent(
          expect,
          htmlElem,
          '.cx-panel'
        );
      });

      it('should render option price span for unselected value with price', () => {
        if (component.attribute.values) {
          component.attribute.values[1].valuePrice = {
            currencyIso: '$',
            formattedValue: '$10.00',
            value: 10,
          };
          component.attribute.values[1].selected = false;
        } else {
          fail(ATTRIBUTE_VALUES_MISSING);
        }
        component.toggle();
        fixture.detectChanges();
        CommonConfiguratorTestUtilsService.expectElementPresent(
          expect,
          htmlElem,
          '.cx-option-price'
        );
      });

      it('should not render option price span for selected value', () => {
        if (component.attribute.values) {
          component.attribute.values[0].selected = true;
          component.attribute.values[0].valuePrice = {
            currencyIso: '$',
            formattedValue: '$10.00',
            value: 10,
          };
        } else {
          fail(ATTRIBUTE_VALUES_MISSING);
        }
        component.toggle();
        fixture.detectChanges();
        const priceEls = htmlElem.querySelectorAll(
          '.cx-option[aria-selected="true"] .cx-option-price'
        );
        expect(priceEls.length).toBe(0);
      });

      it('should use CDK option semantics on list items', () => {
        component.toggle();
        fixture.detectChanges();
        CommonConfiguratorTestUtilsService.expectElementPresent(
          expect,
          htmlElem,
          'li.cx-option.cdk-option'
        );
      });

      it('should set aria-label on trigger from selected value enriched with price', () => {
        if (component.attribute.values) {
          component.attribute.values[0].selected = true;
          component.attribute.values[0].valuePrice = {
            currencyIso: '$',
            formattedValue: '$5.00',
            value: 5,
          };
        } else {
          fail(ATTRIBUTE_VALUES_MISSING);
        }
        fixture.detectChanges();
        CommonConfiguratorTestUtilsService.expectElementContainsA11y(
          expect,
          htmlElem,
          'button',
          'cx-trigger',
          0,
          'aria-label',
          'configurator.a11y.selectedValueOfAttributeFullWithPrice attribute:' +
            component.attribute.label +
            ' price:' +
            component.attribute.values?.[0]?.valuePrice?.formattedValue +
            ' value:' +
            component.attribute.values?.[0]?.valueDisplay,
          component.attribute.values?.[0]?.valueDisplay
        );
      });

      it('should expose selected value code on trigger for automation', () => {
        if (component.attribute.values) {
          component.attribute.values[1].selected = true;
          component.attribute.values[0].selected = false;
        } else {
          fail(ATTRIBUTE_VALUES_MISSING);
        }
        fixture.detectChanges();
        CommonConfiguratorTestUtilsService.expectElementContainsA11y(
          expect,
          htmlElem,
          'button',
          'cx-trigger',
          0,
          'data-selected-value-code',
          component.attribute.values?.[1]?.valueCode
        );
      });

      it('should set aria-label on list option from enriched value price', () => {
        if (component.attribute.values) {
          component.attribute.values[1].valuePrice = {
            currencyIso: '$',
            formattedValue: '$10.00',
            value: 10,
          };
          component.attribute.values[1].selected = false;
        } else {
          fail(ATTRIBUTE_VALUES_MISSING);
        }
        component.toggle();
        fixture.detectChanges();
        CommonConfiguratorTestUtilsService.expectElementContainsA11y(
          expect,
          htmlElem,
          'li',
          'cx-option',
          1,
          'aria-label',
          'configurator.a11y.valueOfAttributeFullWithPrice attribute:' +
            component.attribute.label +
            ' price:' +
            component.attribute.values?.[1]?.valuePrice?.formattedValue +
            ' value:' +
            component.attribute.values?.[1]?.valueDisplay,
          component.attribute.values?.[1]?.valueDisplay
        );
      });
    });
  });
});
