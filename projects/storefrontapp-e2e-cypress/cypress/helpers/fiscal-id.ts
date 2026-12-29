/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */
import { Order } from '@spartacus/order/root';
import { fiscalIdData as data } from '../sample-data/fiscal-id';
import {
  b2bProduct,
  b2bUser,
  POWERTOOLS_BASESITE,
} from '../sample-data/b2b-checkout';
import { getApparelCheckoutUser } from '../sample-data/apparel-checkout-flow';
import { user } from '../sample-data/checkout-flow';
import {
  createCart,
  addToCartWithProducts,
  addProductToB2BCart,
} from '../support/utils/cart';
import * as b2b from './b2b/b2b-checkout';
import { fillPaymentDetails, fillShippingAddress } from './checkout-forms';
import { defaultProduct, alternativeProduct } from './pickup-in-store-utils';
import { myCompanyAdminUser } from '../sample-data/shared-users';

export const b2cSite = 'apparel-uk-spa';
export const input = '#fiscalIdInput';
const b2cUser = getApparelCheckoutUser();
const defaultBaseUrl = Cypress.config('baseUrl');
const defaultClientId = Cypress.env('CLIENT_ID');
let refreshSequence = 0;
let interceptionSequence = 0;
let orderDetailSequence = 0;
let bindingAlias: `@${string}` = '@fiscalBind';
let placeOrderAlias: `@${string}` = '@fiscalPlaceOrder';
export interface FiscalOrder {
  code: string;
  site: string;
  value?: string;
}
export interface FiscalTestState {
  site: string;
  storefrontUrl: string;
  cartId: string;
  b2bReady: boolean;
  savedPaymentId?: string;
  orders: Record<string, FiscalOrder>;
  scenario: string;
  completed: string[];
  failures: {
    scenario: string;
    site: string;
    cartId: string;
    message: string;
  }[];
}
export const state: FiscalTestState = {
  site: '',
  storefrontUrl: defaultBaseUrl,
  cartId: '',
  b2bReady: false,
  orders: {},
  scenario: '',
  completed: [],
  failures: [],
};

export function startCase(name: string) {
  cy.then(() => {
    state.scenario = name;
  });
  cy.log(name);
}
export function completeCase(name: string) {
  cy.then(() => {
    state.completed.push(name);
  });
}
export function writeReport() {
  return cy.then(() =>
    cy.writeFile(
      Cypress.env('FISCAL_ID_REPORT_FILE') ||
        'cypress/downloads/fiscal-id-report.json',
      {
        completed: state.completed,
        failures: state.failures,
        orders: state.orders,
      },
      { log: false }
    )
  );
}
export function assertCollectedFailures() {
  cy.then(() =>
    expect(
      state.failures.map(
        (failure) => failure.scenario + ': ' + failure.message
      ),
      'Fiscal ID assertion failures'
    ).to.deep.eq([])
  );
}

function collectFailures(): boolean {
  return (
    Cypress.env('FISCAL_ID_COLLECT_FAILURES') === true ||
    Cypress.env('FISCAL_ID_COLLECT_FAILURES') === 'true'
  );
}
function assertOrderValue(order: Order, value?: string) {
  const check = () =>
    expect(
      order.sapCustomerFiscalId?.sapFiscalIdEntries?.[0]?.sapValue || '',
      'Order ' + order.code + ' Fiscal ID'
    ).to.eq(value || '');
  if (collectFailures()) {
    try {
      check();
    } catch (error) {
      state.failures.push({
        scenario: state.scenario,
        site: state.site,
        cartId: state.cartId,
        message: error.message,
      });
    }
  } else check();
}

export function configure(site: string, mode: string, rules = true) {
  return cy.task(
    'fiscalId:configure',
    {
      site,
      mode,
      rules,
      regex: data.regex,
      customRejectedValue: data.customRejected,
    },
    { timeout: 120000 }
  );
}

export function api<T = any>(
  path: string,
  method: Cypress.HttpMethod = 'GET',
  body?: Cypress.RequestBody,
  qs: Record<string, unknown> = {}
) {
  return cy.window({ log: false }).then((win) => {
    const auth = JSON.parse(win.localStorage.getItem('spartacus⚿⚿auth'));
    expect(
      typeof auth?.token?.access_token,
      'authenticated checkout user'
    ).to.eq('string');
    return cy.request<T>({
      method,
      url:
        Cypress.env('API_URL') +
        Cypress.env('OCC_PREFIX') +
        '/' +
        state.site +
        '/' +
        path,
      headers: { Authorization: 'Bearer ' + auth.token.access_token },
      body,
      qs: { lang: 'en', curr: state.site === b2cSite ? 'GBP' : 'USD', ...qs },
      log: false,
    });
  });
}

export function loginFor(site: string) {
  cy.then(() => {
    state.site = site;
    const storefrontUrl =
      Cypress.env(
        site === POWERTOOLS_BASESITE ? 'FISCAL_ID_B2B_URL' : 'FISCAL_ID_B2C_URL'
      ) || defaultBaseUrl;
    state.storefrontUrl = storefrontUrl;
    Cypress.env('OAUTH_REDIRECT_URI', storefrontUrl);
    Cypress.env('OAUTH_LOGIN_ORIGIN', storefrontUrl);
    Cypress.env(
      'CLIENT_ID',
      Cypress.env(
        site === POWERTOOLS_BASESITE
          ? 'FISCAL_ID_B2B_CLIENT_ID'
          : 'FISCAL_ID_B2C_CLIENT_ID'
      ) || defaultClientId
    );
    Cypress.env('BASE_SITE', site);
    Cypress.env('BASE_CURRENCY', site === b2cSite ? 'GBP' : 'USD');
    Cypress.env('OCC_PREFIX_USER_ENDPOINT', 'users');
    Cypress.env('OCC_PREFIX_ORDER_ENDPOINT', 'orders');
    cy.cxConfig({
      context: {
        baseSite: [site],
        currency: [site === b2cSite ? 'GBP' : 'USD'],
      },
    });
    cy.visit(
      storefrontUrl + '/' + site + '/en/' + (site === b2cSite ? 'GBP' : 'USD')
    );
    if (site === POWERTOOLS_BASESITE && !state.b2bReady) {
      b2b.loginB2bUser({
        ...myCompanyAdminUser,
        registrationData: {
          ...myCompanyAdminUser.registrationData,
          email:
            Cypress.env('FISCAL_ID_B2B_ADMIN_EMAIL') ||
            myCompanyAdminUser.registrationData.email,
          password:
            Cypress.env('FISCAL_ID_B2B_ADMIN_PASSWORD') ||
            myCompanyAdminUser.registrationData.password,
        },
      });
      cy.then(() => {
        state.b2bReady = true;
      });
    } else {
      cy.requireLoggedIn(
        site === POWERTOOLS_BASESITE
          ? b2bUser
          : {
              user: 'fiscal-b2c',
              registrationData: {
                email: b2cUser.email,
                firstName: b2cUser.firstName,
                lastName: b2cUser.lastName,
                password: b2cUser.password,
                titleCode: 'mr',
              },
            }
      );
    }
  });
}

export function open(path: string) {
  cy.then(() =>
    cy.visit(
      state.storefrontUrl +
        '/' +
        state.site +
        '/en/' +
        (state.site === b2cSite ? 'GBP' : 'USD') +
        path
    )
  );
}

export function readCart() {
  return cy.then(() =>
    api('users/current/carts/' + state.cartId, 'GET', undefined, {
      fields: 'FULL,sapCustomerFiscalId(FULL)',
    })
  );
}
export function assertCart(value?: string) {
  readCart().then(({ body }) => {
    const saved = body.sapCustomerFiscalId?.sapFiscalIdEntries?.[0]?.sapValue;
    if (value) expect(saved).to.eq(value);
    else expect(saved || '').to.eq('');
  });
}

export function seedFiscal(value: string) {
  cy.then(() =>
    api('users/current/carts/' + state.cartId + '/fiscalIds', 'PUT', {
      sapCountry: data.country,
      sapFiscalIdEntries: [{ sapType: data.type, sapValue: value }],
    })
  ).then(({ status }) => expect(status).to.be.within(200, 299));
  assertCart(value);
}

export function beginCart(
  site: string,
  options: {
    pickup?: boolean;
    mixed?: boolean;
    account?: boolean;
    newAddress?: boolean;
    savedPayment?: boolean;
  } = {}
) {
  loginFor(site);
  cy.window({ log: false }).then((win) => {
    const auth = JSON.parse(win.localStorage.getItem('spartacus⚿⚿auth')).token;
    createCart(auth.access_token).then(({ body }) => {
      state.cartId = body.code;
      if (site === POWERTOOLS_BASESITE)
        addProductToB2BCart(body.code, b2bProduct.code, '1', auth.access_token);
      else if (!options.pickup)
        addToCartWithProducts(
          body.code,
          alternativeProduct,
          '1',
          auth.access_token
        );
    });
  });
  if (options.pickup) {
    api('products/' + defaultProduct + '/stock', 'GET', undefined, {
      latitude: 53,
      longitude: 0,
      fields: 'FULL',
    }).then(({ body }) => {
      const stock = body.stores.find((entry) =>
        ['inStock', 'lowStock'].includes(entry.stockInfo?.stockLevelStatus)
      );
      expect(stock, 'sample product has a pickup store').to.exist;
      return api('users/current/carts/' + state.cartId + '/entries', 'POST', {
        product: { code: defaultProduct },
        quantity: 1,
        deliveryPointOfService: { name: stock.name },
      });
    });
    if (options.mixed)
      cy.window({ log: false }).then((win) =>
        addToCartWithProducts(
          state.cartId,
          alternativeProduct,
          '1',
          JSON.parse(win.localStorage.getItem('spartacus⚿⚿auth')).token
            .access_token
        )
      );
  }
  if (options.account) {
    cy.window({ log: false }).then((win) => {
      const auth = JSON.parse(
        win.localStorage.getItem('spartacus⚿⚿auth')
      ).token;
      cy.requirePaymentTypeSelected(auth, state.cartId);
      cy.requireCostCenterAddressSelected(auth, state.cartId);
    });
  } else if (!options.pickup || options.mixed) {
    if (!options.newAddress) {
      cy.then(() =>
        api(
          'users/current/carts/' + state.cartId + '/addresses/delivery',
          'POST',
          {
            titleCode: 'mr',
            firstName: user.firstName,
            lastName: user.lastName,
            line1:
              site === b2cSite ? b2cUser.address.line1 : user.address.line1,
            town: site === b2cSite ? b2cUser.address.city : user.address.city,
            postalCode:
              site === b2cSite ? b2cUser.address.postal : user.address.postal,
            country: { isocode: site === b2cSite ? 'GB' : 'US' },
            ...(site === b2cSite ? {} : { region: { isocode: 'US-CA' } }),
          }
        )
      );
    }
  }
  if (options.savedPayment) {
    cy.then(() => {
      if (state.savedPaymentId)
        return api(
          'users/current/carts/' + state.cartId + '/paymentdetails',
          'PUT',
          {},
          { paymentDetailsId: state.savedPaymentId }
        );
      return cy.requirePaymentMethodAdded(state.cartId);
    });
    readCart().then(({ body }) => {
      state.savedPaymentId = body.paymentInfo.id;
    });
  }
  cy.window({ log: false }).then((win) =>
    win.localStorage.setItem(
      'spartacus⚿' + site + '⚿cart',
      JSON.stringify({ active: state.cartId })
    )
  );
  open('/cart');
  cy.then(() => readCart()).then(({ body }) => {
    expect(body.code).to.eq(state.cartId);
    if (options.pickup) expect(body.pickupItemsQuantity).to.be.greaterThan(0);
    if (options.mixed) expect(body.deliveryItemsQuantity).to.be.greaterThan(0);
  });
  cy.contains('button, a', /proceed to checkout/i).click();
  cy.get(
    'cx-payment-type, cx-delivery-address, cx-delivery-mode, cx-payment-method'
  )
    .filter(':visible')
    .should('have.length', 1);
  if (site === POWERTOOLS_BASESITE) {
    cy.get(
      'cx-payment-type input[value="' +
        (options.account ? 'ACCOUNT' : 'CARD') +
        '"]'
    ).check();
    if (!options.account) {
      continueStep();
      cy.get('cx-delivery-address, cx-delivery-mode, cx-payment-method')
        .filter(':visible')
        .should('have.length', 1);
    }
  }
  if (!options.account) finishAddressSteps(Boolean(options.newAddress));
}

export function continueStep() {
  cy.get(
    'cx-payment-type .cx-checkout-btns button.btn-primary, cx-payment-method .cx-checkout-btns button.btn-primary, cx-delivery-address .cx-checkout-btns button.btn-primary, cx-delivery-mode .cx-checkout-btns button.btn-primary'
  )
    .filter(':visible')
    .should('have.length', 1)
    .should('be.enabled')
    .click();
}

export function finishAddressSteps(newAddress = false) {
  cy.location('pathname').then((path) => {
    if (path.includes('/delivery-address')) {
      if (newAddress) {
        cy.get('cx-delivery-address')
          .should(($address) => {
            expect(
              $address.find('cx-address-form, cx-card').length
            ).to.be.greaterThan(0);
          })
          .then(($address) => {
            if (!$address.find('cx-address-form').length)
              cy.contains('button', /add new address/i)
                .filter(':visible')
                .first()
                .click();
          });
        fillShippingAddress({ ...b2cUser, phone: user.phone });
      } else continueStep();
      cy.location('pathname').should('not.include', '/delivery-address');
    }
  });
  cy.location('pathname').then((path) => {
    if (path.includes('/delivery-mode')) {
      cy.get('cx-delivery-mode input[type="radio"]').first().check();
      continueStep();
      cy.location('pathname').should('not.include', '/delivery-mode');
    }
  });
}

export function fillCard(manualBilling = false) {
  const card = {
    ...user,
    payment: {
      ...user.payment,
      expires: { month: '12', year: String(new Date().getFullYear() + 3) },
    },
  };
  cy.get('cx-payment-method')
    .should(($payment) => {
      expect(
        $payment.find('cx-payment-form, .cx-payment-card').length
      ).to.be.greaterThan(0);
    })
    .then(($payment) => {
      if (!$payment.find('cx-payment-form').length)
        cy.contains('button', /add new payment/i)
          .filter(':visible')
          .first()
          .click();
    });
  fillPaymentDetails(
    card,
    manualBilling
      ? { ...b2cUser, phone: user.phone, cellphone: '' }
      : undefined,
    false
  );
}

export function inspectInput(required: boolean, account = false) {
  cy.get(input)
    .should('have.length', 1)
    .and('be.visible')
    .and(required ? 'have.attr' : 'not.have.attr', 'required');
  cy.get(input).should('have.attr', 'placeholder', 'Enter Fiscal ID');
  cy.get('cx-fiscal-id-form label[for="fiscalIdInput"]').should(
    'contain.text',
    'Fiscal ID'
  );
  cy.get(input).should(($input) => {
    expect($input).not.to.have.attr('pattern');
    expect($input).to.have.attr('aria-errormessage', 'fiscalIdError');
  });
  cy.get('cx-fiscal-id-form .cx-fiscal-id-form').should(
    'have.attr',
    'aria-busy',
    'false'
  );
  cy.get('cx-fiscal-id-form cx-icon').should('not.exist');
  cy.get(input)
    .closest(account ? 'cx-payment-type' : 'cx-payment-method')
    .should('exist');
  if (!account) {
    cy.get('cx-payment-method').then(($payment) => {
      const $billing = $payment.find('cx-checkout-billing-address-form');
      if (!$billing.length) return;
      cy.get('cx-fiscal-id-form').then(($fiscal) =>
        expect(
          $billing[0].compareDocumentPosition($fiscal[0]) &
            Node.DOCUMENT_POSITION_FOLLOWING
        ).to.be.greaterThan(0)
      );
    });
  }
}

export function enter(value: string) {
  cy.get(input).clear();
  if (value) cy.get(input).type(value);
  cy.get(input).blur();
}
export function enterWithoutProcessing(value: string) {
  const alias = bindingAlias;
  cy.get(alias + '.all').then((calls: any) => {
    const count = calls.length;
    enter(value);
    cy.get(alias + '.all').should('have.length', count);
  });
}
export function continueUnchanged(value: string) {
  const alias = bindingAlias;
  cy.get(alias + '.all').then((calls: any) => {
    const count = calls.length;
    continueStep();
    cy.location('pathname').should('include', '/review-order');
    cy.get(alias + '.all').should('have.length', count);
  });
  assertCart(value);
}
export function assertRequiredEmpty() {
  const alias = bindingAlias;
  cy.get(alias + '.all').then((calls: any) => {
    const count = calls.length;
    enter('');
    continueStep();
    cy.get('#fiscalIdError').should('be.visible').and('not.have.text', '');
    cy.get(input).should('have.attr', 'aria-invalid', 'true');
    cy.get('cx-global-message [aria-live="polite"]').should(($messages) =>
      expect($messages.text().trim()).not.to.eq('')
    );
    cy.get(alias + '.all').should('have.length', count);
    cy.get(input).should('be.visible');
  });
}
export function assertNoProcessing() {
  cy.get(bindingAlias + '.all').should('have.length', 0);
}
export function submit(value: string, errorCode?: string) {
  const alias = bindingAlias;
  // Start observing the real frontend Cart refresh before submitting.
  let bound = false;
  const refreshAlias = 'fiscalCartRefresh' + ++refreshSequence;
  cy.intercept(
    { method: 'PUT', url: '**/carts/*/fiscalIds*', middleware: true },
    (request) => {
      request.on('response', (response) => {
        bound = response.statusCode >= 200 && response.statusCode < 300;
      });
    }
  );
  cy.then(() => {
    cy.intercept('GET', '**/carts/' + state.cartId + '?*', (request) => {
      if (bound) request.alias = refreshAlias;
      request.continue();
    });
  });
  cy.get(alias + '.all').then((previous: any) => {
    const count = previous.length;
    continueStep();
    cy.get(alias + '.all').should('have.length', count + 1);
    cy.get(alias + '.all').should((calls: any) => {
      const call = calls[count];
      expect(call.response, 'Fiscal ID response completed').to.exist;
      expect(call.request.body.sapFiscalIdEntries[0].sapValue).to.eq(value);
      if (errorCode) {
        expect(call.response.statusCode).to.eq(400);
        expect(
          call.response.body.errors.some(
            (error) => error.errorCode === errorCode
          )
        ).to.eq(true);
      } else expect(call.response.statusCode).to.be.within(200, 299);
      expect(new URL(call.request.url).pathname, 'Fiscal ID cart').to.include(
        '/carts/' + state.cartId + '/fiscalIds'
      );
    });
  });
  if (errorCode) {
    cy.get('cx-global-message .alert-danger').should('be.visible');
    cy.get(input).should('have.value', value);
    cy.location('pathname').should('not.include', '/review-order');
  } else {
    cy.wait(`@${refreshAlias}`).then(({ response }) => {
      expect(response.statusCode).to.eq(200);
      expect(response.body.code).to.eq(state.cartId);
      expect(
        response.body.sapCustomerFiscalId?.sapFiscalIdEntries?.[0]?.sapValue ||
          ''
      ).to.eq(value);
    });
    cy.location('pathname')
      .should('not.include', '/payment-type')
      .and('not.include', '/payment-details');
    assertCart(value);
  }
}

export function assertDisplay(
  value?: string,
  scope = 'cx-review-submit, cx-checkout-review-payment, cx-checkout-review-shipping, cx-order-overview, cx-order-detail-billing, cx-order-confirmation-shipping'
) {
  const check = ($scope: JQuery<HTMLElement>) => {
    const cards = $scope
      .find('cx-card')
      .filter((_i, card) =>
        /Fiscal ID/.test(
          card.querySelector('.cx-card-title')?.textContent || ''
        )
      );
    const components = Array.from(cards, (card) =>
      card.closest(scope)?.tagName.toLowerCase()
    ).join(', ');
    if (!value) {
      expect(
        cards,
        'Fiscal ID summary components: ' + components
      ).to.have.length(0);
      return;
    }
    expect(cards, 'Fiscal ID summary components: ' + components).to.have.length(
      1
    );
    const text = cards[0].querySelector('.cx-card-label')?.textContent || '';
    if (value.length > 4)
      expect(text.trim()).to.match(new RegExp('^[*]+' + value.slice(-4) + '$'));
    else expect(text.trim()).to.match(/^[*]+$/);
    expect(text).not.to.include(value);
  };
  if (collectFailures()) {
    cy.get(scope)
      .should(($scope) => {
        expect(
          $scope.find('cx-card').length,
          'Summary data rendered'
        ).to.be.greaterThan(0);
        if (value)
          expect(
            $scope
              .find('cx-card')
              .filter((_i, card) =>
                /Fiscal ID/.test(
                  card.querySelector('.cx-card-title')?.textContent || ''
                )
              ).length,
            'Fiscal ID data rendered'
          ).to.be.greaterThan(0);
      })
      .then(($scope) => {
        try {
          check($scope);
        } catch (error) {
          state.failures.push({
            scenario: state.scenario,
            site: state.site,
            cartId: state.cartId,
            message: error.message,
          });
          cy.log('Recorded display failure: ' + error.message);
        }
      });
  } else {
    cy.get(scope).should(check);
  }
}
export function edit(account = false) {
  cy.contains('cx-card', 'Fiscal ID')
    .closest('.cx-review-summary-card')
    .find('.cx-review-summary-edit-step a')
    .click();
  cy.location('pathname').should(
    'include',
    account ? '/payment-type' : '/payment-details'
  );
}
export function rememberOrder(key: string, value?: string) {
  const alias = placeOrderAlias;
  cy.get('cx-place-order input[type="checkbox"]').check();
  cy.get('cx-place-order button.btn-primary').click();
  cy.wait(alias).then(({ request, response }) => {
    expect(response.statusCode).to.be.within(200, 299);
    expect(
      new URL(request.url).searchParams.get('cartId'),
      'Place Order cart'
    ).to.eq(state.cartId);
    const order = response.body as Order;
    expect(order.code).to.be.a('string');
    assertOrderValue(order, value);
    state.orders[key] = { code: order.code, site: state.site, value };
  });
  cy.location('pathname').should('include', '/order-confirmation');
  assertDisplay(value, 'cx-order-overview, cx-order-detail-billing');
  viewOrder(key);
}
export function viewOrder(key: string) {
  cy.then(() => {
    const alias = 'fiscalOrderDetails' + ++orderDetailSequence;
    const order = state.orders[key];
    expect(order, 'recorded order ' + key).to.exist;
    expect(order.site, 'view orders only as their owning user').to.eq(
      state.site
    );
    cy.intercept({
      method: 'GET',
      url: '**/orders/' + order.code + '?*',
      query: { fields: 'FULL*' },
    }).as(alias);
    open('/my-account/order/' + order.code);
    cy.wait(`@${alias}`).then(({ response }) => {
      expect(response.statusCode).to.eq(200);
      expect(response.body.code).to.eq(order.code);
      assertOrderValue(response.body, order.value);
    });
    assertDisplay(order.value, 'cx-order-overview, cx-order-detail-billing');
  });
}
export function interceptRequests() {
  const sequence = ++interceptionSequence;
  bindingAlias = `@fiscalBind${sequence}`;
  placeOrderAlias = `@fiscalPlaceOrder${sequence}`;
  cy.intercept('PUT', '**/carts/*/fiscalIds*').as('fiscalBind' + sequence);
  cy.intercept('POST', '**/orders?*').as('fiscalPlaceOrder' + sequence);
}
