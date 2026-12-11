/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  CdkListbox,
  CdkOption,
  ListboxValueChangeEvent,
} from '@angular/cdk/listbox';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  OnInit,
  ViewChild,
  inject,
} from '@angular/core';

import { AsyncPipe, NgClass, NgFor, NgIf } from '@angular/common';
import {
  FormsModule,
  ReactiveFormsModule,
  UntypedFormControl,
} from '@angular/forms';
import {
  Config,
  FeatureDirective,
  TranslatePipe,
  TranslationService,
} from '@spartacus/core';
import { FocusDirective } from '@spartacus/storefront';
import { take } from 'rxjs/operators';
import { ConfiguratorCommonsService } from '../../../../core/facade/configurator-commons.service';
import { Configurator } from '../../../../core/model/configurator.model';
import { ConfiguratorPriceComponent } from '../../../price/configurator-price.component';
import { ConfiguratorStorefrontUtilsService } from '../../../service/configurator-storefront-utils.service';
import { ConfiguratorShowMoreComponent } from '../../../show-more/configurator-show-more.component';
import { ConfiguratorAttributeCompositionContext } from '../../composition/configurator-attribute-composition.model';
import { ConfiguratorAttributePriceChangeService } from '../../price-change/configurator-attribute-price-change.service';
import { ConfiguratorAttributeQuantityComponent } from '../../quantity/configurator-attribute-quantity.component';
import { ConfiguratorAttributeQuantityService } from '../../quantity/configurator-attribute-quantity.service';
import { ConfiguratorAttributeSingleSelectionBaseComponent } from '../base/configurator-attribute-single-selection-base.component';
import { ConfiguratorAttributeInputFieldComponent } from '../input-field/configurator-attribute-input-field.component';
import { ConfiguratorAttributeNumericInputFieldComponent } from '../numeric-input-field/configurator-attribute-numeric-input-field.component';

@Component({
  selector: 'cx-configurator-attribute-drop-down',
  templateUrl: './configurator-attribute-drop-down.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ConfiguratorAttributePriceChangeService],
  imports: [
    NgIf,
    NgClass,
    FocusDirective,
    NgFor,
    FormsModule,
    ReactiveFormsModule,
    FeatureDirective,
    CdkListbox,
    CdkOption,
    ConfiguratorShowMoreComponent,
    ConfiguratorPriceComponent,
    ConfiguratorAttributeQuantityComponent,
    ConfiguratorAttributeNumericInputFieldComponent,
    ConfiguratorAttributeInputFieldComponent,
    AsyncPipe,
    TranslatePipe,
  ],
})
export class ConfiguratorAttributeDropDownComponent
  extends ConfiguratorAttributeSingleSelectionBaseComponent
  implements OnInit, OnDestroy
{
  attributeDropDownForm = new UntypedFormControl('');
  group: string;
  isOpen = false;
  dropdownDirection: 'down' | 'up' = 'down';

  @ViewChild('dropdownTrigger')
  protected dropdownTriggerRef?: ElementRef<HTMLButtonElement>;

  @ViewChild(CdkListbox)
  protected dropdownPanel?: CdkListbox<string>;

  protected readonly DROPDOWN_PANEL_MAX_HEIGHT = 200;

  protected readonly cdr = inject(ChangeDetectorRef);
  protected readonly ngZone = inject(NgZone);
  protected scrollHandler?: EventListener;

  protected config = inject(Config);

  constructor(
    protected quantityService: ConfiguratorAttributeQuantityService,
    protected translation: TranslationService,
    protected attributeComponentContext: ConfiguratorAttributeCompositionContext,
    protected configuratorCommonsService: ConfiguratorCommonsService,
    protected configuratorStorefrontUtilsService: ConfiguratorStorefrontUtilsService
  ) {
    super(
      quantityService,
      translation,
      attributeComponentContext,
      configuratorCommonsService,
      configuratorStorefrontUtilsService
    );

    this.group = attributeComponentContext.group.id;
  }

  /**
   * Synchronizes the reactive form with the attribute's current single selection.
   */
  ngOnInit(): void {
    this.attributeDropDownForm.setValue(this.attribute.selectedSingleValue);
  }

  /**
   * Values bound to the CDK drop-down panel (single selection is still an array).
   */
  get value(): string[] {
    const selectedCode = this.getSelectedValue()?.valueCode;
    return selectedCode ? [selectedCode] : [];
  }

  /**
   * Opens or closes the custom drop-down panel and updates focus and scroll handling.
   */
  toggle(): void {
    this.isOpen = !this.isOpen;
    if (this.isOpen) {
      this.updateDirection();
      this.attachScrollListener();
      this.focusPanelAfterOpen();
    } else {
      this.detachScrollListener();
      this.dropdownTriggerRef?.nativeElement.focus();
    }
  }

  /**
   * Closes the custom drop-down panel and returns focus to the trigger button.
   */
  close(): void {
    const wasOpen = this.isOpen;
    this.isOpen = false;
    this.detachScrollListener();
    if (wasOpen) {
      this.dropdownTriggerRef?.nativeElement.focus();
    }
  }

  /**
   * Detaches window listeners when the component is destroyed.
   */
  ngOnDestroy(): void {
    this.detachScrollListener();
  }

  /**
   * Handles CDK drop-down panel selection changes (keyboard or pointer).
   */
  onValueChange(event: ListboxValueChangeEvent<string>): void {
    const value = event.value[0];
    if (value !== undefined) {
      this.selectOption(value);
    }
  }

  /**
   * Selects the value with the given code and persists the configuration update.
   *
   * @param valueCode - Code of the value to select
   */
  selectOption(valueCode: string): void {
    this.attributeDropDownForm.setValue(valueCode);
    this.onSelect(valueCode);
    this.close();
  }

  /**
   * Returns the display label for a drop-down option (without inline price).
   *
   * @param value - Configurator value, if defined
   * @returns Label text for the option
   */
  getOptionLabel(value: Configurator.Value | undefined): string {
    return this.getLabel(this.expMode, value?.valueDisplay, value?.valueCode);
  }

  /**
   * Returns the formatted price string for an unselected list option, if applicable.
   *
   * @param value - Configurator value
   * @param prices - Price overrides from the price-change service
   * @returns Formatted price for display in the option row, or `undefined` if hidden
   */
  getOptionPriceDisplay(
    value: Configurator.Value,
    prices: Record<string, Configurator.PriceDetails>
  ): string | undefined {
    const enriched = this.enrichValueWithPrice(value, prices);
    if (!enriched?.valuePrice?.value || enriched.selected) {
      return undefined;
    }
    const formatted = enriched.valuePrice.formattedValue ?? '';
    return enriched.valuePrice.value > 0 ? '+' + formatted : formatted;
  }

  /**
   * Builds the accessible name for a drop-down option, including price when present.
   *
   * @param value - Configurator value
   * @param prices - Price overrides from the price-change service
   * @returns Translated aria-label text
   */
  getOptionAriaLabel(
    value: Configurator.Value,
    prices: Record<string, Configurator.PriceDetails>
  ): string {
    return this.getAriaLabel(
      this.enrichValueWithPrice(value, prices),
      this.attribute
    );
  }

  /**
   * Builds the accessible name for the closed trigger from the current selection.
   *
   * @param prices - Price overrides from the price-change service
   * @returns Translated aria-label text, or an empty string when nothing is selected
   */
  getSelectedValueAriaLabel(
    prices: Record<string, Configurator.PriceDetails>
  ): string {
    const value = this.getSelectedValue();
    return value ? this.getOptionAriaLabel(value, prices) : '';
  }

  /**
   * Returns the value that is currently marked as selected in the attribute model.
   *
   * @returns Selected value, if any
   */
  getSelectedValue(): Configurator.Value | undefined {
    return this.attribute.values?.find((value) => value?.selected);
  }

  /**
   * Returns the description of the currently selected value.
   *
   * @returns Value description, or an empty string when none is defined
   */
  getSelectedValueDescription(): string {
    return this.getSelectedValue()?.description ?? '';
  }

  protected focusPanelAfterOpen(): void {
    this.ngZone.onStable.pipe(take(1)).subscribe(() => {
      this.dropdownPanel?.focus();
    });
  }

  protected updateDirection(): void {
    const rect = this.dropdownTriggerRef?.nativeElement.getBoundingClientRect();
    if (!rect) {
      return;
    }
    this.dropdownDirection =
      window.innerHeight - rect.bottom >= this.DROPDOWN_PANEL_MAX_HEIGHT
        ? 'down'
        : 'up';
  }

  protected attachScrollListener(): void {
    this.scrollHandler = () => {
      this.close();
      this.cdr.detectChanges();
    };
    window.addEventListener('scroll', this.scrollHandler, true);
  }

  protected detachScrollListener(): void {
    if (this.scrollHandler) {
      window.removeEventListener('scroll', this.scrollHandler, true);
      this.scrollHandler = undefined;
    }
  }
}
