/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { inject } from '@angular/core';
import { Translatable, TranslationService } from '@spartacus/core';
import { Observable, of, take } from 'rxjs';
import { Configurator } from '../../../../core/model/configurator.model';
import { ConfiguratorUISettingsConfig } from '../../../config/configurator-ui-settings.config';
import { ConfiguratorPriceComponentOptions } from '../../../price/configurator-price.component';
import { ConfiguratorAttributePriceChangeService } from '../../price-change/configurator-attribute-price-change.service';
import { ConfiguratorStorefrontUtilsService } from '../../../service/configurator-storefront-utils.service';

/**
 * Service to provide unique keys for elements on the UI and for sending to configurator
 */

export class ConfiguratorAttributeBaseComponent {
  protected configuratorUISettingsConfig = inject(ConfiguratorUISettingsConfig);
  protected translation = inject(TranslationService);

  /**
   * as the service is stateful any using component shall provide it within the components declaration:
   *
   * @Component({ providers: [ConfiguratorAttributePriceChangeService] })
   *
   * otherwise the service will be null. Hence the service is marked as optional here.
   */
  protected configuratorAttributePriceChangeService = inject(
    ConfiguratorAttributePriceChangeService,
    { optional: true }
  );
  protected configuratorStorefrontUtilsService = inject(
    ConfiguratorStorefrontUtilsService
  );

  private static SEPERATOR = '--';
  private static PREFIX = 'cx-configurator';
  private static PREFIX_LABEL = 'label';
  private static PREFIX_OPTION_PRICE_VALUE = 'price--optionsPriceValue';
  private static PREFIX_DDLB_OPTION_PRICE_VALUE = 'option--price';
  protected static MAX_IMAGE_LABEL_CHARACTERS = 16;

  listenForPriceChanges: boolean;
  changedPrices$: Observable<Record<string, Configurator.PriceDetails>> = of(
    {}
  );

  protected initPriceChangedEvent(
    isPricingAsync = false,
    attributeKey?: string
  ) {
    if (isPricingAsync && this.configuratorAttributePriceChangeService) {
      this.listenForPriceChanges = true;
      this.changedPrices$ =
        this.configuratorAttributePriceChangeService.getChangedPrices(
          attributeKey
        );
    }
  }

  /**
   * Creates unique key for config value on the UI
   *
   * @param prefix for key depending on usage (e.g. uiType, label)
   * @param attributeId
   * @param valueId
   */
  createValueUiKey(
    prefix: string,
    attributeId: string,
    valueId: string
  ): string {
    return (
      this.createAttributeUiKey(prefix, attributeId) +
      ConfiguratorAttributeBaseComponent.SEPERATOR +
      valueId
    );
  }

  /**
   * Creates unique key for config message on the UI
   *
   * @param prefix for key depending on usage (e.g. uiType, label)
   * @param attributeId - attribute id
   * @param valueId - optional value id
   */
  createContainerUiKey(
    prefix: string,
    attributeId: string,
    valueId?: string
  ): string {
    return valueId
      ? this.createValueUiKey(prefix, attributeId, valueId)
      : this.createAttributeUiKey(prefix, attributeId);
  }

  /**
   * Creates unique key for config value to be sent to configurator
   *
   * @param currentAttribute
   * @param value
   */
  createAttributeValueIdForConfigurator(
    currentAttribute: Configurator.Attribute,
    value?: string
  ): string {
    if (value) {
      return this.createValueUiKey(
        this.getUiType(currentAttribute),
        currentAttribute.name,
        value
      );
    } else {
      return this.createAttributeUiKey(
        this.getUiType(currentAttribute),
        currentAttribute.name
      );
    }
  }

  protected getUiType(attribute: Configurator.Attribute): string {
    return attribute.uiType
      ? attribute.uiType
      : Configurator.UiType.NOT_IMPLEMENTED;
  }

  /**
   * Creates unique key for config attribute on the UI
   *
   * @param prefix for key depending on usage (e.g. uiType, label)
   * @param attributeId
   */
  createAttributeUiKey(prefix: string, attributeId: string): string {
    return (
      ConfiguratorAttributeBaseComponent.PREFIX +
      ConfiguratorAttributeBaseComponent.SEPERATOR +
      prefix +
      ConfiguratorAttributeBaseComponent.SEPERATOR +
      attributeId
    );
  }

  /**
   * Creates unique key for config attribute to be sent to configurator
   *
   * @param currentAttribute
   */
  createAttributeIdForConfigurator(
    currentAttribute: Configurator.Attribute
  ): string {
    return this.createAttributeUiKey(
      this.getUiType(currentAttribute),
      currentAttribute.name
    );
  }

  /**
   * Creates unique key for attribute 'aria-labelledby'
   *
   * @param prefix
   * @param attributeId
   * @param valueId
   * @param hasQuantity
   */
  createAriaLabelledBy(
    prefix: string,
    attributeId: string,
    valueId?: string,
    hasQuantity?: boolean
  ): string {
    let attributeUiKey = this.createAttributeUiKey(
      ConfiguratorAttributeBaseComponent.PREFIX_LABEL,
      attributeId
    );
    if (valueId) {
      attributeUiKey +=
        ' ' +
        this.createAttributeUiKey(prefix, attributeId) +
        ConfiguratorAttributeBaseComponent.SEPERATOR +
        valueId +
        ' ';
      if (typeof hasQuantity === 'boolean' && !hasQuantity) {
        attributeUiKey +=
          this.createAttributeUiKey(
            ConfiguratorAttributeBaseComponent.PREFIX_DDLB_OPTION_PRICE_VALUE,
            attributeId
          ) +
          ConfiguratorAttributeBaseComponent.SEPERATOR +
          valueId;
      } else {
        attributeUiKey +=
          this.createAttributeUiKey(
            ConfiguratorAttributeBaseComponent.PREFIX_OPTION_PRICE_VALUE,
            attributeId
          ) +
          ConfiguratorAttributeBaseComponent.SEPERATOR +
          valueId;
      }
    }
    return attributeUiKey;
  }

  /**
   * Creates a unique key for focus handling for the given attribute and value
   *
   * @param attributeId
   * @param valueCode
   * @returns focus key
   */
  createFocusId(attributeId: string, valueCode: string): string {
    return `${attributeId}--${valueCode}--focus`;
  }

  /**
   * Retrieves the display label for a characteristic value: the value text (including the
   * unit of measurement, if configured), the technical name in expert mode and, optionally,
   * the value price.
   *
   * The price is omitted by default, because most views render it separately
   * via `cx-configurator-price`. Only pass `withPrice = true` for views without a separate
   * price element (e.g. the options of a drop-down list).
   *
   * @param attribute - Parent attribute carrying unit metadata
   * @param value - Characteristic value
   * @param expMode - Whether expert mode is active
   * @param withPrice - Whether the value price is appended to the label
   */
  getValueLabel(
    attribute: Configurator.Attribute,
    value: Configurator.Value | undefined,
    expMode = false,
    withPrice = false
  ): string {
    if (!value) {
      return '';
    }
    let title = this.getValueDisplayWithUnitOfMeasurement(attribute, value);
    if (expMode && value.valueCode) {
      title += ` / [${value.valueCode}]`;
    }
    if (withPrice) {
      title += this.getValuePrice(value);
    }
    return title;
  }

  /**
   * Retrieves the display label for a characteristic: its label and, in expert mode, its technical name.
   *
   * @param attribute - Configurator attribute
   * @param expMode - Whether expert mode is active
   */
  getAttributeLabel(
    attribute: Configurator.Attribute,
    expMode = false
  ): string {
    let title = attribute.label ?? '';
    if (expMode && attribute.name) {
      title += ` / [${attribute.name}]`;
    }
    return title;
  }

  /**
   * Retrieves the image caption for a characteristic value (shortened, with an ellipsis added,
   * when longer than {@link ConfiguratorAttributeBaseComponent.MAX_IMAGE_LABEL_CHARACTERS} characters).
   *
   * @param attribute - Parent attribute carrying unit metadata
   * @param value - Characteristic value
   * @param expMode - Whether expert mode is active
   */
  getImageValueLabel(
    attribute: Configurator.Attribute,
    value: Configurator.Value,
    expMode = false
  ): string {
    return this.shortenImageLabel(
      this.getValueLabel(attribute, value, expMode)
    );
  }

  /**
   * Retrieves label with or without technical name depending whether the expert mode is set or not.
   *
   * @param expMode - Is expert mode set?
   * @param label - value label
   * @param techName - value technical name
   * @param value - Configurator value
   * @deprecated since 221121.23 - Use {@link getAttributeLabel} for characteristics or {@link getValueLabel} for values instead.
   */
  getLabel(
    expMode: boolean,
    label: string | undefined,
    techName: string | undefined,
    value?: Configurator.Value
  ): string {
    let title = label ? label : '';
    if (expMode && techName) {
      title += ` / [${techName}]`;
    }
    title += this.getValuePrice(value);
    return title;
  }

  /**
   * Retrieves image label with or without technical name depending whether the expert mode is set or not.
   * If the length of the label is longer than 'MAX_IMAGE_LABEL_CHARACTERS' characters, it will be shortened and ellipsis will be added at the end.
   *
   * @param expMode - Is expert mode set?
   * @param label - value label
   * @param techName - value technical name
   * @param value - Configurator value
   * @deprecated since 221121.23 - Use {@link getImageValueLabel} instead.
   */
  getImageLabel(
    expMode: boolean,
    label: string | undefined,
    techName: string | undefined,
    value?: Configurator.Value
  ): string {
    return this.shortenImageLabel(
      this.getLabel(expMode, label, techName, value)
    );
  }

  protected shortenImageLabel(labelForImage: string): string {
    return labelForImage?.trim().length >=
      ConfiguratorAttributeBaseComponent.MAX_IMAGE_LABEL_CHARACTERS
      ? labelForImage
          .substring(
            0,
            ConfiguratorAttributeBaseComponent.MAX_IMAGE_LABEL_CHARACTERS
          )
          .concat('...')
      : labelForImage;
  }

  /**
   * Fetches the first image for a given value
   *
   * @param value Value
   * @returns Image
   */
  getImage(value: Configurator.Value): Configurator.Image | undefined {
    const images = value.images;
    return images ? images[0] : undefined;
  }

  /**
   * Retrieves a translation key for a value with a price.
   *
   * @param isReadOnly - is attribute a read-only?
   * @returns - translation key for a value with price
   */
  getAriaLabelForValueWithPrice(isReadOnly: boolean): string {
    return isReadOnly
      ? 'configurator.a11y.readOnlyValueOfAttributeFullWithPrice'
      : 'configurator.a11y.valueOfAttributeFullWithPrice';
  }

  /**
   * Retrieves a translation key for a value.
   *
   * @param isReadOnly - is attribute a read-only?
   * @returns - translation key for a value with price
   */
  getAriaLabelForValue(isReadOnly: boolean): string {
    return isReadOnly
      ? 'configurator.a11y.readOnlyValueOfAttributeFull'
      : 'configurator.a11y.valueOfAttributeFull';
  }

  /**
   * Retrieves the styling classes for the image element.
   *
   * @param attribute
   * @param value
   * @param styleClass
   * @return - corresponding style classes for the image element
   */
  getImgStyleClasses(
    attribute: Configurator.Attribute,
    value: Configurator.Value,
    styleClass: string
  ): string {
    if (!this.isReadOnly(attribute)) {
      styleClass += ' cx-img-hover';
      if (value.selected) {
        styleClass += ' cx-img-selected';
      }
    }
    return styleClass;
  }

  protected getValuePrice(value: Configurator.Value | undefined): string {
    if (value?.valuePrice?.value && !value.selected) {
      if (value.valuePrice.value < 0) {
        return ` [${value.valuePrice?.formattedValue}]`;
      } else if (value.valuePrice.value > 0) {
        return ` [+${value.valuePrice?.formattedValue}]`;
      }
    }
    return '';
  }

  /**
   * Get code from attribute.
   * The code is not a mandatory attribute (since not available for VC flavor),
   * still it is mandatory in the context of CPQ. Calling this method therefore only
   * makes sense when CPQ is active. In case the method is called in the wrong context, an exception will
   * be thrown
   *
   * @param {Configurator.Attribute} attribute
   * @returns {number} Attribute code
   */
  protected getAttributeCode(attribute: Configurator.Attribute): number {
    const code = attribute.attrCode;
    if (code) {
      return code;
    } else {
      throw new Error('No attribute code for: ' + attribute.name);
    }
  }

  /**
   * Checks if attribute type allows additional values
   *
   * @param attribute Attribute
   * @returns true if attribute type allows to enter additional values
   */
  protected isWithAdditionalValues(attribute: Configurator.Attribute): boolean {
    const uiType = attribute.uiType;
    return (
      uiType === Configurator.UiType.RADIOBUTTON_ADDITIONAL_INPUT ||
      uiType === Configurator.UiType.DROPDOWN_ADDITIONAL_INPUT
    );
  }

  protected isRequiredErrorMsg(attribute: Configurator.Attribute): boolean {
    return (attribute.required && attribute.incomplete) || false;
  }

  protected isUserInput(attribute: Configurator.Attribute): boolean {
    return (
      attribute.uiType === Configurator.UiType.STRING ||
      attribute.uiType === Configurator.UiType.NUMERIC
    );
  }

  protected isDropDown(attribute: Configurator.Attribute): boolean {
    return (
      attribute.uiType === Configurator.UiType.DROPDOWN ||
      attribute.uiType === Configurator.UiType.DROPDOWN_PRODUCT
    );
  }

  protected getSelectedValue(
    attribute: Configurator.Attribute
  ): Configurator.Value | undefined {
    return attribute.values?.find((value) => value.selected);
  }

  protected isNoValueSelected(attribute: Configurator.Attribute): boolean {
    const selectedValue = this.getSelectedValue(attribute);
    if (selectedValue) {
      return selectedValue.valueCode === Configurator.RetractValueCode;
    }
    return true;
  }

  /**
   * Retrieves the translatable for container min/max row information.
   * A bound of 0 is treated as unset so it does not appear in the text.
   * When both bounds are set and equal, an exact-count message is used.
   *
   * @param minRows - optional minimum row count
   * @param maxRows - optional maximum row count
   * @returns the translatable, or `undefined` if there is no meaningful bound
   */
  getContainerRowInfoKey(
    minRows?: number,
    maxRows?: number
  ): Translatable | undefined {
    const hasMinRows = minRows != null && minRows > 0;
    const hasMaxRows = maxRows != null && maxRows > 0;

    if (hasMinRows && hasMaxRows) {
      if (minRows === maxRows) {
        return {
          key: 'configurator.attribute.containerExactRows',
          params: { count: minRows },
        };
      }
      return {
        key: 'configurator.attribute.containerMinMaxRows',
        params: { minRows, maxRows },
      };
    }
    if (hasMinRows) {
      return {
        key: 'configurator.attribute.containerMinRows',
        params: { count: minRows },
      };
    }
    if (hasMaxRows) {
      return {
        key: 'configurator.attribute.containerMaxRows',
        params: { count: maxRows },
      };
    }
    return undefined;
  }

  /**
   * Remaining products needed to meet the container `minRows` requirement.
   * A bound of 0 or an unset value is treated as no minimum.
   *
   * @param minRows - optional minimum row count
   * @param rows - optional container rows used to count selected products
   * @returns remaining product count
   */
  getContainerRemainingRequiredCount(
    minRows?: number,
    rows?: Configurator.ContainerRow[]
  ): number {
    const effectiveMinRows = minRows != null && minRows > 0 ? minRows : 0;
    const selectedRows = rows?.filter((row) => row.selected).length ?? 0;
    return Math.max(effectiveMinRows - selectedRows, 0);
  }

  /**
   * Retrieves the translatable for the container required message.
   *
   * @param minRows - optional minimum row count
   * @param rows - optional container rows used to count selected products
   * @returns translatable for the required message
   */
  getContainerRequiredMessageKey(
    minRows?: number,
    rows?: Configurator.ContainerRow[]
  ): Translatable | undefined {
    const count = this.getContainerRemainingRequiredCount(minRows, rows);
    if (count && count >= 1) {
      return {
        key: 'configurator.attribute.containerRequiredMessage',
        params: {
          count: this.getContainerRemainingRequiredCount(minRows, rows),
        },
      };
    }
    return undefined;
  }

  /**
   * Retrieves the length of the value description.
   *
   * @returns - the length of the value description
   */
  getValueDescriptionLength(): number {
    return (
      this.configuratorUISettingsConfig.productConfigurator?.descriptions
        ?.valueDescriptionLength ?? 70
    );
  }

  protected isReadOnly(attribute: Configurator.Attribute): boolean {
    if (attribute.uiType) {
      return (
        attribute.uiType === Configurator.UiType.READ_ONLY ||
        attribute.uiType ===
          Configurator.UiType.READ_ONLY_SINGLE_SELECTION_IMAGE ||
        attribute.uiType === Configurator.UiType.READ_ONLY_MULTI_SELECTION_IMAGE
      );
    }
    return false;
  }

  protected isValueDisplayed(
    attribute: Configurator.Attribute,
    value: Configurator.Value
  ): boolean {
    return (
      (this.isReadOnly(attribute) && value.selected) ||
      !this.isReadOnly(attribute)
    );
  }

  /**
   * Creates a text describing the current attribute that can be used as ARIA label.
   * Includes price information. If a total price is available this price will be used,
   * otherwise it falls back to the value price, or if no price is available,
   * no price information will be included in the text.
   *
   * @param attribute the attribute
   * @param value the value
   * @param considerSelectionState - optional, depending on the underlying UI control the screen
   * might announce the selection state on its own, so it is not always desired to include it here.
   * @returns translated text
   */
  protected getAriaLabelGeneric(
    attribute: Configurator.Attribute,
    value: Configurator.Value | undefined,
    considerSelectionState = false
  ): string {
    let ariaLabel = '';
    if (value) {
      const params: { value?: string; attribute?: string; price?: string } = {
        value: this.getValueDisplayWithUnitOfMeasurement(attribute, value),
        attribute: attribute.label,
      };

      const includedSelected = considerSelectionState && value.selected;
      let key = includedSelected
        ? 'configurator.a11y.selectedValueOfAttributeFullWithPrice'
        : this.getAriaLabelForValueWithPrice(this.isReadOnly(attribute));
      if (value.valuePriceTotal && value.valuePriceTotal?.value !== 0) {
        params.price = value.valuePriceTotal.formattedValue;
      } else if (value.valuePrice && value.valuePrice?.value !== 0) {
        params.price = value.valuePrice.formattedValue;
      } else {
        key = includedSelected
          ? 'configurator.a11y.selectedValueOfAttributeFull'
          : this.getAriaLabelForValue(this.isReadOnly(attribute));
      }

      this.translation
        .translate(key, params)
        .pipe(take(1))
        .subscribe((text) => (ariaLabel = text));
    }

    return ariaLabel;
  }

  /**
   * Extract corresponding value price formula parameters.
   * For all non-single selection types the complete price formula should be displayed at the value level.
   *
   * @param value - Configurator value
   * @return new price formula
   */
  extractValuePriceFormulaParameters(
    value: Configurator.Value | undefined
  ): ConfiguratorPriceComponentOptions {
    return {
      quantity: value?.quantity,
      price: value?.valuePrice,
      priceTotal: value?.valuePriceTotal,
      isLightedUp: value?.selected,
    };
  }

  /**
   * Merges the stored value price data into the given value, if available.
   * As the value might be read-only a new object will be returned combining price and value.
   *
   * @param value the value
   * @param changedPrices record of changed prices
   * @returns the new value with price
   */
  enrichValueWithPrice(
    value: Configurator.Value | undefined,
    changedPrices: Record<string, Configurator.PriceDetails>
  ): Configurator.Value | undefined {
    if (value && changedPrices && value.valueCode in changedPrices) {
      const price = changedPrices[value.valueCode];
      if (price) {
        value = { ...value, valuePrice: price };
      }
    }

    return value;
  }

  /**
   * Checks if the value is the last selected value.
   *
   * @param attributeName - attribute name
   * @param valueCode - code of the value
   * @returns true, only if this value is the last selected value
   */
  isLastSelected(attributeName: string, valueCode: string): boolean {
    return this.configuratorStorefrontUtilsService.isLastSelected(
      attributeName,
      valueCode
    );
  }

  /**
   * Verifies whether unit of measurement display is enabled via product configurator settings.
   */
  protected isDisplayUnitOfMeasurementEnabled(): boolean {
    return (
      this.configuratorUISettingsConfig.productConfigurator
        ?.displayUnitOfMeasurement ?? false
    );
  }

  /**
   * Localized unit label for input fields (numeric fields show it inside the control).
   *
   * @param unitOfMeasurement - Localized unit name from attribute metadata
   */
  getInputFieldUnitOfMeasurementLabel(unitOfMeasurement?: string): string {
    if (!this.isDisplayUnitOfMeasurementEnabled()) {
      return '';
    }
    return unitOfMeasurement?.trim() ?? '';
  }

  /**
   * Verifies whether a unit of measurement label should be shown beside an input field.
   *
   * @param unitOfMeasurement - Localized unit name from attribute metadata
   */
  showInputFieldUnitOfMeasurement(unitOfMeasurement?: string): boolean {
    return (
      this.getInputFieldUnitOfMeasurementLabel(unitOfMeasurement).length > 0
    );
  }

  /**
   * Retrieves the localized value text (`valueDisplay`), followed by the localized unit of
   * measurement of the attribute, if unit of measurement display is enabled via
   * {@link ProductConfiguratorUISettingsConfig.displayUnitOfMeasurement}.
   *
   * @param attribute - Parent attribute carrying unit metadata
   * @param value - Characteristic value
   */
  protected getValueDisplayWithUnitOfMeasurement(
    attribute: Configurator.Attribute,
    value: Configurator.Value | undefined
  ): string {
    const valueDisplay = value?.valueDisplay ?? '';
    return this.formatValueWithUnitOfMeasurement(
      valueDisplay,
      value?.valueCode,
      attribute.unitOfMeasurement
    );
  }

  /**
   * Retrieves the user input of the attribute, followed by the localized unit of
   * measurement of the attribute, if unit of measurement display is enabled via
   * {@link ProductConfiguratorUISettingsConfig.displayUnitOfMeasurement}.
   *
   * @param attribute - Configurator attribute
   * @returns User input with unit of measurement, or an empty string if there is no user input
   */
  getUserInputWithUnitOfMeasurement(
    attribute?: Configurator.Attribute
  ): string {
    if (!attribute?.userInput) {
      return '';
    }
    return this.formatValueWithUnitOfMeasurement(
      attribute.userInput,
      undefined,
      attribute.unitOfMeasurement
    );
  }

  /**
   * Retrieves the selected single value of the attribute, followed by the localized unit of
   * measurement of the attribute, if unit of measurement display is enabled via
   * {@link ProductConfiguratorUISettingsConfig.displayUnitOfMeasurement}.
   *
   * @param attribute - Configurator attribute
   * @returns Selected single value with unit of measurement, or an empty string if no single value is selected
   */
  getSelectedSingleValueWithUnitOfMeasurement(
    attribute?: Configurator.Attribute
  ): string {
    if (!attribute?.selectedSingleValue) {
      return '';
    }
    return this.formatValueWithUnitOfMeasurement(
      attribute.selectedSingleValue,
      undefined,
      attribute.unitOfMeasurement
    );
  }

  protected shouldFormatValueWithUnitOfMeasurement(
    valueCode?: string
  ): boolean {
    if (!this.isDisplayUnitOfMeasurementEnabled()) {
      return false;
    }
    return valueCode !== Configurator.RetractValueCode;
  }

  /**
   * Formats a characteristic value with the localized unit of measurement after the value.
   *
   * @param valueText - Raw value text without unit
   * @param valueCode - Optional value code (used to detect retract entries)
   * @param unitOfMeasurement - Attribute-level unit metadata
   */
  protected formatValueWithUnitOfMeasurement(
    valueText: string,
    valueCode?: string,
    unitOfMeasurement?: string
  ): string {
    if (!valueText || !this.shouldFormatValueWithUnitOfMeasurement(valueCode)) {
      return valueText;
    }

    const unit = unitOfMeasurement?.trim();
    if (!unit) {
      return valueText;
    }

    return `${valueText} ${unit}`;
  }
}
