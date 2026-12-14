/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { AsyncPipe } from '@angular/common';
import { Component, OnInit, inject, input, model } from '@angular/core';
import { TranslatePipe } from '@spartacus/core';
import { ICON_TYPE, IconComponent } from '@spartacus/storefront';
import { Observable } from 'rxjs';
import { ItemService } from '../../item.service';
import { BaseItem } from '../../organization.model';
import { DisableInfoService } from './disable-info.service';

@Component({
  selector: 'cx-org-disable-info',
  templateUrl: './disable-info.component.html',
  host: { class: 'content-wrapper' },
  imports: [IconComponent, AsyncPipe, TranslatePipe],
})
export class DisableInfoComponent<T extends BaseItem> implements OnInit {
  protected itemService = inject<ItemService<T>>(ItemService);
  protected disableInfoService =
    inject<DisableInfoService<T>>(DisableInfoService);

  /**
   * The localization of messages is based on the i18n root. Messages are
   * concatenated to the root, such as:
   *
   * `[i18nRoot].info.disabledEdit`
   */
  readonly i18nRoot = input<string>();

  /**
   * To configure the messages to display and override defaultMessageConfig
   */
  readonly displayInfoConfig = model<{
    disabledCreate?: boolean;
    disabledEdit?: boolean;
    disabledEnable?: boolean;
    disabledDisable?: boolean;
  }>();

  /**
   * Flag to enable display custom message(s) even if no condition has been met
   */
  readonly displayCustomInfo = input(false);

  /**
   * resolves the current item.
   */
  current$: Observable<T | undefined> = this.itemService.current$;

  iconTypes = ICON_TYPE;

  protected get defaultInfoConfig() {
    return {
      disabledCreate: false,
      disabledEdit: true,
      disabledEnable: true,
      disabledDisable: false,
    };
  }

  ngOnInit() {
    this.displayInfoConfig.set({
      ...this.defaultInfoConfig,
      ...this.displayInfoConfig(),
    });
  }

  displayDisabledCreate(item: T) {
    return (
      this.displayInfoConfig()?.disabledCreate &&
      this.disableInfoService.isItemDisabled(item)
    );
  }

  displayDisabledEdit(item: T) {
    return (
      this.displayInfoConfig()?.disabledEdit &&
      this.disableInfoService.isItemDisabled(item)
    );
  }

  displayDisabledEnable(item: T) {
    return (
      this.displayInfoConfig()?.disabledEnable &&
      this.disableInfoService.isParentDisabled(item)
    );
  }

  displayDisabledDisable(item: T) {
    return (
      this.displayInfoConfig()?.disabledDisable &&
      this.disableInfoService.isRootUnit(item)
    );
  }
}
