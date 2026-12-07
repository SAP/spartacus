/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { waitForPage } from '../../../helpers/navigation';
import { viewportContext } from '../../../helpers/viewport-context';
import { clearAllStorage } from '../../../support/utils/clear-all-storage';

context('Password Visibility', () => {
  viewportContext(['mobile'], () => {
    beforeEach(() => {
      clearAllStorage();
    });

    it('should verify password is hidden by default on registration page', () => {
      const registerPage = waitForPage('/login/register', 'getRegisterPage');
      cy.visit('/login/register');
      cy.wait(`@${registerPage}`).its('response.statusCode').should('eq', 200);

      cy.get('cx-password-visibility-toggle button').should('have.length', 2);
    });

    it('should verify password is hidden by default on my account password page', () => {
      cy.requireLoggedIn();
      const myAccountUpdatePasswordPage = waitForPage(
        '/my-account/update-password',
        'getMyAccountUpdatePasswordPage'
      );
      cy.visit('/my-account/update-password');
      cy.wait(`@${myAccountUpdatePasswordPage}`)
        .its('response.statusCode')
        .should('eq', 200);

      cy.get('cx-password-visibility-toggle button').should('have.length', 3);
    });
  });
});
