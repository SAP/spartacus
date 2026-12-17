/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

// Let's NOT add here any wildcard property like
//  `[key: string]: boolean | undefined;`
// We want this interface to be STRICT and cause a compilation error when a removed property is used.
// Thanks to that, customers using a property that was recently removed, will know they have to adapt their code.
export interface FeatureTogglesInterface {
  /**
   * When enabled, `GoogleMapRendererService` renders store locations using
   * Google's `AdvancedMarkerElement` instead of the deprecated `Marker` class.
   * This loads the optional `marker` library and requires a `mapId` to be set
   * in the store finder configuration.
   *
   * Affects: `GoogleMapRendererService`
   */
  useAdvancedGoogleMarkers?: boolean;

  /**
   * When enabled, the Google Maps JavaScript API script in
   * `GoogleMapRendererService` is loaded with the `loading=async` URL
   * parameter, opting into Google's async bootstrap loader. This resolves the
   * "Google Maps JavaScript API has been loaded directly without loading=async"
   * performance warning.
   *
   * Affects: `GoogleMapRendererService`
   */
  useGoogleMapsAsyncLoading?: boolean;
  /**
   * Adds a keyboard accessible zoom button to the `ProductImageZoomViewComponent`.
   */
  a11yKeyboardAccessibleZoom?: boolean;

  /**
   * When using CartItemListComponent as an outlet ([cxOutlet]="CartOutlets.CART_ITEM_LIST"):
   * prevents the form from being recreated when neither the items nor other dependent properties (e.g., readonly) have changed.
   */
  a11yPreventCartItemsFormRedundantRecreation?: boolean;

  /**
   * Adds label to 'StoreFinderSearchComponent' store search input field.
   */
  a11yStoreFinderLabel?: boolean;

  /**
   * Moves focus to the 'Back' button when store details are shown in the
   * store finder list, so keyboard users are not left without a focused element.
   */
  a11yStoreFinderFocusOnBackButton?: boolean;

  /**
   * Enables the dedicated B2B register section on the login page,
   * replacing the CMS-driven paragraph and link.
   */
  a11yB2BRegisterComponent?: boolean;

  /**
   * Replaces buttons resembling links with tetriary buttons in the following components:
   * `AddToWishListComponent`, `ProductIntroComponent`, `ProductImageZoomTriggerComponent`
   */
  a11yLinkBtnsToTertiaryBtns?: boolean;

  /**
   * Adds horizontal padding to the 'carousel-panel' to fix the issue where the focus only covers three sides of the 'Previous slide' and 'Next slide' buttons within the carousel section.
   * Affects: CarouselComponent
   */
  a11yAddPaddingToCarouselPanel?: boolean;

  /**
   * Introduces the read more directive in product list item summary
   * Affects: ProductListItemComponent
   */
  productListItemSummaryReadMore?: boolean;

  /**
   * Fixes accessibility issue in FutureStockAccordionComponent where aria-controls
   * references a non-existent element when accordion is collapsed.
   * When enabled, content element is always in DOM but hidden when collapsed,
   * ensuring aria-controls always references a valid ID.
   * Affects: FutureStockAccordionComponent
   */
  a11yFutureStockAccordionAriaControls?: boolean;

  /**
   * Use unicode characters for ng-select dropdown carets so that OS themes can override the defaults
   * by targetting text. This is not possible when using borders to draw shapes.
   */
  a11yNgSelectUnicodeCarets?: boolean;

  /**
   * When enabled, prevents Windows high contrast mode from overriding the Spartacus theme.
   * This ensures the application maintains its intended styling when the OS accessibility
   * mode is enabled, while still allowing users to manually select Spartacus high-contrast themes.
   */
  a11yPreventWindowsHighContrastOverride?: boolean;

  /**
   * Updates recent-searches UX in `SearchBoxComponent` and CDS recent searches.
   *
   * Before (disabled):
   * - `SearchBoxComponent` can show the results panel on desktop with an empty query.
   * - Recent searches are a simple link list without removal controls.
   * - Recent searches still render when there are no suggestions or products.
   *
   * After (enabled):
   * - On desktop, the results panel renders only for a non-empty query; clearing the query clears results and closes the panel.
   * - `RecentSearchesComponent` adds per-item (X) buttons and a "Clear" action via CDS `removePhrase()` / `clearPhrases()`.
   * - Recent searches are hidden in no-results states.
   */
  searchBoxRecentSearchesRemoval?: boolean;

  /**
   * Controls the empty-query results panel in `SearchBoxComponent`.
   *
   * Before (disabled):
   * - With `searchBoxRecentSearchesRemoval` enabled, an empty query closes the
   *   results panel on desktop. Clearing the query closes the panel.
   * - Without that toggle, desktop can show the results panel with an empty query.
   *
   * After (enabled):
   * - On desktop, an empty query opens the results panel only when trending or
   *   recent searches are available; otherwise the panel stays closed.
   * - Clearing the query does not keep leftover OCC suggestions, products, or a
   *   no-match message in the panel.
   * - On mobile, the search box stays open for an empty query so the input is
   *   not collapsed. The search panel Close button is hidden; Clear remains.
   */
  searchBoxEmptyQueryResultsPanel?: boolean;

  /**
   * Corrects `BottomHeaderSlot` layout when CDS registers `MerchandisingCarouselComponent`
   * beside `BreadcrumbComponent` (e.g. on search results pages in sample data).
   *
   * Before (disabled):
   * - `BottomHeaderSlot` lays out all children in a single flex row with no wrapping.
   * - `cx-breadcrumb` and `cx-merchandising-carousel` each grow to ~50% of the slot width.
   * - Breadcrumb title and trail are centered only within that half, so the block looks
   *   left-aligned on the page (unlike develop without CDS, where the carousel is absent
   *   and the breadcrumb is the sole child at full width).
   * - `cx-merchandising-carousel` stays in the flex row even when it has no data and
   *   renders no inner `cx-carousel`, leaving empty space beside the breadcrumb.
   *
   * After (enabled):
   * - `cx-breadcrumb` always spans 100% of the slot width on its own row.
   * - `cx-merchandising-carousel` is shown on a separate row only when it renders an
   *   inner `cx-carousel`; otherwise the host is hidden and does not affect layout.
   */
  cdsBottomHeaderSlotAdjustPosition?: boolean;

  /**
   * When enabled, sets the default oAuth configuration to use authorization code flow with PKCE.
   * This results in a more secure authorization scheme as the default configuration.
   *
   * NOTE: This flag should only be enabled when used with a CCv2 Authorization Server running the
   * September 2025 update or higher. The CCv2 Authorization Server only supports Authorization Code
   * flow for public clients from that version and onwards.
   */
  authorizationCodeFlowByDefault?: boolean;

  /**
   * When enabled, refreshes the CSRF token before submitting the login form in the
   * Authorization Code Flow. This ensures the token is valid even if the user has
   * waited on the login page past the Authorization Server session timeout, preventing
   * an HTTP 403 response from the backend that would otherwise strand the user on a
   * backend error page.
   *
   * NOTE: Only applies when `authorizationCodeFlowByDefault` is also enabled.
   */
  authorizationCodeFlowByDefaultCsrfTokenRefresh?: boolean;

  /**
   * When enabled, the SSR transfer-state write is deferred to a single
   * BEFORE_APP_SERIALIZED callback instead of running on every dispatched
   * NgRx action. Angular's SSR pipeline calls BEFORE_APP_SERIALIZED after
   * `applicationRef.whenStable()` and before `renderToString()`, so the
   * callback captures the final settled state exactly once.
   *
   * This eliminates O(N) redundant `transferState.set()` calls and
   * significantly reduces SSR render times on pages with many store dispatches.
   *
   * Defaults to false, preserving the automatic writes in `StateModule`.
   * Before enabling, register `provideServer()` or
   * `getBeforeAppSerializedTransferStateProvider()` from `@spartacus/setup/ssr`
   * in the server configuration. Without that provider, enabling this toggle
   * disables the original writes without registering a replacement, leaving
   * the browser without the `CX_KEY` state slice.
   *
   * Affects: `stateMetaReducers`, `serializeNgrxStateToTransferState` in
   * `core-libs/core/src/state/reducers/serialize-ngrx-state-to-transfer-state.ts`,
   * and `getBeforeAppSerializedTransferStateProvider` in
   * `core-libs/setup/ssr/providers/before-app-serialized-transfer-state.provider.ts`.
   */
  ssrTransferStateBeforeAppSerialized?: boolean;

  /**
   * When enabled, the media prefix from the backend config will be used
   * when constructing media URLs in the MediaService.
   * Affects: `MediaService`
   */
  enableMediaPrefix?: boolean;

  /**
   * Fixes focus ring on store name links overflowing into the address text below.
   * Affects: StoreFinderListItemComponent
   */
  a11yStoreFinderListItemFocus?: boolean;

  /**
   * Fixes double focus indicator on the search input field in `SearchBoxComponent`
   * when navigating with the keyboard.
   * A global `input:focus` rule in forms.scss applies `visible-focus()` to the input element,
   * while `.cx-label-inner-container:focus-within` also applies it to the container,
   * resulting in two visible focus rings simultaneously.
   * When enabled, the input's own focus outline is suppressed so only the container ring is shown.
   * Affects: SearchBoxComponent
   */
  a11yFixSearchBoxDoubleFocus?: boolean;

  /**
   * Fixes keyboard focus not being visible when tabbing between some buttons
   * on Customer Ticketing dialog.
   */
  a11yCustomerTicketingVisualFocusFix?: boolean;

  /**
   * Fixes keyboard focus and screen reader date announcement for the
   * chat messaging list items. Moves tabindex and aria-label to the
   * role="listitem" element so all messages are keyboard-reachable
   * and dates are announced by VoiceOver and JAWS.
   * Affects: MessagingComponent
   */
  a11yMessagingListKeyboardFocus?: boolean;

  /**
   * Applies a `10rem` inline-start padding to the order overview cards
   * (`.cx-order-details-cards`) on large screens. When disabled, the cards are
   * not pushed inward, avoiding the horizontal shift on wide viewports.
   */
  orderOverviewCardsInlinePadding?: boolean;

  /**
   * Adds Filter By label to product facets when in desktop mode.
   */
  a11yFacetFilterByLabel?: boolean;

  /**
   * When enabled, this fixes the issue of duplicated Order History headers on the Order History page.
   */
  removeDuplicatedOrderHistoryHeader?: boolean;

  /**
   * When enabled, the organization's table component will stop re-rendering its rows each data update.
   * This improves the screen reader experience of the notification message component.
   * Affects: `NotificationMessageComponent`, `CellComponent`, `UnitDetailsComponent`, `TableComponent`
   */
  a11yCardNotificationMessage?: boolean;

  /**
   * When enabled, increases the color contrast of the close button in the
   * global message component to meet WCAG contrast requirements.
   * Affects: `GlobalMessageComponent`
   */
  a11yIncreaseContastGlobalMessageCloseButton?: boolean;

  /**
   * When enabled, allows searching cost centers by name in the organization.
   */
  enableB2BCostCenterSearch?: boolean;

  /**
   * When enabled, allows searching B2B units by name in the organization administration.
   * This search is performed on the client side since the full unit tree is already loaded.
   */
  enableB2BUnitSearch?: boolean;

  /**
   * When enabled, allows searching B2B customers by name in the organization.
   */
  enableB2BCustomerSearch?: boolean;

  /**
   * When enabled (default: true), carousel navigation buttons call preventDefault on mousedown
   * to fix unwanted blur in Safari when the carousel is inside modals or search boxes (broken by default in Safari).
   *
   * Set to `false` if you rely on custom focus listeners (e.g. addEventListener('focus', ...)) on elements
   * that contain or interact with the carousel, since preventing mousedown default can affect focus behavior.
   * Affects: `CarouselComponent` previous/next buttons (e.g. in SearchBoxComponent)
   */
  a11yCarouselPreventNavigationFocus?: boolean;

  /**
   * In `CarouselComponent`, indicator buttons (the slide dots) call `preventDefault()`
   * on `mousedown`.
   *
   * Before: tapping an indicator (for example in Safari or iOS inside `SearchBoxComponent`)
   * moved focus away from the search input and closed the search results.
   * After: mousedown does not change focus, so the search overlay stays open and
   * the indicator navigates on the first tap.
   *
   * This is separate from `a11yCarouselPreventNavigationFocus`, which only covers
   * previous/next buttons.
   *
   * Affects: `CarouselComponent` (including when used by `SearchBoxComponent`)
   */
  a11yCarouselPreventIndicatorFocus?: boolean;

  /**
   * Sets the ng-select (readonly) input value from the selected option text,
   * so that JAWS screen reader announces the selected value instead of "blank" when ngSelect's input element is in focus.
   * Affects: `NgSelectA11yDirective`
   */
  a11yNgSelectReadonlyInputValue?: boolean;

  /**
   * Fixes doubled screen reader output by providing a static title and aria-label to the password visibility toggle.
   * Affects: `PasswordVisibilityToggleComponent`
   */
  a11yPasswordVisibilityToggle?: boolean;

  /**
   * When enabled, only active currencies will be displayed in the currency selector.
   * Currencies are filtered based on the `active` property returned from the backend.
   * Affects: `CurrencyService`
   */
  showOnlyActiveCurrencies?: boolean;

  /**
   * Improves accessibility of the "Added to Cart" dialog by using a semantic h2 heading
   * instead of a div for the dialog title. This provides better screen reader navigation
   * and follows WAI-ARIA dialog pattern best practices.
   * Affects: AddedToCartDialogComponent
   */
  a11yAddedToCartDialogHeading?: boolean;

  /**
   * Ensures the facet component displays elements with proper listbox semantics.
   * The screen reader should recognize links as listbox options and display visible-focus outlines correctly.
   * Affects: FacetComponent
   */
  a11yListSemanticsForFacets?: boolean;

  /**
   * In `ActiveFacetsComponent`, announces filter changes to screen readers.
   * Before: no announcement when a filter is added or removed from the applied filters section.
   * After: an assertive `aria-live` message is read out — "Filter added: <name>" or "Filter removed: <name>".
   */
  a11yFilteredFacetAnnouncement?: boolean;

  /**
   * Hides empty outlet wrapper elements in the cart item list table when they have no content.
   * Otherwise screen readers would interpret them as extra table columns.
   * Affects: CartItemListComponent
   */
  a11yCartItemListHideEmptyOutlets?: boolean;

  /**
   * When enabled, adds arrow key navigation between reviews and uses proper list
   * semantics so screen readers announce list position
   * Affects: ProductReviewsComponent
   */
  a11yReviewsKeyboardControls?: boolean;

  /**
   * When enabled, scrolls the 'Show More/Less Reviews' button into view after
   * clicking it, ensuring the focused element remains visible in the viewport.
   * Affects: ProductReviewsComponent
   */
  a11yShowMoreReviewsFocusVisible?: boolean;

  /**
   * Use on existing form buttons that are programatically disabled/enabled.
   * To use, duplicate button and use false in original and true in duplicate. The duplicated button
   * should be initialized as enabled, clickable and use cx-form-errors in outcomes where original button
   * is in disabled state.
   */
  a11yCartQuickOrderFormEnableSubmitAndAddValidation?: boolean;

  /**
   * When enabled, adds vocalization of dropdown item count when dropdown gains focus.
   * Affects: cxNgSelectA11y
   */
  a11yVocalizeDropdownItemCount?: boolean;

  /**
   * When enabled, the `ItemCounterComponent` quantity input exposes an
   * `aria-valuetext` equal to its literal value. This prevents screen readers
   * (notably VoiceOver) from announcing the value as a percentage of the
   * `min`/`max` range (e.g. "0.3%") instead of the actual quantity.
   *
   * Affects: `ItemCounterComponent`
   */
  a11yItemCounterValueText?: boolean;

  /**
   * When enabled, keystrokes inside an ng-select (combobox dropdown) are treated
   * as navigation rather than form filling. This preserves the focus outline
   * (removes the `mouse-focus` class) when the user opens a dropdown with the
   * mouse and then navigates with the keyboard.
   * Affects: `NgSelectA11yDirective`
   */
  a11yRestoreFocusOnNgSelect?: boolean;

  /**
   * When enabled change disabled to aria-disabled on consent management buttons to keep focus when loading state toggle
   * Affects: ConsentManagementFormComponent
   */
  a11yKeepFocusOnConsentManagementButtons?: boolean;

  /**
   * When enabled, forms using CustomFormValidators.securePasswordValidators will include:
   * CustomFormValidators.mustEndWithLegalCharacter
   */
  useEnhancedSecurePasswordValidators?: boolean;

  /**
   * When enabled, uses `POST /carts/{cartId}/applyVoucher` with the voucherId
   * in the request body instead of `POST /carts/{cartId}/vouchers?voucherId={voucherId}`.
   * Requires the corresponding OCC endpoint to be available on the backend (from 2211.28 version).
   */
  enableApplyVoucherEndpoint?: boolean;

  /**
   * When enabled, uses `POST /carts/{cartId}/removeVoucher` with the voucherId
   * in the request body instead of `DELETE /carts/{cartId}/vouchers/{voucherId}`.
   * Requires the corresponding OCC endpoint to be available on the backend (from 2211.28 version).
   */
  enableRemoveVoucherEndpoint?: boolean;

  /**
   * When enabled, shows sort fields only at the top of the table.
   * When disabled, shows sort fields at both top and bottom.
   */
  showSortFieldsOnlyAtTop?: boolean;

  /**
   * When enabled, displays required field asterisks for form fields.
   */
  showRequiredAsterisks?: boolean;

  /**
   * Preserves keyboard focus on consent checkboxes after toggling.
   * Treats Space/Enter on checkbox/radio as navigation in VisibleFocusDirective
   * and restores focus after the consent form is temporarily disabled.
   * Affects: VisibleFocusDirective, ConsentManagementFormComponent, ConsentManagementComponent
   */
  a11yConsentManagementFocusPreservation?: boolean;

  /**
   * Preserves keyboard focus on the selected delivery mode radio button
   * during checkout when navigating with the keyboard.
   * Affects: CheckoutDeliveryModeComponent, VisibleFocusDirective
   */
  a11yDeliveryModeFocusPreservation?: boolean;

  /**
   * When enabled, wraps form controls in a `<fieldset>` with `aria-labelledby`
   * referencing the visible page heading, so screen readers announce the section
   * heading when any field in the group receives focus.
   * Affects: UpdateProfileComponent, MyAccountV2ProfileComponent,
   *          UpdatePasswordComponent, MyAccountV2PasswordComponent,
   *          UpdateEmailComponent, MyAccountV2EmailComponent,
   *          ConsentManagementComponent
   */
  a11yFormFieldSectionLegend?: boolean;

  /**
   * Improve auto focus during checkout process.
   * Affects: CheckoutPaymentMethodComponent
   */
  a11yImproveCheckoutFocus?: boolean;

  /**
   * When enabled, `AuthHttpHeaderService` executes DI-provided
   * `ExpiredRefreshTokenHandler` to take over `handleExpiredRefreshToken()` behavior in case of expired refresh token scenarios.
   * It avoids the need to override the entire AuthHttpHeaderService just to handle expired refresh token scenarios in a custom way, for example by ending punchout session when it's active.
   * Affects: `AuthHttpHeaderService`
   */
  enableExpiredRefreshTokenHandlers?: boolean;

  /**
   * When enabled, sytling is changed on navigation header and menu to be more cohesive.
   */
  alignNavigationMenuWithHeader?: boolean;

  /**
   * When enabled, fixes a known issue where the cart sometimes does not reload properly on context(language or currency) change,
   * deleting items from the cart (more specifically on the following sequence : logout - log back in - context change)
   */
  enableCartReloadOnContextChange?: boolean;

  /* When enabled, `OpfPaymentVerificationComponent` calls
   * `checkIfProcessingCartIdExist()` only on verification error.
   *
   * Legacy behavior called it immediately during init.
   */
  opfPaymentVerificationCheckProcessingCartOnErrorOnly?: boolean;

  /**
   * When enabled, the Quick Order search input keeps focus after
   * the reset button is cleared, instead of losing focus to the
   * next tabbable element.
   * Affects: QuickOrderFormComponent
   */
  a11yQuickOrderResetFocus?: boolean;

  /**
   * When enabled, the "Notification Channels" link in the My Coupons page
   * is styled as a link (blue, underlined) instead of plain text.
   */
  a11yCouponNotificationChannelsLinkStyling?: boolean;

  /**
   * When enabled, fixes the caret visibility on the Language and Theme selectors
   * by wrapping the select and caret icon in a container that displays the
   * focus ring around both elements instead of overlapping the caret.
   * Affects: SiteContextSelectorComponent, SiteThemeSwitcherComponent
   */
  a11ySiteContextCaretClick?: boolean;

  /**
   * When enabled, fixes a known issue where the last remembered route after logout is the route to which the logout has redirected
   */
  redirectOnlyOnTrueNavigationEnd?: boolean;

  /**
   * When enabled, sanitizes the URL used to compute the page's canonical URL
   * (in `PageLinkService.getCanonicalUrl`). The URL is parsed and validated,
   * rejecting malformed URLs and any non-`http(s)` protocols (e.g. `javascript:`,
   * `data:`), which are replaced with an empty string.
   * Affects: PageLinkService
   */
  pageLinkSanitizeCanonicalUrl?: boolean;

  /**
   * When enabled, OPF components use `DestroyRef` + `takeUntilDestroyed` for
   * subscription management instead of manual `Subscription` objects and `ngOnDestroy`.
   */
  opfUseDestroyRef?: boolean;

  /**
   * When enabled, the address book and address form support hierarchical
   * address formats (e.g. Chinese addresses), which require selecting
   * region (province), city and district as chained dropdowns,
   * and skip OCC address verification for the supported countries.
   *
   * Also makes `OccUserAddressAdapter.loadAll()` request the FULL address
   * fields set, so that nested `city` / `cityDistrict` references are returned.
   *
   * Affects:
   * - `AddressBookComponent`
   * - `AddressFormComponent`
   * - `OccUserAddressAdapter`
   */
  enableHierarchicalAddressFormat?: boolean;

  /**
   * When enabled, the title on the address is added to the line containing the full name (Card.boldText).
   */
  addTitleToAddressCard?: boolean;

  /* When enabled, OPF checkout payment flow calls `updatePaymentTransaction`
   * instead of `initiatePayment` while selecting/re-initiating payment.
   *
   * Legacy behavior uses `initiatePayment`.
   */
  opfCheckoutUseUpdatePaymentTransaction?: boolean;

  /**
   * Enables the CXSPA-10582 fixes that make the active cart resilient to
   * slow networks: rapid multi-product add-to-cart bursts no longer lose
   * line items, the Place Order / Proceed-to-Checkout buttons stay disabled
   * until cart writes settle, and the mini-cart / cart page surface an
   * "updating" indicator so users see the in-flight state.
   *
   * When OFF, all of the following revert to pre-fix behaviour:
   * - `MultiCartReducer` no longer merges `CART_ADD_ENTRY_SUCCESS` payload
   *   into the cart entity ahead of the trailing GET reconcile.
   * - `CartEffects.refreshWithoutProcesses$` returns to the synchronous
   *   per-success LoadCart dispatch (the downstream "drop LoadCart while
   *   pending" filter then swallows refreshes mid-burst).
   * - `ActiveCartService.requireLoadedCart` skips the in-flight cart
   *   creation cache.
   * - `CheckoutPlaceOrderComponent` (base + scheduled-replenishment) no
   *   longer gates `submitForm()` on `isStable()` and exposes no
   *   `isCartUpdating$`.
   * - `MiniCartComponent` hides the updating indicator and keeps the
   *   count/total visible at all times.
   * - `CartDetailsComponent` hides the "Updating cart" banner.
   * - `CartProceedToCheckoutComponent` does not gate `[disabled]` /
   *   `[loading]` on `isStable()`.
   *
   * Affects: ActiveCartService, CartEffects, MultiCartReducer,
   * MiniCartComponent, CartDetailsComponent, CartProceedToCheckoutComponent,
   * CheckoutPlaceOrderComponent,
   * CheckoutScheduledReplenishmentPlaceOrderComponent
   */
  enableCartSlowNetworkResilience?: boolean;

  /**
   * When enabled, adds an 8px top margin to the "Add to Wish List" button
   * for consistent spacing.
   * Affects: AddToWishListComponent
   */
  a11yAddToWishListBtnMargin?: boolean;

  /**
   * When enabled, adds an inline margin of 6px to the required asterisk
   * next to the Terms & Conditions link on the registration page.
   * Affects: RegisterComponent, OtpLoginRegisterComponent
   */
  a11yRegistrationTermsAsteriskMargin?: boolean;

  /**
   * When enabled, applies a 6px bottom margin to product names in both
   * product grid and product list items for consistent spacing.
   * Affects: ProductGridItemComponent, ProductListItemComponent
   */
  a11yProductListItemNameMargin?: boolean;

  /**
   * When enabled, logging out on a tab will issue logout on all other open tabs.  This prevents leaking
   * authenticated data through stale tabs.
   */
  propagateLogoutToAllTabs?: boolean;

  /**
   * When enabled, the post-logout redirect respects the `logout.redirectRoute`
   * option in `LogoutConfig`. When disabled (default), the guard always redirects
   * to the home page (or login page for protected storefronts), preserving the
   * pre-existing behavior.
   *
   * Affects: `LogoutGuard`
   *
   * To override the default redirect route, provide `LogoutConfig` in your module:
   * ```ts
   * provideConfig({
   *   logout: {
   *     redirectRoute: 'login',
   *   },
   * } as LogoutConfig)
   * ```
   */
  useConfigurableLogoutRedirect?: boolean;

  /**
   * When enabled, adds support for asynchronous configuration of the oAuth service and adds a default
   * initializer to adjust the oauth client details based on URL context parameters.
   *
   * This flag only takes effect when the flag `authorizationCodeFlowByDefault` is enabled.
   */
  asyncAuthConfigInitializer?: boolean;

  /**
   * When enabled, adds site isolation decorator to the user credentials submitted during the Custom
   * Login Page form submission.
   */
  siteIsolationForCustomLoginPage?: boolean;

  /**
   * When enabled, the navigation menu buttons (e.g. "My Account") and dropdown
   * headers activate on spacebar key *release* (`keyup`) rather than key *press*
   * (`keydown`), preventing the action from firing repeatedly while the key is
   * held down.
   * Fixes WCAG 2.5.2 (Pointer Cancellation) ACC-270.16 (Level A).
   * Affects: `NavigationUIComponent`, 'NativeSelectSpaceDirective'
   */
  a11yNavigationSpaceKeyOnKeyUp?: boolean;

  /**
   * When enabled, the storefront's active theme follows the `theme` field of
   * the active base site (configured in SAP Commerce BackOffice). The theme
   * is applied as a CSS class on the app's root element by `ThemeService`.
   *
   * Without this toggle, the CMS `theme` field is ignored whenever the
   * storefront statically configures `context.baseSite` (the common case),
   * because `SiteContextConfigInitializer` does not run in that scenario.
   *
   * Precedence: static `config.context.theme` wins, then a user-picked
   * optional theme from the Theme Switcher (e.g. high-contrast), then the
   * CMS `BaseSite.theme`.
   *
   * Affects: `SiteThemeInitializer`
   */
  applyBaseSiteThemeFromCms?: boolean;

  /**
   * When enabled, only addresses with `shippingAddress` not explicitly set to `false`
   * are shown on the B2B checkout delivery address step.
   */
  b2bCheckoutShippingAddressFilter?: boolean;

  /**
   * Refines the `cx-tab` active/hover border: anchors it to the bottom of
   * the button, and rounds its bottom corners.
   */
  improvedTabStyling?: boolean;

  /**
   * When enabled, a guest cart is merged into the user cart after login even
   * when the login uses the OAuth 2.1 authorization-code flow (which fully
   * re-bootstraps the SPA and wipes in-memory state).
   *
   * The guest cart entries are persisted to storage before the redirect and
   * re-added to the user cart after login. This is needed because the backend
   * rejects a native merge of a guest cart (`"Cart is not anonymous"`), and the
   * guest cart is no longer reachable with the user token after login.
   *
   * NOTE: Most relevant when `authorizationCodeFlowByDefault` is enabled.
   *
   * Affects: `ActiveCartService`
   */
  mergeGuestCartOnCodeFlowLogin?: boolean;

  /**
   * When enabled, triggers a full page reload after a language switch so that
   * all `href` attributes (banners, navigation links, mini-cart, login) reflect
   * the new language immediately without requiring a manual page refresh.
   *
   * During SSR the reload is skipped — the server renders the page in the
   * requested language without any reload mechanism.
   *
   * Affects: `LanguagesEffects`
   */
  reloadOnLanguageChange?: boolean;

  /**
   * When enabled, the product configurator product card action buttons are
   * consistently disabled while a configuration update round trip is in
   * progress (`disableActions$`). In particular, the multi-select "Remove"
   * (secondary) button is disabled during loading to prevent triggering a
   * concurrent, potentially conflicting request.
   *
   * Affects: `ConfiguratorAttributeProductCardComponent`
   */
  productConfiguratorConsolidatedButtonDisabling?: boolean;

  /**
   * When enabled, CPQ `sapContainers` are converted for the storefront:
   * `CpqConfiguratorNormalizer` maps `CONTAINER` attributes to
   * `Configurator.UiType.CONTAINER`, attaches container rows and nested
   * container-row groups, and `CpqConfiguratorOverviewNormalizer` adds bundle
   * overview groups for selected container rows.
   * `CpqConfiguratorNormalizerUtilsService` includes nested container issues in
   * the total issue count. CPQ container product-card action buttons use
   * secondary (select/add) and tertiary (remove/deselect) styles instead of
   * primary and secondary. Product-card layout alignment styles are also
   * applied (full-width action row, stretched column). Container attribute
   * accordion and column layout styles are loaded for
   * `ConfiguratorAttributeContainerComponent`.
   * Nested container products are reflected in the configurator product title
   * (slash-separated path) on the configuration page and in the product-title
   * details. When a CPQ configuration has `hasFullConfigurationState`,
   * root-level conflict and error messages are taken from the typed `messages`
   * list; when the user views a nested container-row configuration,
   * `ConfiguratorConflictAndErrorMessagesComponent` shows that row's typed
   * messages. On the configuration overview (CPQ and variant configurator),
   * the overview menu becomes an accessible in-page navigation: it is rendered
   * as a labeled `nav` landmark, marks the active group with `aria-current` and
   * moves the focus to the selected group heading. A skip link leads from the
   * menu to the overview content, which is exposed as a focusable region.
   * `ConfiguratorOverviewFormComponent` renders bundle configuration-detail
   * sections (top-level landmarks, view-details links, and nested attribute
   * blocks) as in-page navigation targets. If the overview is opened with a
   * `rowId` query parameter (read-only bundle line item links, e.g. in
   * checkout or the order history), it scrolls to and focuses the
   * configuration details of that container row. These links also carry the
   * row ID as URL fragment, so the view reset on navigation does not scroll
   * the overview back to the top. This requires the router option
   * `anchorScrolling: 'enabled'` (set by the Spartacus `AppRoutingModule`) and
   * that no element on the overview page has an `id` or `name` equal to the
   * row ID. CPQ cart bundle line items
   * (PDP links, nested edit links, large-bundle overview navigation) and
   * configure-cart-entry link labels/query params/fragment use `*cxFeature`
   * template branches like `ConfiguratorAttributeProductCardComponent`.
   *
   * When disabled, legacy behavior is preserved (breaking changes above are
   * not active): container attributes map to `NOT_IMPLEMENTED`, containers and
   * nested container-row groups are not attached, overview omits container
   * bundle groups, nested container issues are excluded from the issue total,
   * conflict and error messaging uses `warningMessages`/`errorMessages` only
   * (not container-row or typed root `messages`), bundle configuration-detail
   * overview sections and their in-page targets are not rendered, and
   * container-specific layout styles are not applied.
   *
   * Affects:
   * `ConfiguratorAttributeContainerComponent`,
   * `CpqConfiguratorNormalizer`,
   * `CpqConfiguratorOverviewNormalizer`,
   * `CpqConfiguratorNormalizerUtilsService` (nested container issue count),
   * `ConfiguratorAttributeProductCardComponent`,
   * `ConfiguratorProductTitleComponent`,
   * `ConfiguratorConflictAndErrorMessagesComponent`,
   * `ConfiguratorOverviewMenuComponent`,
   * `ConfiguratorOverviewMenuStandaloneComponent`,
   * `ConfiguratorOverviewSidebarComponent`,
   * `ConfiguratorOverviewFormComponent` (bundle `rowId` deep link),
   * `ConfiguratorCartEntryBundleInfoComponent`,
   * `ConfigureCartEntryComponent`,
   * `ConfiguratorFormComponent` (bundle `rowId` deep link),
   * `ConfiguratorBadRequestHandler` (configurator product-card 404)
   */
  productConfiguratorCPQContainer?: boolean;

  /**
   * When enabled, a configuration attached to an entry of the active cart is
   * read with `readOnly=true` if it is only displayed (route parameter
   * `displayOnly`). The backend then returns the configuration attached to the
   * cart entry without creating a draft. In display-only mode, the overview
   * notification banner no longer offers the 'Resolve Issues' and
   * 'Resolve Conflicts' links.
   *
   * Requires a SAP Commerce backend whose OCC cart entry configuration
   * endpoints support the `readOnly` query parameter (VC and CPQ).
   *
   * Affects:
   * `ConfiguratorCartService`,
   * `ConfiguratorCommonsService`,
   * `ConfiguratorOverviewFormComponent`,
   * `ConfiguratorOverviewNotificationBannerComponent`
   */
  productConfiguratorReadOnlyCartEntryConfiguration?: boolean;

  /**
   * When enabled, the form-error icon glyph (`cx-form-errors`) uses the
   * `--cx-color-danger-accent` color instead of `--cx-color-inverse`, so it
   * stays legible on the danger background in the high-contrast dark theme
   * (black glyph instead of white).
   *
   * Affects: `FormErrorsComponent`
   */
  a11yFormErrorIconContrast?: boolean;

  /**
   * When enabled, the default theme's keyboard focus indicator color
   * (`--cx-color-visual-focus`) is darkened so the focus outline of all UI
   * elements (input fields, search box, comboboxes, checkboxes, radio buttons,
   * etc.) meets the WCAG 1.4.11 non-text contrast requirement of >=3:1 against
   * the adjacent surface.
   *
   * @deprecated No longer has any effect: the SCSS override that consumed this
   * toggle has been removed.
   */
  a11yFocusIndicatorContrast?: boolean;

  /**
   * When enabled, the default theme's primary color (`--cx-color-primary`) is
   * darkened so the contrast meets the contrast requirement of >= 4.5:1.
   *
   * @deprecated No longer has any effect: the SCSS override that consumed this
   * toggle has been removed.
   */
  a11yPrimaryColorContrast?: boolean;

  /**
   * When enabled, disabled action buttons (`.btn-primary`, `.btn-secondary`,
   * `.btn-tertiary`) use the new `--cx-color-disabled` token instead of
   * `--cx-color-border-focus`, so their border/background/text meet the
   * WCAG 1.4.11 3:1 (7:1 in high-contrast themes) non-text contrast
   * requirement.
   */
  a11yDisabledButtonContrast?: boolean;

  /**
   * When enabled, the address form applies the `cxFocus` directive with autofocus
   * to manage initial keyboard focus and uses new directive cxFocusFirstInvalidField.
   *
   * Affects: `AddressFormComponent`
   */
  a11yImproveAddressFormFocus?: boolean;

  /**
   * When enabled, after navigating to a `CategoryPage` (e.g. a Product Listing Page)
   * via a header navigation link, keyboard focus moves to the first anchor inside
   * `cx-breadcrumb` (resolved via `StorefrontComponent.categoryPageFocusSelector`)
   * rather than the first focusable element in `<main>`.
   * Falls back to the existing `cx-main` skip-link target when no breadcrumb is present
   * or the destination is not a CategoryPage.
   *
   * Affects: `StorefrontComponent`
   */
  a11yFocusBreadcrumbOnNavigation?: boolean;

  /**
   * When enabled (with the `cart.validation.enabled` config), surfaces backend
   * min/max order quantity validation in the cart: highlights violating rows and
   * shows a per-item `Min qty` / `Max qty` hint parsed from the backend
   * `statusMessage`, re-validating on entry and on quantity change. On checkout the
   * `CartValidationGuard` blocks and shows a generic message.
   */
  cartValidationDisplayBackendMessages?: boolean;

  /**
   * When enabled, `ConfiguratorIssuesNotificationComponent` only shows its cart
   * "issues" notification for configurable products, so non-configurable entries
   * (e.g. with min/max quantity validation errors) no longer trigger it.
   *
   * Affects: `ConfiguratorIssuesNotificationComponent`
   */
  configuratorIssuesNotificationForConfigurableOnly?: boolean;

  /**
   * When enabled, `GlobalMessageComponent` reserves space for the close button so
   * that long, multi-line message text does not render underneath it.
   *
   * Affects: `GlobalMessageComponent`
   */
  globalMessageCloseButtonPadding?: boolean;

  /**
   * When enabled, the navigation chevron (`--list-bg`) rendered on the
   * organization (My Company) list rows and detail navigation cards uses a
   * higher-contrast stroke so it meets the WCAG 1.4.11 non-text contrast
   * requirement (>=3:1 in the default theme; 7:1 in high-contrast themes).
   * The default-theme stroke changes from `#D3D6DA` (~1.4:1) to `#556b82`
   * (~5.3:1), and dedicated black/white strokes are applied in the
   * high-contrast light/dark themes.
   *
   * Affects: `ListComponent` (`cx-org-list`)
   */
  a11yNavigationChevronContrast?: boolean;

  /**
   * When enabled, the requote button when clicked in the cancelled quote details page
   * will show a warning message to the user that the quote-cart should have a minimum
   * threshold value of items to be able to proceed with the requote process.
   *
   * Affects: `QuoteSummaryActionsComponent`
   */
  showWarningMessageOnRequoteButtonClick?: boolean;

  /**
   * Enables support for a dedicated oAuth callback page to be used for the
   * Return URI in Authorization Code Flow.
   *
   * Requires feature flags `authorizationCodeFlowByDefault` and `asyncAuthConfigInitializer`
   * to be enabled.
   *
   * 1. Add new route 'oAuthCallback' to the default `RoutingConfig`.
   *
   * 2. Define CMS Component for 'OauthCallbackComponent' using the `SpinnerComponent`.
   *
   * 3. Modify the AuthConfigInitializer's generation of Redirect URI.
   *    The configured redirect URI will be modified depending on whether it is
   *    relative or absolute.
   *    - Relative URIs are interpreted as a custom oAuth callback path.  The
   *      page origin will be used for the host, and base site will be added if
   *      enabled before the custom path.
   *    - Absolute URIs will be treated as the intended value.  The base site
   *      will be appended to the path if enabled.
   */
  oauthCallbackPage?: boolean;

  /**
   * When enabled, `Validators.maxLength` is applied to all text form fields
   * in address and registration forms, providing visible error feedback instead
   * of silently blocking input at the HTML level.
   *
   * Affects: `UserRegistrationFormService`, `CheckoutBillingAddressFormService`,
   * `AddressFormComponent`, `UnitAddressFormService`
   */
  enableFormFieldMaxLength?: boolean;

  /**
   * Makes the CVV (Card Verification Value) info icon in the checkout
   * payment form keyboard accessible by rendering it as a focusable button.
   *
   * Affects: `CheckoutPaymentFormComponent`
   */
  a11yCvvInfoIconKeyboardAccessible?: boolean;

  /**
   * When enabled, adds arrow key navigation to organization administration
   * navigation tiles/cards on the My Company landing page (CompanyPageTemplate),
   * turning the banner tile group into a composite keyboard widget.
   * Affects: BannerComponent
   * ACC-270.3
   */
  a11yBannerArrowKeyNavigation?: boolean;

  /**
   * When enabled, adds up/down arrow key navigation between table rows,
   * turning the table into a composite keyboard widget.
   * Affects: TableComponent
   * ACC-270.3
   */
  a11yTableKeyboardNavigation?: boolean;

  /**
   * When enabled, replaces per-link tabindex binding in PaginationComponent
   * with roving tabindex (left/right arrow key navigation across page links).
   * Affects: PaginationComponent
   */
  a11yPaginationKeyboardNavigation?: boolean;

  /**
   * When enabled, adds `cxFocusableCarouselItem` to product carousel items so
   * arrow key navigation works inside the carousel.
   * Affects: ProductCarouselItemComponent
   * ACC-270.3
   */
  a11yCarouselItemArrowKeyNavigation?: boolean;

  /**
   * When enabled, the RESET button in the "Add To Your Coupon List" claim dialog
   * is rendered as a proper `<button>` element instead of an `<a role="button">`
   * without an `href`, making it reachable and operable with the keyboard.
   * Fixes WCAG 2.1.1 (Keyboard) ACC-270.1 (Level A).
   * Affects: `ClaimDialogComponent`
   */
  a11yCouponDialogResetButtonKeyboardAccessible?: boolean;

  /**
   * When enabled, the "In Stock" / "Out of Stock" info text in the
   * `AddToCartComponent` uses `--cx-color-text` instead of
   * `--cx-color-secondary`, ensuring the text meets the WCAG 1.4.3 Level AA
   * minimum contrast ratio of 4.5:1 against all background surfaces.
   *
   * Affects: `AddToCartComponent`
   */
  a11yInStockInfoTextContrast?: boolean;

  /**
   * When enabled, improves contrast in high-contrast themes across multiple components
   * that were missing HC overrides or had insufficient contrast ratios (below 7:1 AAA):
   *
   * - `StoreComponent` / `StoreSearchComponent` (pickup-in-store): "View Hours" button,
   *   "Use My Location" link, and stock/opening-hours icons (CXSPA-12810)
   * - `CardComponent`: delete-address confirmation message text (CXSPA-12821)
   * - `CustomerTicketingListComponent`: table column header `<th>` cells (CXSPA-12801)
   * - `QuickOrderComponent`: ng-select dropdown panel items (CXSPA-12775)
   * - `ProductReviewsComponent`: "Read More" / "Read Less" links (CXSPA-12804)
   * - `StoreFinderListItemComponent`: store links including hover state (CXSPA-12786)
   * - `SearchBoxComponent`: search-box-v2 variant results panel (CXSPA-12789)
   * - `SiteContextSelectorComponent`: language/currency/theme `<select>` background (CXSPA-12783)
   *
   * Affected SCSS files:
   * - `feature-libs/pickup-in-store/styles/_store.scss`
   * - `feature-libs/pickup-in-store/styles/_store-search.scss`
   * - `core-libs/styles/scss/components/misc/card/_card.scss`
   * - `feature-libs/customer-ticketing/styles/components/_customer-ticketing-list.scss`
   * - `feature-libs/cart/quick-order/styles/_quick-order.scss`
   * - `core-libs/styles/scss/components/product/details/_product-reviews.scss`
   * - `feature-libs/storefinder/styles/components/_store-finder-list-item.scss`
   * - `core-libs/styles/scss/components/product/search/_searchbox.scss`
   * - `core-libs/styles/scss/components/layout/header/_site-context-selector.scss`
   */
  a11yHighContrastFix?: boolean;
}

export const defaultFeatureToggles: Required<FeatureTogglesInterface> = {
  useAdvancedGoogleMarkers: false,
  useGoogleMapsAsyncLoading: false,
  alignNavigationMenuWithHeader: true,
  a11yKeyboardAccessibleZoom: true,
  a11yPreventCartItemsFormRedundantRecreation: true,
  a11yStoreFinderLabel: true,
  a11yStoreFinderFocusOnBackButton: false,
  a11yB2BRegisterComponent: true,
  a11yIncreaseContastGlobalMessageCloseButton: false,
  a11yLinkBtnsToTertiaryBtns: true,
  a11yAddPaddingToCarouselPanel: true,
  a11yNgSelectUnicodeCarets: true,
  a11yPreventWindowsHighContrastOverride: true,
  productListItemSummaryReadMore: true,
  a11yFutureStockAccordionAriaControls: true,
  authorizationCodeFlowByDefault: true,
  authorizationCodeFlowByDefaultCsrfTokenRefresh: false,
  enableMediaPrefix: true,
  a11yCustomerTicketingVisualFocusFix: true,
  a11yMessagingListKeyboardFocus: false,
  orderOverviewCardsInlinePadding: false,
  a11yStoreFinderListItemFocus: false,
  a11yFixSearchBoxDoubleFocus: false,
  a11yFacetFilterByLabel: true,
  removeDuplicatedOrderHistoryHeader: true,
  a11yCardNotificationMessage: true,
  searchBoxRecentSearchesRemoval: false,
  searchBoxEmptyQueryResultsPanel: false,
  cdsBottomHeaderSlotAdjustPosition: false,
  enableB2BUnitSearch: true,
  enableB2BCostCenterSearch: true,
  enableB2BCustomerSearch: true,
  a11yCarouselPreventNavigationFocus: true,
  a11yCarouselPreventIndicatorFocus: false,
  a11yNgSelectReadonlyInputValue: true,
  a11yPasswordVisibilityToggle: true,
  showOnlyActiveCurrencies: true,
  a11yAddedToCartDialogHeading: true,
  a11yListSemanticsForFacets: true,
  a11yFilteredFacetAnnouncement: false,
  a11yCartItemListHideEmptyOutlets: true,
  a11yReviewsKeyboardControls: true,
  a11yShowMoreReviewsFocusVisible: false,
  a11yCartQuickOrderFormEnableSubmitAndAddValidation: true,
  a11yConsentManagementFocusPreservation: true,
  a11yDeliveryModeFocusPreservation: false,
  a11yFormFieldSectionLegend: false,
  a11yImproveCheckoutFocus: false,
  a11yVocalizeDropdownItemCount: true,
  a11yItemCounterValueText: false,
  a11yRestoreFocusOnNgSelect: false,
  a11yKeepFocusOnConsentManagementButtons: false,
  useEnhancedSecurePasswordValidators: true,
  enableApplyVoucherEndpoint: false,
  enableRemoveVoucherEndpoint: true,
  showSortFieldsOnlyAtTop: true,
  showRequiredAsterisks: true,
  enableExpiredRefreshTokenHandlers: true,
  enableCartReloadOnContextChange: true,
  opfPaymentVerificationCheckProcessingCartOnErrorOnly: true,
  a11yQuickOrderResetFocus: false,
  a11yCouponNotificationChannelsLinkStyling: false,
  a11ySiteContextCaretClick: false,
  redirectOnlyOnTrueNavigationEnd: false,
  pageLinkSanitizeCanonicalUrl: false,
  opfUseDestroyRef: false,
  enableHierarchicalAddressFormat: false,
  addTitleToAddressCard: false,
  opfCheckoutUseUpdatePaymentTransaction: false,
  enableCartSlowNetworkResilience: false,
  a11yRegistrationTermsAsteriskMargin: false,
  a11yAddToWishListBtnMargin: false,
  a11yProductListItemNameMargin: false,
  propagateLogoutToAllTabs: false,
  useConfigurableLogoutRedirect: false,
  asyncAuthConfigInitializer: false,
  siteIsolationForCustomLoginPage: false,
  applyBaseSiteThemeFromCms: false,
  a11yNavigationSpaceKeyOnKeyUp: false,
  b2bCheckoutShippingAddressFilter: false,
  improvedTabStyling: false,
  reloadOnLanguageChange: false,
  productConfiguratorConsolidatedButtonDisabling: false,
  productConfiguratorCPQContainer: false,
  productConfiguratorReadOnlyCartEntryConfiguration: false,
  mergeGuestCartOnCodeFlowLogin: false,
  a11yFormErrorIconContrast: false,
  a11yFocusIndicatorContrast: false,
  a11yPrimaryColorContrast: false,
  a11yDisabledButtonContrast: false,
  a11yImproveAddressFormFocus: false,
  a11yFocusBreadcrumbOnNavigation: false,
  cartValidationDisplayBackendMessages: false,
  configuratorIssuesNotificationForConfigurableOnly: false,
  globalMessageCloseButtonPadding: false,
  a11yNavigationChevronContrast: false,
  showWarningMessageOnRequoteButtonClick: false,
  oauthCallbackPage: false,
  enableFormFieldMaxLength: false,
  a11yCvvInfoIconKeyboardAccessible: false,
  a11yBannerArrowKeyNavigation: false,
  a11yTableKeyboardNavigation: false,
  a11yPaginationKeyboardNavigation: false,
  a11yCarouselItemArrowKeyNavigation: false,
  a11yCouponDialogResetButtonKeyboardAccessible: false,
  a11yInStockInfoTextContrast: false,
  a11yHighContrastFix: false,
  ssrTransferStateBeforeAppSerialized: false,
};
