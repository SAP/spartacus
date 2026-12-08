/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  cartWithTotalVariantProduct,
  getApparelCheckoutUser,
  products,
  variantProduct,
} from '../sample-data/apparel-checkout-flow';
import { assertAddressForm } from './address-book';
import { login } from './auth-forms';
import * as guestCheckout from './checkout-as-guest';
import * as checkout from './checkout-flow';
import { AddressData } from './checkout-forms';
import { waitForPage } from './navigation';
import { validateUpdateProfileForm } from './update-profile';
import {
  addMutipleProductWithoutVariantToCart,
  addVariantOfSameProductToCart,
  APPAREL_CURRENCY,
  visitProductWithoutVariantPage,
} from './variants/apparel-checkout-flow';

export let variantUser;
export function generateVariantGuestUser() {
  variantUser = getApparelCheckoutUser();
}

export function testCheckoutVariantAsGuest() {
  it('should perform checkout as guest, create an account and verify guest data', () => {
    checkout.goToCheapProductDetailsPage(products[0]);
    addVariantOfSameProductToCart();

    visitProductWithoutVariantPage();
    addMutipleProductWithoutVariantToCart();

    checkout.goToCheapProductDetailsPage(products[0]);
    checkout.addCheapProductToCartAndProceedToCheckout(variantProduct);

    guestCheckout.loginAsGuest(variantUser);

    checkout.checkSummaryAmount(cartWithTotalVariantProduct);

    checkout.fillAddressFormWithCheapProduct(variantUser);

    checkout.verifyDeliveryOptions();

    checkout.fillPaymentFormWithCheapProduct(variantUser, undefined);

    checkout.placeOrderWithCheapProduct(
      variantUser,
      cartWithTotalVariantProduct,
      APPAREL_CURRENCY
    );

    checkout.verifyOrderConfirmationPageWithCheapProduct(
      variantUser,
      variantProduct,
      true
    );
    guestCheckout.createAccountFromGuest(
      variantUser.password,
      variantUser.email
    );

    cy.selectUserMenuOption({
      option: 'Personal Details',
    });

    cy.selectUserMenuOption({
      option: 'Address Book',
    });

    assertAddressForm(
      {
        firstName: variantUser.firstName,
        lastName: variantUser.lastName,
        phone: '',
        address: variantUser.address,
      } as AddressData,
      'GB'
    );

    cy.selectUserMenuOption({
      option: 'Payment Details',
    });

    cy.get('.cx-payment .cx-body').then(() => {
      cy.get('cx-card').should('exist');
    });

    cy.selectUserMenuOption({
      option: 'Personal Details',
    });

    validateUpdateProfileForm(
      'Mr.',
      variantUser.firstName,
      variantUser.lastName
    );
    checkout.signOut();
  });
}

export function testCheckoutVariantAsGuestAndVerifyCart() {
  // JDK21: identified bug CXSPA-10758, test skipped until fix gets applied
  it('should perform checkout as guest, create an account and verify guest data, and verify cart persists after registering', () => {
    cy.log('skip: will be fixed by CXSPA-10758');
  });
}

export function testCheckoutRegisteredUser() {
  it('should perform checkout with a registered user', () => {
    const regVariantUser = getApparelCheckoutUser();
    checkout.visitHomePage();

    checkout.clickHamburger();

    checkout.registerUser(false, regVariantUser);
    checkout.goToCheapProductDetailsPage(products[0]);
    addVariantOfSameProductToCart();
    visitProductWithoutVariantPage();
    addMutipleProductWithoutVariantToCart();
    checkout.goToCheapProductDetailsPage(products[0]);
    checkout.addCheapProductToCartAndLogin(regVariantUser, products[0]);
    checkout.checkSummaryAmount(cartWithTotalVariantProduct);
    checkout.fillAddressFormWithCheapProduct(regVariantUser);
    checkout.verifyDeliveryOptions();
    checkout.fillPaymentFormWithCheapProduct(regVariantUser, undefined);
    checkout.placeOrderWithCheapProduct(
      regVariantUser,
      cartWithTotalVariantProduct,
      APPAREL_CURRENCY
    );
    checkout.verifyOrderConfirmationPageWithCheapProduct(
      regVariantUser,
      products[0],
      true
    );
  });
}
