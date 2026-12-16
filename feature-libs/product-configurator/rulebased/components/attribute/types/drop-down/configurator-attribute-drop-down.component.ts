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
  CdkConnectedOverlay,
  CdkOverlayOrigin,
  ConnectedPosition,
  Overlay,
  ScrollStrategy,
} from '@angular/cdk/overlay';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  Injector,
  OnInit,
  QueryList,
  ViewChild,
  ViewChildren,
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
  FeatureToggles,
  TranslatePipe,
  TranslationService,
} from '@spartacus/core';
import { FocusDirective } from '@spartacus/storefront';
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
    CdkConnectedOverlay,
    CdkOverlayOrigin,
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
  implements OnInit
{
  attributeDropDownForm = new UntypedFormControl('');
  group: string;
  isOpen = false;

  /**
   * @deprecated since 2211.21. Not used by this component; will be removed in the next major release.
   */
  protected config = inject(Config);

  /**
   * Value bound to the CDK listbox (single selection is still an array).
   * Cached in a stable field so the binding does not emit a new array reference
   * on every change-detection cycle.
   */
  value: string[] = [];

  /**
   * When true, the CDK active list option shows Spartacus visual focus (keyboard use).
   * Enabled when the panel is opened via Enter/Space on the trigger or after ArrowUp/ArrowDown in the list.
   */
  panelArrowKeyNavigation = false;

  /** Set on trigger keydown so the ensuing click opens the panel in keyboard mode. */
  private openPanelViaKeyboard = false;

  /**
   * Preferred (below) and fallback (above) positions for the CDK overlay panel.
   * The flexible position strategy flips automatically when there is no room below.
   */
  readonly overlayPositions: ConnectedPosition[] = [
    { originX: 'start', originY: 'bottom', overlayX: 'start', overlayY: 'top' },
    { originX: 'start', originY: 'top', overlayX: 'start', overlayY: 'bottom' },
  ];

  @ViewChild('dropdownTrigger')
  protected dropdownTriggerRef?: ElementRef<HTMLButtonElement>;

  protected get dropdownTrigger(): HTMLButtonElement | undefined {
    return this.dropdownTriggerRef?.nativeElement;
  }

  @ViewChild(CdkListbox)
  protected dropdownPanel?: CdkListbox<string>;

  @ViewChildren(CdkOption)
  protected dropdownOptions?: QueryList<CdkOption<string>>;

  protected readonly injector = inject(Injector);
  protected readonly overlay = inject(Overlay);
  private readonly featureToggles = inject(FeatureToggles);

  /**
   * Whether the custom CDK drop-down list is used instead of the native `select`
   * (feature toggle `productConfiguratorDropDownList`).
   *
   * @returns `true` if the feature toggle is enabled
   */
  isDropDownListEnabled(): boolean {
    return !!this.featureToggles.productConfiguratorDropDownList;
  }

  /** Repositions the panel when the page scrolls; keeps it open like a native select. */
  protected readonly scrollStrategy: ScrollStrategy =
    this.overlay.scrollStrategies.reposition();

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
    this.refreshValue();
  }

  /**
   * Recomputes the cached listbox {@link value} from the attribute's current selection.
   */
  protected refreshValue(): void {
    const selectedCode = this.getSelectedValue()?.valueCode;
    this.value = selectedCode ? [selectedCode] : [];
  }

  /**
   * Opens or closes the custom drop-down panel and moves focus into the panel on open.
   */
  toggle(): void {
    if (this.isOpen) {
      this.close();
      return;
    }
    this.panelArrowKeyNavigation = this.openPanelViaKeyboard;
    this.openPanelViaKeyboard = false;
    this.isOpen = true;
    afterNextRender(
      () => {
        if (!this.isOpen) {
          return;
        }
        this.dropdownPanel?.focus();
      },
      { injector: this.injector }
    );
  }

  /**
   * Closes the custom drop-down panel.
   * `Escape` is handled by `cdkConnectedOverlay` itself, which emits `detach`.
   *
   * @param restoreFocus - Whether focus is moved back to the trigger button (default `true`)
   */
  close(restoreFocus = true): void {
    if (!this.isOpen) {
      return;
    }
    this.isOpen = false;
    this.panelArrowKeyNavigation = false;

    if (restoreFocus) {
      queueMicrotask(() => this.dropdownTrigger?.focus());
    }
  }

  /**
   * Closes the panel without restoring focus when the user tabs out of it,
   * so that the browser moves focus to the next focusable element (like a native select).
   */
  onOverlayKeydown(event: KeyboardEvent): void {
    if (event.key === 'Tab') {
      this.close(false);
    }
  }

  /**
   * Closes the panel when the user re-selects the option that is already selected.
   * `CdkListbox` emits no `valueChange` in that case, so the panel would otherwise stay open.
   * A newly selected option is handled by {@link onValueChange}.
   */
  protected closeIfActiveOptionSelected(): void {
    const activeOption = this.dropdownOptions?.find((option) =>
      option.isActive()
    );
    if (activeOption?.isSelected()) {
      this.close();
    }
  }

  /**
   * Handles a click on a list option.
   */
  onOptionClick(): void {
    this.closeIfActiveOptionSelected();
  }

  /**
   * Records keyboard activation on the trigger so open-via-Enter/Space shows the active-option ring.
   */
  onTriggerKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' || event.key === ' ') {
      this.openPanelViaKeyboard = true;
    }
  }

  /**
   * Enables the active-option focus ring after vertical listbox keyboard navigation
   * and closes the panel when `Enter`/`Space` confirms the already selected option.
   */
  onPanelKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      this.panelArrowKeyNavigation = true;
    } else if (event.key === 'Enter' || event.key === ' ') {
      this.closeIfActiveOptionSelected();
    }
  }

  /** Turns off arrow-key focus styling when the user switches to pointer input. */
  onPanelPointerDown(): void {
    this.panelArrowKeyNavigation = false;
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
    this.value = [valueCode];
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
}
