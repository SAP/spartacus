# JDK17 E2E Test Support Removal

**Jira:** CXSPA-14719

The Cypress E2E test suite previously supported two SAP Commerce Cloud backend
runtimes — JDK17 and JDK21 — via a `JDK_VERSION` environment variable that
gated two distinct OAuth flows. JDK17 support has now been removed: the
`authorizationCodeGrant` with PKCE (the JDK21 flow) is the sole runtime path.

`storefrontapp-e2e-cypress` is not a versioned npm package, but customers who
have copy-extended its helpers into their own test suites will need to update
those copies.

---

## What was removed

### `JDK_VERSION` environment variable

The `JDK_VERSION` Cypress environment variable is no longer set in any config
file. Any check on `Cypress.env('JDK_VERSION')` will now return `undefined`.

**Action:** Remove all `Cypress.env('JDK_VERSION')` checks. Keep only the
JDK21 branch of any conditional that was guarded by this variable.

---

### `cy.whenJDK17` and `cy.whenJDK21` Cypress commands

These commands were defined in `cypress/support/ccv2-version.commands.ts`,
which has been deleted. The file is no longer imported from anywhere.

**Action:** Replace every `cy.whenJDK17`/`cy.whenJDK21` call site:

```ts
// Before
cy.whenJDK17(() => { /* JDK17 path */ });
cy.whenJDK21(() => { /* JDK21 path */ });

// After — delete the whenJDK17 block entirely; unwrap the whenJDK21 body
/* JDK21 path */
```

```ts
// Before — two-argument form
cy.whenJDK17(jdk17Fn, jdk21Fn);

// After
jdk21Fn();
```

---

### `whenJDK17`, `whenJDK21`, `isJDK17` utility functions

The module `cypress/support/utils/jdk-versions.ts` has been deleted.

**Action:** Remove any imports of these functions and apply the same
unwrap/delete pattern as for the Cypress commands above.

```ts
// Before
import { whenJDK17, whenJDK21 } from '../../support/utils/jdk-versions';
whenJDK17(() => { /* JDK17 path */ });
whenJDK21(() => { /* JDK21 path */ });

// After — no import; unwrap the JDK21 body
/* JDK21 path */
```

---

### `resourceOwnerPasswordCredentialsGrant` removed from `support/utils/login.ts`

The `resourceOwnerPasswordCredentialsGrant` function has been removed.
`login()` now always delegates to `authorizationCodeGrant`.

**Action:** Replace any direct calls to `resourceOwnerPasswordCredentialsGrant`
with `login()` or `authorizationCodeGrant()`.

---

## Renamed helpers

All `*ForJDK21` function variants have been renamed to their base names.
Update imports and call sites accordingly.

| Old name | New name | File |
|---|---|---|
| `agentLoginForJDK21` | `agentLogin` | `helpers/auth-forms.ts` |
| `doPlaceOrderForB2CCustomerForJDK21` | `doPlaceOrderForB2CCustomer` | `helpers/asm.ts` |
| `getCustomerIdForJDK21` | `getCustomerId` | `helpers/asm.ts` |
| `getInactiveCartIdAndAddProductsForJDK21` | `getInactiveCartIdAndAddProducts` | `helpers/asm.ts` |
| `getCurrentCartIdAndAddProductsForJdk21` | `getCurrentCartIdAndAddProducts` | `helpers/asm.ts` |
| `removeCustomerCouponFoJDK21` | `removeCustomerCoupon` | `helpers/asm.ts` |

**Quick rename recipe** — run from the root of your E2E project:

```bash
find cypress -name '*.ts' -exec sed -i '' \
  -e 's/agentLoginForJDK21/agentLogin/g' \
  -e 's/doPlaceOrderForB2CCustomerForJDK21/doPlaceOrderForB2CCustomer/g' \
  -e 's/getCustomerIdForJDK21/getCustomerId/g' \
  -e 's/getInactiveCartIdAndAddProductsForJDK21/getInactiveCartIdAndAddProducts/g' \
  -e 's/getCurrentCartIdAndAddProductsForJdk21/getCurrentCartIdAndAddProducts/g' \
  -e 's/removeCustomerCouponFoJDK21/removeCustomerCoupon/g' \
  {} +
```

---

## Removed Cypress commands

The following Cypress commands were removed from `support/cart.commands.ts`.

| Removed command | Replacement pattern |
|---|---|
| `cy.addToCartForJDK21(productCode, qty, email, pwd)` | `login(email, pwd).then(res => cy.addToCart(productCode, qty, res.body.access_token))` |
| `cy.addProductToB2BCartForJDK21(productCode, qty, email, pwd)` | `login(email, pwd).then(res => cy.addProductToB2BCart(productCode, qty, res.body.access_token))` |

Import `login` from `cypress/support/utils/login`.

---

## Deleted helpers (JDK17-only, no replacement)

The following helper functions used the JDK17
`resourceOwnerPasswordCredentials` token flow internally and have been deleted
with no direct equivalent.

| Deleted | File | JDK21 replacement pattern |
|---|---|---|
| `addProductToB2CCart(email, pwd, productCode)` | `helpers/asm.ts` | Use `login(email, pwd).then(res => cy.addToCart(productCode, qty, res.body.access_token))` |
| `addProductToB2BCart(email, pwd, productCode)` | `helpers/asm.ts` | Use `login(email, pwd).then(res => cy.addProductToB2BCart(productCode, qty, res.body.access_token))` |

---

## Token type change for support commands

The following Cypress commands previously had a `*ForJDK21` variant that
accepted `token: string`. The base variant accepted `token: {}` (an object
with an `.access_token` property). The base variants have been updated to
accept `token: string` directly (matching the former `*ForJDK21` signature),
and the `*ForJDK21` variants have been removed.

| Command | Old call site | New call site |
|---|---|---|
| `cy.requireDeliveryAddressAdded` | `cy.requireDeliveryAddressAdded(addr, tokenObj, cartId)` | `cy.requireDeliveryAddressAdded(addr, tokenObj.access_token, cartId)` |
| `cy.requireDeliveryMethodSelected` | `cy.requireDeliveryMethodSelected(tokenObj, cartId)` | `cy.requireDeliveryMethodSelected(tokenObj.access_token, cartId)` |
| `cy.requirePlacedOrder` | `cy.requirePlacedOrder(tokenObj, cartId)` | `cy.requirePlacedOrder(tokenObj.access_token, cartId)` |

If your code reads the token from `localStorage`, the typical pattern is:

```ts
// Before
const auth = JSON.parse(localStorage.getItem('spartacus⚿⚿auth'));
cy.requireDeliveryAddressAdded(address, auth.token, cartId);

// After
const auth = JSON.parse(localStorage.getItem('spartacus⚿⚿auth'));
cy.requireDeliveryAddressAdded(address, auth.token.access_token, cartId);
```
