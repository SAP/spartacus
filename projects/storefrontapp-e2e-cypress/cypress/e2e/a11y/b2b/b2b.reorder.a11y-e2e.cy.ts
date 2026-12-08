/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { goToB2BOrderHistoryPage } from '../../../helpers/order-history';
import { POWERTOOLS_BASESITE } from '../../../sample-data/b2b-checkout';
import { clearAllStorage } from '../../../support/utils/clear-all-storage';

describe('Reorder accessibility', () => {
  before(() => {
    clearAllStorage();
    Cypress.env('BASE_SITE', POWERTOOLS_BASESITE);
    cy.a11yContinuumSetup();

    goToB2BOrderHistoryPage();
  });

  it('Reorder', () => {
    cy.get('cx-order-history .cx-order-history-value').first().click();
    cy.get('button').contains(' Reorder ').click();
    cy.get('cx-reorder-dialog').a11yRunContinuumTest();

    cy.get('button').contains(' Continue ').click();
    cy.get('p[aria-live="polite"]').a11yRunContinuumTest();
  });
});
