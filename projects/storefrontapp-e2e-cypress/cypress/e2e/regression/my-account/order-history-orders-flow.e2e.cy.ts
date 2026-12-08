/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  clickOnPrimaryDialogButton,
  getCartItem,
} from '../../../helpers/b2b/b2b-saved-cart';
import {
  clickOnActionLink,
  goToB2COrderHistoryPage,
  interceptAddToCartEndpoint,
  interceptCartPageEndpoint,
  orderHistoryTest,
  verifyActionLinkHasText,
  waitForResponse,
} from '../../../helpers/order-history';
import { viewportContext } from '../../../helpers/viewport-context';
import { consignedOrderId, product } from '../../../sample-data/checkout-flow';
import { waitForOrderWithConsignmentToBePlacedRequest } from '../../../support/utils/order-placed';
import { isolateTestsBefore } from '../../../support/utils/test-isolation';

describe('Order History with orders', () => {
  viewportContext(['mobile'], () => {
    before(() => {
      goToB2COrderHistoryPage();
    });

    beforeEach(() => {
      cy.restoreLocalStorage();
    });

    afterEach(() => {
      cy.saveLocalStorage();
    });

    orderHistoryTest.checkIfOrderIsDisplayed();
    orderHistoryTest.checkSortingByCode();
    orderHistoryTest.checkCorrectDateFormat();
    orderHistoryTest.checkTabsAreDisplayedAfterNavigation();
  });
});

describe('Order details page', { testIsolation: false }, () => {
  isolateTestsBefore();
  viewportContext(['mobile', 'desktop'], () => {
    before(() => {
      goToB2COrderHistoryPage();

      cy.get('.cx-order-history-code > .cx-order-history-value')
        .contains(consignedOrderId)
        .as('orderHistoryCode');

      cy.get('@orderHistoryCode').click();
    });
    it('should display order details page with consigned entries', () => {
      cy.get('.cx-item-list-row .cx-link').should('contain', product.name);
      cy.get('.cx-item-list-row .cx-code').should('contain', product.code);
    });

    it('should add product to cart from order details page', () => {
      const addToCartAlias = interceptAddToCartEndpoint();

      const cartPageAlias = interceptCartPageEndpoint();

      verifyActionLinkHasText('Buy It Again');

      clickOnActionLink();

      waitForResponse(addToCartAlias);

      clickOnPrimaryDialogButton();

      waitForResponse(cartPageAlias);
      getCartItem(product.name).within(() => {
        cy.get('.cx-code').should('contain', product.code);
        cy.get('cx-item-counter input')
          .invoke('val')
          .then(Number)
          .should('be.gt', 0);
        // Removing the product from cart to avoid increasing qty over runs.
        cy.get('cx-item-counter')
          .get(`[aria-label="Remove one"]`)
          .first()
          .click();
      });
    });
  });
});
