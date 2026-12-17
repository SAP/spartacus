import { ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import {
  I18nTestingModule,
  LanguageService,
  LoggerTestingModule,
  TranslatePipe,
} from '@spartacus/core';
import {
  MockFeatureTogglesController,
  provideMockFeatureToggles,
} from 'core-libs/core/src/features-config/feature-toggles/testing';
import { CommonConfigurator } from '@spartacus/product-configurator/common';
import { ConfiguratorStorefrontUtilsService } from '@spartacus/product-configurator/rulebased';
import {
  IconComponent,
  IconTestingModule,
  KeyboardFocusTestingModule,
} from '@spartacus/storefront';
import { Observable, of } from 'rxjs';
import { CommonConfiguratorTestUtilsService } from '../../../../../common/testing/common-configurator-test-utils.service';
import { ConfiguratorCommonsService } from '../../../../core/facade/configurator-commons.service';
import { Configurator } from '../../../../core/model/configurator.model';
import { ConfiguratorTestUtils } from '../../../../testing/configurator-test-utils';
import { ConfiguratorUISettingsConfig } from '../../../config/configurator-ui-settings.config';
import { defaultConfiguratorUISettingsConfig } from '../../../config/default-configurator-ui-settings.config';
import { ConfiguratorAttributeCompositionContext } from '../../composition/configurator-attribute-composition.model';
import { ConfiguratorAttributeNumericInputFieldComponent } from './configurator-attribute-numeric-input-field.component';
import {
  ConfiguratorAttributeNumericInputFieldService,
  ConfiguratorAttributeNumericInterval,
} from './configurator-attribute-numeric-input-field.component.service';

let DEBOUNCE_TIME: number;

const userInput = '345.00';
const NUMBER_DECIMAL_PLACES = 2;
const ATTRIBUTE_NAME = 'attributeName';
const VALUE_OUTSIDE_ALL_INTERVALS = '5';

const attribute: Configurator.Attribute = {
  name: ATTRIBUTE_NAME,
  label: ATTRIBUTE_NAME,
  uiType: Configurator.UiType.NUMERIC,
  userInput: userInput,
  numDecimalPlaces: NUMBER_DECIMAL_PLACES,
  numTotalLength: 10,
  negativeAllowed: false,
};

const attributeInterval: Configurator.Attribute = {
  name: ATTRIBUTE_NAME,
  label: ATTRIBUTE_NAME,
  uiType: Configurator.UiType.NUMERIC,
  userInput: userInput,
  numDecimalPlaces: NUMBER_DECIMAL_PLACES,
  numTotalLength: 10,
  negativeAllowed: false,
  intervalInDomain: true,
  values: [
    { valueCode: 'a', name: '7 - 11' },
    { valueCode: 'b', name: '17' },
  ],
};

const attributeWoNumericalMetadata: Configurator.Attribute = {
  name: 'attributeName',
  uiType: Configurator.UiType.NUMERIC,
  userInput: userInput,
};

function checkForValidationMessage(
  component: ConfiguratorAttributeNumericInputFieldComponent,
  fixture: ComponentFixture<ConfiguratorAttributeNumericInputFieldComponent>,
  htmlElem: HTMLElement,
  expectedMessages: any
) {
  component.attributeInputForm.markAsDirty();

  fixture.detectChanges();
  const validationDiv = htmlElem.getElementsByClassName('cx-validation-msg');
  expect(validationDiv).toBeDefined();
  expect(validationDiv.length).toBe(expectedMessages);
}
class MockConfiguratorCommonsService {
  updateConfiguration(): void {}
}

const isCartEntryOrGroupVisited = true;
class MockConfigUtilsService {
  isCartEntryOrGroupVisited(): Observable<boolean> {
    return of(isCartEntryOrGroupVisited);
  }
}

describe('ConfigAttributeNumericInputFieldComponent', () => {
  let component: ConfiguratorAttributeNumericInputFieldComponent;

  let fixture: ComponentFixture<ConfiguratorAttributeNumericInputFieldComponent>;
  let mockLanguageService;
  const locale = 'en';
  let htmlElem: HTMLElement;
  let configuratorAttributeNumericInputFieldService: ConfiguratorAttributeNumericInputFieldService;
  let configuratorUISettingsConfig: ConfiguratorUISettingsConfig = {
    ...defaultConfiguratorUISettingsConfig,
    productConfigurator: {
      ...defaultConfiguratorUISettingsConfig.productConfigurator,
    },
  };

  beforeEach(async () => {
    configuratorUISettingsConfig.productConfigurator =
      defaultConfiguratorUISettingsConfig.productConfigurator;
    mockLanguageService = {
      getAll: () => of([]),
      getActive: vi.fn().mockReturnValue(of(locale)),
      setActive: vi.fn(),
    };
    await TestBed.configureTestingModule({
      imports: [
        ReactiveFormsModule,
        KeyboardFocusTestingModule,
        LoggerTestingModule,
        ConfiguratorAttributeNumericInputFieldComponent,
      ],
      providers: [
        { provide: LanguageService, useValue: mockLanguageService },
        {
          provide: ConfiguratorUISettingsConfig,
          useValue: configuratorUISettingsConfig,
        },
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
          productConfiguratorNumericInputFieldUnitOfMeasurement: false,
        }),
      ],
    })
      .overrideComponent(ConfiguratorAttributeNumericInputFieldComponent, {
        remove: {
          imports: [TranslatePipe, IconComponent],
        },
        add: {
          imports: [I18nTestingModule, IconTestingModule],
        },
      })
      .overrideComponent(ConfiguratorAttributeNumericInputFieldComponent, {
        set: { changeDetection: ChangeDetectionStrategy.Default },
      })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(
      ConfiguratorAttributeNumericInputFieldComponent
    );
    configuratorAttributeNumericInputFieldService = TestBed.inject(
      ConfiguratorAttributeNumericInputFieldService
    );

    component = fixture.componentInstance;
    component.attribute = structuredClone(attribute);
    component.language = locale;
    htmlElem = fixture.nativeElement;
    vi.spyOn(
      configuratorAttributeNumericInputFieldService,
      'getPatternForValidationMessage'
    );
    DEBOUNCE_TIME =
      defaultConfiguratorUISettingsConfig.productConfigurator
        ?.updateDebounceTime?.input ?? component['FALLBACK_DEBOUNCE_TIME'];

    vi.spyOn(component['configuratorCommonsService'], 'updateConfiguration');
  });

  function checkForValidity(
    input: string,
    negativeAllowed: boolean,
    isValid: boolean
  ) {
    component.attribute.negativeAllowed = negativeAllowed;
    fixture.detectChanges();
    component.attributeInputForm.setValue(input);
    checkForValidationMessage(component, fixture, htmlElem, isValid ? 0 : 1);
  }

  function checkForIntervalValidity(
    input: string,
    numberOfValidationIssues: number
  ) {
    component.attribute = attributeInterval;
    fixture.detectChanges();
    component.attributeInputForm.setValue(input);
    checkForValidationMessage(
      component,
      fixture,
      htmlElem,
      numberOfValidationIssues
    );
  }

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('should not consider empty required input field as invalid, despite that it will be marked as error on the UI, so that engine is still called', () => {
    component.attribute.required = true;
    fixture.detectChanges();
    expect(component.attributeInputForm.valid).toBe(true);
  });

  describe('ngOnInit', () => {
    const attributeEmpty: Configurator.Attribute = {
      name: 'Required',
      required: true,
      incomplete: true,
      userInput: '',
    };

    it('should set form value', () => {
      component.ngOnInit();
      expect(component.attributeInputForm.value).toEqual(userInput);
    });

    it('should call service for pattern generation with meta data from attribute', () => {
      component.ngOnInit();
      expect(
        configuratorAttributeNumericInputFieldService.getPatternForValidationMessage
      ).toHaveBeenCalledWith(
        NUMBER_DECIMAL_PLACES,
        component.attribute.numTotalLength,
        component.attribute.negativeAllowed,
        'en'
      );
    });

    it('should call service for pattern generation with defaults in case attribute does not carry meta data', () => {
      component.attribute = attributeWoNumericalMetadata;
      component.ngOnInit();
      const defaultSettings = component['getDefaultSettings']();
      expect(
        configuratorAttributeNumericInputFieldService.getPatternForValidationMessage
      ).toHaveBeenCalledWith(
        defaultSettings.numDecimalPlaces,
        defaultSettings.numTotalLength,
        defaultSettings.negativeAllowed,
        'en'
      );
    });

    it('should display no validation issue if input is fine, an unknown locale was requested, and we fall back to en locale', () => {
      component.language = 'unknown locale';
      component.ngOnInit();
      checkForValidationMessage(component, fixture, htmlElem, 0);
    });

    it('should mark input as touched in case empty, and we navigated from cart', () => {
      component.ownerType = CommonConfigurator.OwnerType.CART_ENTRY;
      component.attribute = attributeEmpty;

      component.ngOnInit();
      expect(component.attributeInputForm.touched).toBe(true);
    });

    it('should not mark input as touched in case empty, and we navigated from product', () => {
      component.ownerType = CommonConfigurator.OwnerType.PRODUCT;
      component.attribute = attributeEmpty;

      component.ngOnInit();
      expect(component.attributeInputForm.touched).toBe(false);
    });
  });

  describe('Validation', () => {
    it('should display an issue if alphanumeric characters occur', () => {
      checkForValidity('122A23', false, false);
    });

    it('should display an issue if negative sign is included but not allowed to', () => {
      checkForValidity('-122323', false, false);
    });

    it('should display no issue if negative sign is included and allowed', () => {
      checkForValidity('-122323', true, true);
    });

    it('should display an issue if input is too long', () => {
      checkForValidity('123456789.34', false, false);
    });

    it('should display an issue if input is too long and negatives allowed', () => {
      checkForValidity('123456789.34', true, false);
    });

    it('should display an issue if input length matches meta data exactly', () => {
      checkForValidity('12345678.34', false, true);
    });

    it('should display an issue if input length matches meta data exactly and negatives are allowed', () => {
      checkForValidity('12345678.34', true, true);
    });

    it('should display no issue for negative value if input length matches meta data exactly and negatives are allowed', () => {
      checkForValidity('-12345678.34', true, true);
    });

    it('should display no issue for single minus if negatives are allowed', () => {
      checkForValidity('-', true, true);
    });
  });

  describe('Interval validation', () => {
    it('should display an issue if input does not match interval', () => {
      checkForIntervalValidity(VALUE_OUTSIDE_ALL_INTERVALS, 1);
    });

    it('should display no issue if input in part of interval', () => {
      checkForIntervalValidity('8', 0);
    });

    it('should display no issue if input matches interval (in case for single valued interval', () => {
      checkForIntervalValidity('17', 0);
    });

    it('should display only one issue if input breaks both validations', () => {
      checkForIntervalValidity('A', 1);
    });
  });

  it('should not set control value in case the model attribute does not carry a value', () => {
    component.attribute.userInput = undefined;
    component.ngOnInit();
    expect(component.attributeInputForm.value).toBe('');
  });

  it('should raise event in case input was changed', () => {
    fixture.detectChanges();
    component.onChange();
    expect(
      component['configuratorCommonsService'].updateConfiguration
    ).toHaveBeenCalled();
  });

  it('should raise no event in case input was changed and control is invalid', () => {
    component.ngOnInit();
    component.attributeInputForm.setValue('122A23');
    component.onChange();
    expect(
      component['configuratorCommonsService'].updateConfiguration
    ).toHaveBeenCalledTimes(0);
  });

  it('should delay emit inputValue for debounce period', async () => {
    fixture.detectChanges();
    component.attributeInputForm.setValue('123');
    expect(
      component['configuratorCommonsService'].updateConfiguration
    ).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(DEBOUNCE_TIME);
    expect(
      component['configuratorCommonsService'].updateConfiguration
    ).toHaveBeenCalled();
  });

  it('should delay emit inputValue for debounce period in case ui settings config is missing, because it falls back to default time', async () => {
    configuratorUISettingsConfig.productConfigurator = undefined;
    fixture.detectChanges();
    component.attributeInputForm.setValue('123');
    expect(
      component['configuratorCommonsService'].updateConfiguration
    ).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(DEBOUNCE_TIME);
    expect(
      component['configuratorCommonsService'].updateConfiguration
    ).toHaveBeenCalled();
  });

  it('should only emit once with last value if inputValue is changed within debounce period', async () => {
    fixture.detectChanges();
    component.attributeInputForm.setValue('123');
    await vi.advanceTimersByTimeAsync(DEBOUNCE_TIME / 2);
    component.attributeInputForm.setValue('123456');
    await vi.advanceTimersByTimeAsync(DEBOUNCE_TIME / 2);
    expect(
      component['configuratorCommonsService'].updateConfiguration
    ).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(DEBOUNCE_TIME);
    expect(
      component['configuratorCommonsService'].updateConfiguration
    ).toHaveBeenCalledWith(
      'INITIAL',
      {
        ...component.attribute,
        userInput: '123456',
        selectedSingleValue: '123456',
      },
      Configurator.UpdateType.ATTRIBUTE
    );
  });

  it('should emit twice if inputValue is changed after debounce period', async () => {
    fixture.detectChanges();
    component.attributeInputForm.setValue('123');
    await vi.advanceTimersByTimeAsync(DEBOUNCE_TIME);
    component.attributeInputForm.setValue('123456');
    await vi.advanceTimersByTimeAsync(DEBOUNCE_TIME);
    expect(
      component['configuratorCommonsService'].updateConfiguration
    ).toHaveBeenCalledTimes(2);
  });

  it('should not emit inputValue after destroy', async () => {
    fixture.detectChanges();
    component.attributeInputForm.setValue('123');
    component.ngOnDestroy();
    await vi.advanceTimersByTimeAsync(DEBOUNCE_TIME);
    expect(
      component['configuratorCommonsService'].updateConfiguration
    ).not.toHaveBeenCalled();
  });

  describe('Accessibility', () => {
    it("should contain input element with class name 'form-control' and 'aria-describedby' attribute attribute that indicates the ID of the element that describe the elements", async () => {
      component.attribute.userInput = '123';
      fixture.detectChanges();
      component.ngOnInit();
      htmlElem = fixture.debugElement.nativeElement;
      await vi.advanceTimersByTimeAsync(DEBOUNCE_TIME);
      CommonConfiguratorTestUtilsService.expectElementContainsA11y(
        expect,
        htmlElem,
        'input',
        'form-control',
        0,
        'aria-describedby',
        'cx-configurator--label--attributeName'
      );
    });

    it("should contain div element with class name 'cx-validation-msg' and 'aria-live' attribute that enables the screen reader to read out a error as soon as it occurs", async () => {
      component.attribute.userInput = '123';
      fixture.detectChanges();
      component.attributeInputForm.markAsTouched({ onlySelf: true });
      component.attributeInputForm.setErrors({
        wrongFormat: true,
      });
      fixture.detectChanges();
      await vi.advanceTimersByTimeAsync(DEBOUNCE_TIME);
      fixture.detectChanges();
      CommonConfiguratorTestUtilsService.expectElementContainsA11y(
        expect,
        htmlElem,
        'div',
        'cx-validation-msg',
        0,
        'aria-live',
        'assertive'
      );
    });

    it("should contain div element with class name 'cx-validation-msg' and 'aria-atomic' attribute that indicates whether a screen reader will present a changed region based on the change notifications defined by the aria-relevant attribute", async () => {
      component.attribute.userInput = '123';
      fixture.detectChanges();
      component.attributeInputForm.markAsTouched({ onlySelf: true });
      component.attributeInputForm.setErrors({
        wrongFormat: true,
      });
      fixture.detectChanges();
      await vi.advanceTimersByTimeAsync(DEBOUNCE_TIME);
      fixture.detectChanges();
      CommonConfiguratorTestUtilsService.expectElementContainsA11y(
        expect,
        htmlElem,
        'div',
        'cx-validation-msg',
        0,
        'aria-atomic',
        'true'
      );
    });
  });

  describe('getIntervalText', () => {
    let interval: ConfiguratorAttributeNumericInterval;

    beforeEach(() => {
      interval = {
        minValue: 5,
        maxValue: 7,
        minValueIncluded: true,
        maxValueIncluded: true,
      };
    });

    let minValueFormatted = '5.00';
    let maxValueFormatted = '7.00';

    it('should return aria text for standard interval', async () => {
      fixture.detectChanges();
      await vi.advanceTimersByTimeAsync(DEBOUNCE_TIME);

      expect(component['getIntervalText'](interval)).toBe(
        'configurator.a11y.numericIntervalStandard maxValue:' +
          maxValueFormatted +
          ' minValue:' +
          minValueFormatted
      );
    });

    it('should return aria text for half open interval, upper value not included', async () => {
      interval.minValueIncluded = true;
      interval.maxValueIncluded = false;
      fixture.detectChanges();
      await vi.advanceTimersByTimeAsync(DEBOUNCE_TIME);

      expect(component['getIntervalText'](interval)).toBe(
        'configurator.a11y.numericIntervalStandard maxValue:' +
          maxValueFormatted +
          ' minValue:' +
          minValueFormatted +
          ' ' +
          'configurator.a11y.numericIntervalStandardUpperEndpointNotIncluded'
      );
    });

    it('should return aria text for half open interval, lower value not included', async () => {
      interval.minValueIncluded = false;
      interval.maxValueIncluded = true;
      fixture.detectChanges();
      await vi.advanceTimersByTimeAsync(DEBOUNCE_TIME);

      expect(component['getIntervalText'](interval)).toBe(
        'configurator.a11y.numericIntervalStandard maxValue:' +
          maxValueFormatted +
          ' minValue:' +
          minValueFormatted +
          ' ' +
          'configurator.a11y.numericIntervalStandardLowerEndpointNotIncluded'
      );
    });

    it('should return aria text for open interval', async () => {
      interval.minValueIncluded = false;
      interval.maxValueIncluded = false;
      fixture.detectChanges();
      await vi.advanceTimersByTimeAsync(DEBOUNCE_TIME);

      expect(component['getIntervalText'](interval)).toBe(
        'configurator.a11y.numericIntervalStandard maxValue:' +
          maxValueFormatted +
          ' minValue:' +
          minValueFormatted +
          ' ' +
          'configurator.a11y.numericIntervalStandardOpen'
      );
    });

    it('should return aria text for infinite interval with min value', async () => {
      interval.minValue = 5;
      interval.maxValue = undefined;
      interval.minValueIncluded = false;
      fixture.detectChanges();
      await vi.advanceTimersByTimeAsync(DEBOUNCE_TIME);

      expect(component['getIntervalText'](interval)).toBe(
        'configurator.a11y.numericInfiniteIntervalMinValue value:' +
          minValueFormatted
      );
    });

    it('should return aria text for infinite interval with min value included', async () => {
      interval.minValue = 5;
      interval.maxValue = undefined;
      interval.minValueIncluded = true;
      fixture.detectChanges();
      await vi.advanceTimersByTimeAsync(DEBOUNCE_TIME);

      expect(component['getIntervalText'](interval)).toBe(
        'configurator.a11y.numericInfiniteIntervalMinValueIncluded value:' +
          minValueFormatted
      );
    });

    it('should return aria text for infinite interval with max value', async () => {
      interval.minValue = undefined;
      interval.maxValue = 7;
      interval.maxValueIncluded = false;
      fixture.detectChanges();
      await vi.advanceTimersByTimeAsync(DEBOUNCE_TIME);

      expect(component['getIntervalText'](interval)).toBe(
        'configurator.a11y.numericInfiniteIntervalMaxValue value:' +
          maxValueFormatted
      );
    });

    it('should return aria text for infinite interval with max value included', async () => {
      interval.minValue = undefined;
      interval.maxValue = 7;
      interval.maxValueIncluded = true;

      fixture.detectChanges();
      await vi.advanceTimersByTimeAsync(DEBOUNCE_TIME);

      expect(component['getIntervalText'](interval)).toBe(
        'configurator.a11y.numericInfiniteIntervalMaxValueIncluded value:' +
          maxValueFormatted
      );
    });

    it('should return text for single value', async () => {
      interval.minValue = 5;
      interval.maxValue = 5;
      interval.minValueIncluded = false;
      interval.maxValueIncluded = false;

      fixture.detectChanges();
      await vi.advanceTimersByTimeAsync(DEBOUNCE_TIME);
      expect(component['getIntervalText'](interval)).toBe(
        'configurator.a11y.numericIntervalSingleValue value:' +
          minValueFormatted
      );
    });
  });

  describe('getIntervalTexts', () => {
    let interval1: ConfiguratorAttributeNumericInterval = {
      minValue: 5,
      maxValue: 7,
      minValueIncluded: true,
      maxValueIncluded: true,
    };
    let interval2: ConfiguratorAttributeNumericInterval = {
      minValue: 10,
      maxValue: undefined,
      minValueIncluded: true,
      maxValueIncluded: false,
    };

    let minValue1Formatted = '5.00';
    let maxValue1Formatted = '7.00';
    let minValue2Formatted = '10.00';

    it('should return concatenated aria text for multiple intervals', async () => {
      component.intervals = [];
      component.intervals.push(interval1);
      component.intervals.push(interval2);

      fixture.detectChanges();
      await vi.advanceTimersByTimeAsync(DEBOUNCE_TIME);

      expect(component.getHelpTextForInterval()).toBe(
        'configurator.a11y.combinedIntervalsText combinedInterval:' +
          'configurator.a11y.numericIntervalStandard maxValue:' +
          maxValue1Formatted +
          ' minValue:' +
          minValue1Formatted +
          ' newInterval:' +
          'configurator.a11y.numericInfiniteIntervalMinValueIncluded value:' +
          minValue2Formatted
      );
    });

    it('should return concatenated aria text for multiple intervals with single value', async () => {
      let interval3: ConfiguratorAttributeNumericInterval = {
        minValue: 12,
        maxValue: 12,
        minValueIncluded: false,
        maxValueIncluded: false,
      };

      let minValue3Formatted = '12.00';

      component.intervals = [];
      component.intervals.push(interval1);
      component.intervals.push(interval3);
      fixture.detectChanges();
      await vi.advanceTimersByTimeAsync(DEBOUNCE_TIME);

      expect(component.getHelpTextForInterval()).toBe(
        'configurator.a11y.combinedIntervalsText combinedInterval:' +
          'configurator.a11y.numericIntervalStandard maxValue:' +
          maxValue1Formatted +
          ' minValue:' +
          minValue1Formatted +
          ' newInterval:configurator.a11y.numericIntervalSingleValue value:' +
          minValue3Formatted
      );
    });
  });

  describe('getAriaLabelComplete', () => {
    let interval: ConfiguratorAttributeNumericInterval;

    beforeEach(() => {
      interval = {
        minValue: 5,
        maxValue: 7,
        minValueIncluded: true,
        maxValueIncluded: true,
      };
    });

    let minValueFormatted = '5.00';
    let maxValueFormatted = '7.00';

    it('should return aria text for entered value including text for standard interval', async () => {
      component.attribute.intervalInDomain = true;
      component.attribute.label = 'Intervaltest';
      component.attribute.userInput = '123';
      fixture.detectChanges();
      await vi.advanceTimersByTimeAsync(DEBOUNCE_TIME);
      // Set intervals AFTER detectChanges (which calls ngOnInit and resets intervals)
      component.intervals = [interval];

      expect(component.getAriaLabelComplete()).toBe(
        'configurator.a11y.valueOfAttributeFull attribute:' +
          component.attribute.label +
          ' ' +
          'value:' +
          component.attribute.userInput +
          ' ' +
          'configurator.a11y.numericIntervalStandard maxValue:' +
          maxValueFormatted +
          ' minValue:' +
          minValueFormatted
      );
    });

    it('should return aria text for blank value including text for infinite interval with min value', async () => {
      interval.minValue = 5;
      interval.maxValue = undefined;
      interval.minValueIncluded = false;

      component.attribute.intervalInDomain = true;
      component.attribute.label = 'Intervaltest';
      component.attribute.userInput = '';
      fixture.detectChanges();
      await vi.advanceTimersByTimeAsync(DEBOUNCE_TIME);
      // Set intervals AFTER detectChanges (which calls ngOnInit and resets intervals)
      component.intervals = [interval];

      expect(component.getAriaLabelComplete()).toBe(
        'configurator.a11y.valueOfAttributeBlank attribute:' +
          component.attribute.label +
          ' ' +
          'configurator.a11y.numericInfiniteIntervalMinValue value:' +
          minValueFormatted
      );
    });
  });

  describe('in-field unit of measurement', () => {
    beforeEach(() => {
      TestBed.inject(MockFeatureTogglesController).set(
        'productConfiguratorNumericInputFieldUnitOfMeasurement',
        true
      );
      fixture = TestBed.createComponent(
        ConfiguratorAttributeNumericInputFieldComponent
      );
      component = fixture.componentInstance;
      component.language = locale;
      htmlElem = fixture.nativeElement;
      configuratorUISettingsConfig.productConfigurator = {
        ...defaultConfiguratorUISettingsConfig.productConfigurator,
        displayUnitOfMeasurement: true,
      };
      component.attribute = {
        ...structuredClone(attribute),
        userInput: '',
        unitOfMeasurement: 'kg',
      };
    });

    it('should show UOM inside input when empty', () => {
      fixture.detectChanges();
      expect(
        component.showInputFieldUnitOfMeasurement(
          component.attribute.unitOfMeasurement
        )
      ).toBe(true);
      const uom = htmlElem.querySelector('.cx-unit-of-measurement');
      expect(uom?.textContent?.trim()).toBe('kg');
    });

    it('should keep UOM visible when input has a value', () => {
      component.attribute.userInput = '10';
      fixture.detectChanges();
      expect(
        component.showInputFieldUnitOfMeasurement(
          component.attribute.unitOfMeasurement
        )
      ).toBe(true);
      expect(
        htmlElem.querySelector('.cx-unit-of-measurement')?.textContent?.trim()
      ).toBe('kg');
    });

    it('should include the unit of measurement in the complete aria label', () => {
      component.attribute.label = 'Weight';
      component.attribute.userInput = '10';
      fixture.detectChanges();
      expect(component.getAriaLabelComplete()).toContain('value:10 kg');
    });

    it('should not include the unit of measurement in the complete aria label if the feature toggle is disabled', () => {
      TestBed.inject(MockFeatureTogglesController).set(
        'productConfiguratorNumericInputFieldUnitOfMeasurement',
        false
      );
      component.attribute.label = 'Weight';
      component.attribute.userInput = '10';
      fixture.detectChanges();
      expect(htmlElem.querySelector('.cx-unit-of-measurement')).toBeNull();
      expect(component.isUnitOfMeasurementDisplayedInField()).toBe(false);
      const ariaLabel = component.getAriaLabelComplete();
      expect(ariaLabel).toContain('value:10');
      expect(ariaLabel).not.toContain('kg');
    });

    it('should not include the unit of measurement in the complete aria label if display setting is disabled', () => {
      configuratorUISettingsConfig.productConfigurator = {
        ...defaultConfiguratorUISettingsConfig.productConfigurator,
        displayUnitOfMeasurement: false,
      };
      component.attribute.label = 'Weight';
      component.attribute.userInput = '10';
      fixture.detectChanges();
      expect(component.isUnitOfMeasurementDisplayedInField()).toBe(false);
      expect(component.getAriaLabelComplete()).not.toContain('kg');
    });
  });
});
