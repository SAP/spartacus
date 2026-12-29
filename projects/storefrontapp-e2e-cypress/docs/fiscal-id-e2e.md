# Fiscal ID UI E2E

The opt-in suite implements TC-UI-001 through TC-UI-005 in one ordered journey.
Every execution uses a new cart. Order numbers captured during the journey
are reused for owner-scoped isolation checks. The whole journey restarts on retry.

## Run

Start the storefront and its matching Commerce backend. Use the same API URL in
both the storefront and Cypress. The backend must include apparel pickup sample
data, powertools B2B sample data, Fiscal ID OCC support, and working checkout
payment/order processing. No Fiscal ID endpoint responses are mocked.

The journey switches between B2C and B2B applications, which use different
channel providers at build time. Start both applications in separate terminals:

```sh
SPA_ENV=local CX_DIGITAL_PAYMENTS=false npm run start -- --port=4200
SPA_ENV=local CX_DIGITAL_PAYMENTS=false npm run start:b2b -- --port=5200
```

Set these environment variables before running Cypress:

- `FISCAL_ID_HAC_URL`: deployed HAC context, e.g. `https://localhost:9002`
  for a local backend serving HAC at the root, or the `/hac` context if deployed there.
- `FISCAL_ID_HAC_USERNAME`: HAC user with scripting access; defaults to `admin`.
- `FISCAL_ID_HAC_PASSWORD`: supply through the shell/CI secret store, not a committed file.
- `FISCAL_ID_HAC_INSECURE=true`: only for a local test backend with a self-signed certificate.

```sh
cd projects/storefrontapp-e2e-cypress
CYPRESS_FISCAL_ID_E2E=true CYPRESS_API_URL=https://localhost:9002 \
  CYPRESS_FISCAL_ID_B2C_URL=http://localhost:4200 \
  CYPRESS_FISCAL_ID_B2B_URL=http://localhost:5200 \
  CYPRESS_FISCAL_ID_B2C_CLIENT_ID=mobile_android_public \
  CYPRESS_FISCAL_ID_B2B_CLIENT_ID=mobile_android_public_b2b \
  npm run cy:run -- \
  --browser chrome --config baseUrl=http://localhost:5200,retries=0 \
  --spec 'cypress/e2e/vendor/fiscal-id/fiscal-id.e2e.cy.ts'
```

Install the Cypress project's dependencies and browser binary using the usual
repository setup before running this command. HAC credentials use the
`FISCAL_ID_HAC_*` process environment variables above; they are not required
in Cypress's browser-side environment.

The sample data registers separate OAuth clients for ports 4200 and 5200.
For different hosts/ports, provide the matching client IDs and URLs above.
The shared B2B helper uses `linda.wolf@rustic-hw.com` to create a checkout user.
If that sample administrator is disabled or has different credentials, supply
`CYPRESS_FISCAL_ID_B2B_ADMIN_EMAIL` and `CYPRESS_FISCAL_ID_B2B_ADMIN_PASSWORD`
through local/CI secret configuration. The administrator must have access to
the sample Rustic organization. Existing customer accounts are not reset.

Without `FISCAL_ID_E2E=true`, the suite is explicitly skipped so ordinary Cypress
runs do not change backend configuration or require HAC credentials.

To exercise the complete journey despite display defects, additionally set
`CYPRESS_FISCAL_ID_COLLECT_FAILURES=true`. This diagnostic mode records display
and Fiscal ID order-data
assertion failures, continues later scenarios, and fails the test at the end
if any were recorded. Submission, navigation, Cart refresh, HTTP status and
order identity assertions still stop immediately on failure. The default run
keeps immediate assertion failures.
A report containing completed scenarios, assertion failures and recorded test
orders is written to `cypress/downloads/fiscal-id-report.json`, including on
failure. Override its path with `CYPRESS_FISCAL_ID_REPORT_FILE` if needed.

### Visible Cypress Runner

With the same environment variables, run the spec with a visible browser and
Cypress Runner. The window remains open after completion:

```sh
npm run cy:run -- --headed --runner-ui --no-exit --browser chrome \
  --config baseUrl=http://localhost:5200,retries=0 \
  --spec 'cypress/e2e/vendor/fiscal-id/fiscal-id.e2e.cy.ts'
```

For interactive debugging, the project's `cy:open` script opens Cypress.
Choose the Fiscal ID spec to run it:

```sh
npm run cy:open -- --e2e --browser chrome \
  --config baseUrl=http://localhost:5200,retries=0,specPattern=cypress/e2e/vendor/fiscal-id/fiscal-id.e2e.cy.ts
```

To inspect the duplicated Fiscal ID in mixed delivery/BOPIS Review, set
`CYPRESS_FISCAL_ID_PAUSE_AT_MIXED_REVIEW=true` together with failure collection
in a visible run. The suite scrolls to the payment summary and pauses after
binding the nonempty value in TC-UI-003 A. Click Resume in Cypress to continue;
the normal cleanup restores backend settings when the test finishes.

## Backend setup

Node tasks authenticate to HAC and execute the checked-in Groovy setup. They
snapshot BaseStore mode and regex-rule relations for `powertools-spa` and
`apparel-uk-spa`, the enhanced Fiscal ID toggle, and the original validator list.
Configuration changes are real backend changes, not frontend BaseSite-response
overrides. Run only against a dedicated test backend. Concurrent Fiscal ID suites
against the same tenant are rejected.

The suite temporarily installs a backend FiscalIdValidator SPI rule that rejects
only `PT123456780` with `fiscal.id.custom.validation.failed`. This exercises
frontend feedback through the real binding API without requiring an external
authority service. Existing validators are preserved. This does not test the
business correctness of an external custom validator.

The `afterEach` hook restores saved settings and removes test-created regex
rules. If Cypress is killed before cleanup, run `fiscalId:restore` before starting
another suite. Alternatively, execute `cypress/plugins/fiscal-id/configure.groovy`
in HAC with its `// CYPRESS_ARGUMENTS` line replaced by:

```groovy
def args = [action: 'restore']
```

The recovery snapshot lives in the tenant application context under
`cypressFiscalIdE2EState`. A backend restart loses that snapshot; restore the
original configuration before restarting an interrupted test run.

## Coverage and fixtures

- REQUIRED_UNCHECKED Account: required blocking, A -> B update, review editing,
  confirmation and order details.
- REQUIRED_STRICT BOPIS: new card/manual billing, required/format/custom failures,
  correction, and a separate missing-rule cart that never places an order.
- OPTIONAL_UNCHECKED mixed shipping/BOPIS: empty submission, no-rule binding,
  reload/unchanged-value behavior, and clearing a pre-bound value.
- OPTIONAL_STRICT B2B Saved Payment: invalid/valid submission, API-prepared
  existing value followed by clearing, and isolation using orders from this run.
- DISABLED: hidden capture/review, no binding request, backend clearing before
  order placement, and historical order display.

User, address, card, product and pickup fixtures reuse existing checkout helpers
and sample data. Card expiry is calculated at runtime. The card helper supports
Billing Address and Continue being siblings of the payment form.

The DISABLED review assertion intentionally checks hiding the bound value before
Place Order. A frontend displaying Cart fiscal data without checking disabled
configuration will fail it; do not remove the assertion or fake cleared Cart data.

Masked values retain the last four characters and hide the rest. Recorded orders
use distinct visible suffixes: 4912, 6789, 4567 and 7899.

## Current local verification

The visible Chrome diagnostic run after the placement fix completed TC-UI-001
through TC-UI-005 and all branches: nine checkpoints and seven test orders.
Mixed delivery/BOPIS Review now displays Fiscal ID only under Billing Address;
25 related unit tests pass.

The remaining five assertion failures correspond to two known behaviors whose
backend fixes are pending synchronization to the local environment:

- DISABLED Review continues to display the previously bound Fiscal ID.
- DISABLED order placement retains the old Fiscal ID. Place Order and Get Order
  return it, and Confirmation and Details consequently display it.

All other assertions in this journey completed successfully, including
Required/Strict validation, optional clearing, unchanged-value submission,
Saved Payment, owner-scoped order isolation and historical order retention.
The assertions for the known issues remain in place, so the overall Cypress
result is still failed until the local backend is updated. Backend configuration
was restored by the cleanup hook.
