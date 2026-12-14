# Retained decorator inputs

Angular supports input() and @Input() in the same component or directive. The remaining decorator inputs intentionally retain writable/setter/override contracts; mixing APIs does not require a customer adaptation. Automatically generated migration TODO comments were removed after this review.

Do not mechanically replace these fields with input(): first account for internal writes, customer subclass overrides, accessors and test assignments. Use ComponentRef.setInput() for signal inputs in fixtures; retain SimpleChanges-driven hooks for disabled and quantityDisabled.

Inputs that the component also updates itself use model() (writable signal, `.set()`, extra `<name>Change` output). Fields that previously combined @Input with @HostBinding now bind through the `host` metadata; the rendered classes and attributes are unchanged. Customer-facing tables for both cases are in the Signal Inputs, Outputs and Queries page of the 221121.24 upgrade guide.

| Class | Retained @Input fields | Signal inputs |
| --- | --- | --- |
| TabComponent | — | disabled, tabs$, tabs, config |
| MessageComponent | actionButtonText, accordionText | actionButtonMessage, isVisibleCloseButton, text, showBody, type |
| ConsentManagementFormComponent | consentTemplate | disabled, showMandatory, requiredConsents, consent |
| NavigationUIComponent | node, wrapAfter | resetMenuOnClose, focusableNodeTitles, navAriaLabel, flyout, isOpen |
| FacetComponent | facet | expandIcon, collapseIcon |
| CardComponent | border, content, fitToContainer, truncateText, truncateParagraphText, charactersLimit, index | role, editMode, isDefault |
| CarouselScrollingComponent | title, items | template, previousIcon, nextIcon, trackByFn |
| CarouselComponent | title, setItems | itemWidth, hideIndicators, indicatorIcon, previousIcon, nextIcon, trackByFn, template |
| MessagingComponent | messagingConfigs | scrollToInput, messageEvents$ |
| DatePickerComponent | control, min, max | required, label |
| GenericLinkComponent | url, class, style, ariaLabel | target, id, title, tabindex |
| ItemCounterComponent | control, min, max, allowZero, ariaDescribedById | step, readonly |
| PaginationComponent | queryParam, pagination | pageRoute, defaultPage, paginationID |
| SortingComponent | sortOptions, selectedOption, sortLabels | ariaControls, ariaLabel, placeholder |
| MediaComponent | — | format, alt, role, sizesForImgElement, container, loading, fetchPriority, elementType |
| ReadMoreComponent | — | readMoreI18nKey, readLessI18nKey, maxLength, text |
| TruncateTextPopoverComponent | content, charactersLimit | customClass |
| CxRovingTabindexDirective | cxRovingTabindexInitialIndex | itemSelector, cxRovingTabindexAxis, cxRovingTabindexActivate, cxRovingTabindexForwardSecondaryAxis |
| AsmCustomer360ProductListingComponent | products, headerTemplate | headerInactive, emptyResultDescription, headerText |
| AsmCustomer360PromotionListingComponent | headerText | emptyStateText, applyButtonText, applied, removeButtonText, entries, showAlert, showAlertForApplyAction, showRemoveButton, showApplyButton, isCustomerCoupon |
| AsmCustomer360TableComponent | columns, entries, headerText, sortProperty | emptyStateText, pageSize |
| AsmCustomer360SectionComponent | customer, config, data | component |
| AppliedCouponsComponent | vouchers | cartIsLoading, isReadOnly |
| ImportEntriesSummaryComponent | summary | type |
| QuickOrderItemComponent | entry, index | loading |
| QuickOrderTableComponent | entries | loading |
| CheckoutPaymentFormComponent | — | loading, setAsDefaultField, paymentMethodsCount, paymentDetails |
| AmendOrderActionsComponent | orderCode, amendOrderForm, forwardRoute | backRoute |
| CancelOrReturnItemsComponent | entries | isConfirmation |
| OrderGuestRegisterFormComponent | guid | email |
| OrderConsignedEntriesComponent | order | enableAddToCart, buyItAgainTranslation, consignments |
| OrderSubsequentDocumentListComponent | documents | selectedDocument |
| OrderSubsequentDocumentNodeComponent | — | depth, documents, selectedDocument |
| AccountSummaryDocumentFilterComponent | initialFilters | cxNgSelectA11yAriaControls, documentTypeOptions |
| CardComponent | previous | subtitle, i18nRoot, showHint |
| DeleteItemComponent | — | key, i18nRoot, additionalParam |
| DisableInfoComponent | — | displayCustomInfo, i18nRoot, displayInfoConfig |
| ToggleStatusComponent | — | key, i18nRoot, disabled |
| FormComponent | — | animateBack, subtitle, i18nRoot |
| ListComponent | — | key, hideAddButton |
| SubListComponent | routerKey | previous, key, showHint |
| UnitFormComponent | — | i18nRoot, createChildUnit |
| ConfiguratorGroupComponent | group, owner | isNavigationToGroupEnabled, isPricingAsync |
| ConfiguratorShowMoreComponent | — | textSize, productName, tabIndex, text, attributeLabel, valueLabel, itemLabel |
| ConfiguratorTextfieldAddToCartButtonComponent | configuration | productCode |
| ProductImageZoomThumbnailsComponent | activeThumb | thumbs$ |
| ProductImageZoomTriggerComponent | expandImage | galleryIndex |
| ProductVariantColorSelectorComponent | — | product, variants |
| ProductVariantSizeSelectorComponent | — | product, variants |
| StoreFinderListItemComponent | — | listOrderLabel, displayDistance, useClickEvent, locationIndex |
| StoreFinderListComponent | locations | useMylocation |
| StoreFinderStoreDescriptionComponent | location | disableMap |
| AddressFormComponent | — | addressData, actionBtnLabel, countries, cancelBtnLabel, setAsDefaultField, showTitleCode, showCancelBtn |
| AttributesDirective | cxAttributesNamePrefix | cxAttributes |
| OpfCheckoutPaymentsComponent | customPaymentTemplate | isHeadingDisplayed, headingTranslationKey, isPaymentRenderBelow, elementsPerPage, onlyPaymentWrapperMode, showBeforePaymentOptionsOutlet, hideOnlyOnePaymentProviderLabel, forceRadioInputsView, renderPaymentWrapper, noRenderPaymentWrapperMessage, isPaymentInfoMessageEnabled, disabled, explicitTermsAndConditions, forceDefaultPaymentOptionInputSelection |
| OpfCheckoutReviewCardComponent | editConfig | cardContent$ |
| OpfCheckoutReviewCartDetailsComponent | — | isAddressCardVisible, cart, entries |
| OpfCheckoutTermsAndConditionsAlertComponent | — | isDismissible, isExplicit, isVisible |
