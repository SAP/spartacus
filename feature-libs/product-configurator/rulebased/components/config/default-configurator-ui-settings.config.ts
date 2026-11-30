/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { ConfiguratorType } from '@spartacus/product-configurator/common';
import { ConfiguratorUISettingsConfig } from './configurator-ui-settings.config';

export const defaultConfiguratorUISettingsConfig: ConfiguratorUISettingsConfig =
  {
    productConfigurator: {
      updateDebounceTime: {
        quantity: 750,
        input: 500,
        date: 1500,
      },
      addRetractOption: false,
      descriptions: {
        attributeDescriptionLength: 100,
        valueDescriptionLength: 70,
      },
      cpqContainerDropDownListThreshold: 10,
      cpqHideBasePriceAndSelectedOptions: false,
      displayUnitOfMeasurement: false,
      overviewHeaderSelectors: [
        '.VariantConfigOverviewHeader',
        '.CpqConfigHeader',
      ],
      overviewMenuFilterTabVisible: {
        [ConfiguratorType.VARIANT]: true,
        [ConfiguratorType.CPQ]: true,
      },
    },
  };
