/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import * as asm from '../../../helpers/asm';
import { agentLogin } from '../../../helpers/auth-forms';
import * as checkout from '../../../helpers/checkout-flow';
import {
  getASMB2CCustomer,
  getB2CAgent,
  getProductCode,
} from '../../../sample-data/asm-flow';
import { clearAllStorage } from '../../../support/utils/clear-all-storage';
import { login } from '../../../support/utils/login';

const agent = getB2CAgent();
context('Assisted Service Module', () => {
  before(() => {
    clearAllStorage();
  });

  describe('ASM Customer list', () => {
    it('checking custom list features (CXSPA-1595)', () => {
      const customer = getASMB2CCustomer();

      const productCode = getProductCode();
      asm.placeOrderForB2CCustomer(
        customer.email,
        customer.password,
        productCode
      );
      checkout.signOutUser();
      login(customer.email, customer.password).then((res) => {
        cy.addToCart(productCode, 1, res.body.access_token);
      });
      checkout.visitHomePage('asm=true');
      cy.get('cx-asm-main-ui').should('exist');
      cy.get('cx-asm-main-ui').should('be.visible');

      cy.get('.cx-asm-customer-list .cx-asm-customer-list-link').click();
      agentLogin(agent.userName, agent.password);
      asm.asmCustomerLists();
    });

    it('checking pagination (CXSPA-2109)', () => {
      checkout.visitHomePage('asm=true');
      cy.get('cx-asm-main-ui').should('exist');
      cy.get('cx-asm-main-ui').should('be.visible');

      cy.get('.cx-asm-customer-list .cx-asm-customer-list-link').click();
      agentLogin(agent.userName, agent.password);
      asm.asmCustomerListPagination();
    });

    it('checking c360 view link in customer list (CXSPA-6858)', () => {
      checkout.visitHomePage('asm=true');
      cy.get('cx-asm-main-ui').should('exist');
      cy.get('cx-asm-main-ui').should('be.visible');

      cy.get('.cx-asm-customer-list .cx-asm-customer-list-link').click();
      agentLogin(agent.userName, agent.password);
      asm.asmCustomerListC360Link();
    });
  });
});
