/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { ChangeDetectionStrategy, Component, Optional } from '@angular/core';
import { UntypedFormControl } from '@angular/forms';
import { CartItemContext, OrderEntry } from '@spartacus/cart/base/root';
import { FeatureDirective, TranslatePipe } from '@spartacus/core';
import { EMPTY, Observable } from 'rxjs';
import { CommonConfiguratorUtilsService } from '../../shared/utils/common-configurator-utils.service';
import { ConfigureCartEntryComponent } from '../configure-cart-entry/configure-cart-entry.component';

/**
 * Requires default change detection strategy, as the disabled state of the quantity form control may change,
 * which would not be properly detected with OnPush strategy.
 */
@Component({
  selector: 'cx-configurator-cart-entry-info',
  templateUrl: './configurator-cart-entry-info.component.html',
  changeDetection: ChangeDetectionStrategy.Default,
  imports: [
    NgIf,
    NgFor,
    ConfigureCartEntryComponent,
    AsyncPipe,
    TranslatePipe,
    FeatureDirective,
  ],
})
export class ConfiguratorCartEntryInfoComponent {
  constructor(
    @Optional() protected cartItemContext: CartItemContext,
    protected commonConfigUtilsService: CommonConfiguratorUtilsService
  ) {}

  readonly orderEntry$: Observable<OrderEntry> =
    this.cartItemContext?.item$ ?? EMPTY;

  readonly quantityControl$: Observable<UntypedFormControl> =
    this.cartItemContext?.quantityControl$ ?? EMPTY;

  readonly readonly$: Observable<boolean> =
    this.cartItemContext?.readonly$ ?? EMPTY;

  // TODO: remove the logic below when configurable products support "Saved Cart" and "Save For Later"
  readonly shouldShowButton$: Observable<boolean> =
    this.commonConfigUtilsService.isActiveCartContext(this.cartItemContext);

  /**
   * Verifies whether the configuration infos have any entries and the first entry has a status.
   * Only in this case we want to display the configuration summary
   *
   * @param item - Cart item
   * @returns whether the status of configuration infos entry has status
   */
  hasStatus(item: OrderEntry): boolean {
    const configurationInfos = item.configurationInfos;

    return configurationInfos
      ? configurationInfos.length > 0 && configurationInfos[0].status !== 'NONE'
      : false;
  }

  /**
   * Retrieves the configuration infos that carry a label (label and value are always set together).
   * Entries without a label are skipped, as they would render empty markup.
   *
   * @param item - Cart item
   * @returns configuration infos that can be displayed
   */
  getDisplayableInfos(
    item: OrderEntry
  ): NonNullable<OrderEntry['configurationInfos']> {
    return (item.configurationInfos ?? []).filter(
      (info) => !!info.configurationLabel
    );
  }

  /**
   * Verifies whether the configurator type is attribute based one.
   *
   * @param item - Order entry item
   * @returns 'True' if the expected configurator type, otherwise 'false'
   */
  isAttributeBasedConfigurator(item: OrderEntry): boolean {
    const configurationInfos = item.configurationInfos;

    return configurationInfos
      ? this.commonConfigUtilsService.isAttributeBasedConfigurator(
          configurationInfos[0]?.configuratorType
        )
      : false;
  }

  getHiddenConfigurationInfoId(index: number): string {
    return 'cx-configuration-hidden-info-' + index.toString();
  }
}
