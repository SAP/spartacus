/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

export enum ProductScope {
  LIST = 'list',
  DETAILS = 'details',
  ATTRIBUTES = 'attributes',
  VARIANTS = 'variants',
  CODE = 'code',
  PRICE = 'price',
  /** Fetch the default stock information. */
  STOCK = 'stock',
  UNIT = 'unit',
  PROMOTIONS = 'promotions',
  LIST_ITEM = 'list_item',
  MULTI_DIMENSIONAL = 'multi_dimensional',
  MULTI_DIMENSIONAL_AVAILABILITY = 'multi_dimensional_availability',
  /** Fetch price including numeric value, formatted value and currency. */
  PRICE_VALUE = 'price_value',
}
