/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */
import * as fiscal from '../../../helpers/fiscal-id';
import { fiscalIdData as data } from '../../../sample-data/fiscal-id';
import { POWERTOOLS_BASESITE } from '../../../sample-data/b2b-checkout';
import { user } from '../../../sample-data/checkout-flow';

// This suite changes real backend configuration. Run it explicitly against a test backend.
const enabled =
  Cypress.env('FISCAL_ID_E2E') === true ||
  Cypress.env('FISCAL_ID_E2E') === 'true';
const suite = enabled ? context : context.skip;

suite('Fiscal ID UI E2E (requires FISCAL_ID_E2E and HAC configuration)', () => {
  let prepared = false;
  let originalEnvironment: Record<string, unknown>;
  beforeEach(() => {
    prepared = false;
    originalEnvironment = Object.fromEntries(
      [
        'BASE_SITE',
        'BASE_CURRENCY',
        'OCC_PREFIX_USER_ENDPOINT',
        'OCC_PREFIX_ORDER_ENDPOINT',
        'CLIENT_ID',
        'OAUTH_REDIRECT_URI',
        'OAUTH_LOGIN_ORIGIN',
      ].map((name) => [name, Cypress.env(name)])
    );
    fiscal.state.b2bReady = false;
    fiscal.state.savedPaymentId = undefined;
    fiscal.state.orders = {};
    fiscal.state.completed = [];
    fiscal.state.failures = [];
    cy.task('fiscalId:snapshot', [POWERTOOLS_BASESITE, fiscal.b2cSite], {
      timeout: 120000,
    }).then(() => {
      prepared = true;
    });
  });
  afterEach(() => {
    fiscal.writeReport();
    if (prepared) cy.task('fiscalId:restore', null, { timeout: 120000 });
    cy.then(() => {
      Cypress.env(originalEnvironment);
    });
  });

  // A single journey preserves the QA-required 001 -> 005 order and recreates all orders on retry.
  it('executes TC-UI-001 through TC-UI-005 with independent carts and owner-scoped order isolation', () => {
    fiscal.startCase('TC-UI-001: REQUIRED_UNCHECKED, B2B Account');
    fiscal.configure(POWERTOOLS_BASESITE, 'SAP_REQUIRED_UNCHECKED');
    fiscal.beginCart(POWERTOOLS_BASESITE, { account: true });
    fiscal.interceptRequests();
    fiscal.inspectInput(true, true);
    fiscal.assertRequiredEmpty();
    fiscal.enterWithoutProcessing(data.uncheckedA);
    fiscal.submit(data.uncheckedA);
    fiscal.finishAddressSteps();
    fiscal.assertDisplay(data.uncheckedA);
    fiscal.edit(true);
    cy.get(fiscal.input).should('have.value', data.uncheckedA);
    fiscal.enterWithoutProcessing(data.uncheckedB);
    fiscal.submit(data.uncheckedB);
    fiscal.finishAddressSteps();
    fiscal.assertDisplay(data.uncheckedB);
    fiscal.rememberOrder('001', data.uncheckedB);
    fiscal.completeCase('TC-UI-001');

    fiscal.startCase(
      'TC-UI-002: REQUIRED_STRICT, BOPIS, new card and manual Billing Address'
    );
    fiscal.configure(fiscal.b2cSite, 'SAP_REQUIRED_STRICT');
    fiscal.beginCart(fiscal.b2cSite, { pickup: true });
    fiscal.interceptRequests();
    fiscal.fillCard(true);
    fiscal.inspectInput(true);
    cy.location('pathname').should('include', '/payment-details');
    cy.get('cx-delivery-address').should('not.exist');
    fiscal.assertRequiredEmpty();
    fiscal.enterWithoutProcessing(data.invalid);
    fiscal.submit(data.invalid, 'fiscal.id.invalid.format');
    cy.get('cx-payment-form [formcontrolname="cardNumber"]').should(
      'have.value',
      user.payment.number
    );
    cy.get('cx-checkout-billing-address-form [formcontrolname="line1"]').should(
      'not.have.value',
      ''
    );
    fiscal.enterWithoutProcessing(data.customRejected);
    fiscal.submit(data.customRejected, 'fiscal.id.custom.validation.failed');
    fiscal.enterWithoutProcessing(data.validX);
    fiscal.submit(data.validX);
    fiscal.assertDisplay(data.validX);
    cy.get('#fiscalIdError').should('not.exist');
    fiscal.rememberOrder('002', data.validX);
    fiscal.completeCase('TC-UI-002');

    fiscal.startCase(
      'TC-UI-002 no-rule branch: Strict rejects a nonempty value'
    );
    fiscal.configure(fiscal.b2cSite, 'SAP_REQUIRED_STRICT', false);
    fiscal.beginCart(fiscal.b2cSite, { pickup: true });
    fiscal.interceptRequests();
    fiscal.fillCard(true);
    fiscal.enterWithoutProcessing(data.validX);
    fiscal.submit(data.validX, 'fiscal.id.rules.not.configured');
    cy.get('cx-place-order').should('not.exist');
    fiscal.completeCase('TC-UI-002 no-rule branch');
    fiscal.configure(fiscal.b2cSite, 'SAP_OPTIONAL_UNCHECKED');

    fiscal.startCase(
      'TC-UI-003 A: optional empty, mixed delivery/BOPIS, Same as Shipping'
    );
    fiscal.beginCart(fiscal.b2cSite, {
      pickup: true,
      mixed: true,
      newAddress: true,
    });
    fiscal.interceptRequests();
    fiscal.fillCard();
    fiscal.inspectInput(false);
    cy.get('cx-checkout-billing-address-form input[type="checkbox"]').should(
      'be.checked'
    );
    fiscal.enterWithoutProcessing('');
    fiscal.submit('');
    fiscal.assertDisplay();
    // Also verify that no backend rules do not prevent Unchecked binding.
    fiscal.configure(fiscal.b2cSite, 'SAP_OPTIONAL_UNCHECKED', false);
    fiscal.open('/checkout/payment-details');
    fiscal.enterWithoutProcessing(data.uncheckedA);
    fiscal.submit(data.uncheckedA);
    fiscal.assertDisplay(data.uncheckedA);
    if (
      Cypress.env('FISCAL_ID_PAUSE_AT_MIXED_REVIEW') === true ||
      Cypress.env('FISCAL_ID_PAUSE_AT_MIXED_REVIEW') === 'true'
    ) {
      cy.viewport(1280, 1000);
      cy.get('cx-checkout-review-payment').scrollIntoView();
      cy.location('href').then((url) =>
        cy.writeFile(
          'cypress/downloads/fiscal-id-paused.json',
          {
            scenario: 'TC-UI-003 A mixed Review',
            cartId: fiscal.state.cartId,
            url,
          },
          { log: false }
        )
      );
      cy.pause();
    }
    fiscal.edit();
    cy.reload();
    cy.get(fiscal.input).should('have.value', data.uncheckedA);
    fiscal.continueUnchanged(data.uncheckedA);
    fiscal.rememberOrder('003A', data.uncheckedA);
    fiscal.completeCase('TC-UI-003 A');

    fiscal.startCase('TC-UI-003 B: clear an existing Unchecked value');
    fiscal.configure(fiscal.b2cSite, 'SAP_OPTIONAL_UNCHECKED');
    fiscal.beginCart(fiscal.b2cSite, { pickup: true, mixed: true });
    fiscal.seedFiscal(data.uncheckedA);
    cy.reload();
    fiscal.interceptRequests();
    fiscal.fillCard();
    cy.get(fiscal.input).should('have.value', data.uncheckedA);
    fiscal.enterWithoutProcessing('');
    fiscal.submit('');
    fiscal.assertDisplay();
    fiscal.rememberOrder('003B');
    fiscal.completeCase('TC-UI-003 B');

    fiscal.startCase(
      'TC-UI-004 A: B2B Credit Card, Saved Payment, OPTIONAL_STRICT'
    );
    fiscal.configure(POWERTOOLS_BASESITE, 'SAP_OPTIONAL_STRICT');
    fiscal.beginCart(POWERTOOLS_BASESITE, { savedPayment: true });
    fiscal.interceptRequests();
    fiscal.inspectInput(false);
    cy.get('cx-payment-form').should('not.exist');
    fiscal.enterWithoutProcessing('');
    fiscal.submit('');
    fiscal.assertDisplay();
    fiscal.open('/checkout/payment-details');
    fiscal.enterWithoutProcessing(data.invalid);
    fiscal.submit(data.invalid, 'fiscal.id.invalid.format');
    cy.get('cx-payment-method cx-card').should('exist');
    fiscal.enterWithoutProcessing(data.validY);
    fiscal.submit(data.validY);
    fiscal.assertDisplay(data.validY);
    fiscal.rememberOrder('004A', data.validY);
    fiscal.completeCase('TC-UI-004 A');

    fiscal.startCase(
      'TC-UI-004 B: prepare a valid value via the binding API, then clear it'
    );
    fiscal.beginCart(POWERTOOLS_BASESITE, { savedPayment: true });
    fiscal.seedFiscal(data.validX);
    cy.reload();
    fiscal.interceptRequests();
    cy.get(fiscal.input).should('have.value', data.validX);
    fiscal.enterWithoutProcessing('');
    fiscal.submit('');
    fiscal.assertDisplay();
    fiscal.rememberOrder('004B');
    fiscal.completeCase('TC-UI-004 B');
    fiscal.startCase('TC-UI-004 order isolation');
    fiscal.viewOrder('001');
    fiscal.viewOrder('004B');
    fiscal.viewOrder('001');
    fiscal.loginFor(fiscal.b2cSite);
    fiscal.viewOrder('002');
    fiscal.viewOrder('003A');
    fiscal.viewOrder('003B');
    fiscal.viewOrder('002');
    fiscal.completeCase('TC-UI-004 order isolation');

    fiscal.startCase(
      'TC-UI-005: DISABLED, new order empty, historical order unchanged'
    );
    fiscal.configure(fiscal.b2cSite, 'SAP_OPTIONAL_UNCHECKED');
    fiscal.beginCart(fiscal.b2cSite);
    fiscal.seedFiscal(data.uncheckedA);
    fiscal.configure(fiscal.b2cSite, 'SAP_DISABLED');
    cy.reload();
    fiscal.interceptRequests();
    fiscal.fillCard();
    cy.get(fiscal.input).should('not.exist');
    fiscal.continueStep();
    cy.location('pathname').should('include', '/review-order');
    fiscal.assertNoProcessing();
    fiscal.assertDisplay();
    fiscal.rememberOrder('005');
    fiscal.viewOrder('003A');
    fiscal.completeCase('TC-UI-005');
    fiscal.assertCollectedFailures();
  });
});
