# Retained decorator inputs

Angular supports input() and @Input() in the same component or directive. The remaining decorator inputs intentionally retain writable/setter/override contracts; mixing APIs does not require a customer adaptation. Automatically generated migration TODO comments were removed after this review.

Do not mechanically replace these fields with input(): first account for internal writes, customer subclass overrides, accessors and test assignments. Use ComponentRef.setInput() for signal inputs in fixtures; retain SimpleChanges-driven hooks for disabled and quantityDisabled.

| Class | Retained @Input fields | Signal inputs |
| --- | --- | --- |
| TabComponent | tabs$, tabs, config | disabled |
| MessageComponent | text, actionButtonText, accordionText, showBody, type | actionButtonMessage, isVisibleCloseButton |
| ConsentManagementFormComponent | consentTemplate, requiredConsents, consent | disabled, showMandatory |
| NavigationUIComponent | node, wrapAfter, flyout, isOpen | resetMenuOnClose, focusableNodeTitles, navAriaLabel |
| FacetComponent | facet | expandIcon, collapseIcon |
| CardComponent | border, editMode, isDefault, content, fitToContainer, truncateText, truncateParagraphText, charactersLimit, index | role |
| CarouselScrollingComponent | title, items | template, previousIcon, nextIcon, trackByFn |
| CarouselComponent | title, setItems, template | itemWidth, hideIndicators, indicatorIcon, previousIcon, nextIcon, trackByFn |
| MessagingComponent | messageEvents$, messagingConfigs | scrollToInput |
| DatePickerComponent | control, min, max | required, label |
| GenericLinkComponent | url, class, style, ariaLabel | target, id, title, tabindex |
| ItemCounterComponent | control, min, max, allowZero, ariaDescribedById, readonly | step |
| PaginationComponent | queryParam, pagination | pageRoute, defaultPage, paginationID |
| SortingComponent | sortOptions, selectedOption, sortLabels | ariaControls, ariaLabel, placeholder |
| MediaComponent | container, loading, fetchPriority, elementType | format, alt, role, sizesForImgElement |
| ReadMoreComponent | maxLength, text | readMoreI18nKey, readLessI18nKey |
| TruncateTextPopoverComponent | content, charactersLimit | customClass |
| CxRovingTabindexDirective | cxRovingTabindexInitialIndex | itemSelector, cxRovingTabindexAxis, cxRovingTabindexActivate, cxRovingTabindexForwardSecondaryAxis |
| AsmCustomer360ProductListingComponent | emptyResultDescription, headerText, products, headerTemplate | headerInactive |
| AsmCustomer360PromotionListingComponent | headerText | emptyStateText, applyButtonText, applied, removeButtonText, entries, showAlert, showAlertForApplyAction, showRemoveButton, showApplyButton, isCustomerCoupon |
| AsmCustomer360TableComponent | columns, entries, headerText, sortProperty | emptyStateText, pageSize |
| AsmCustomer360SectionComponent | customer, config, data | component |
| AppliedCouponsComponent | vouchers | cartIsLoading, isReadOnly |
| ImportEntriesSummaryComponent | summary | type |
| QuickOrderItemComponent | entry, index | loading |
| QuickOrderTableComponent | entries | loading |
| CheckoutPaymentFormComponent | setAsDefaultField, paymentMethodsCount, paymentDetails | loading |
| AmendOrderActionsComponent | orderCode, amendOrderForm, forwardRoute | backRoute |
| CancelOrReturnItemsComponent | entries | isConfirmation |
| OrderGuestRegisterFormComponent | guid | email |
| OrderConsignedEntriesComponent | consignments, order | enableAddToCart, buyItAgainTranslation |
| OrderSubsequentDocumentListComponent | documents | selectedDocument |
| OrderSubsequentDocumentNodeComponent | documents, selectedDocument | depth |
| AccountSummaryDocumentFilterComponent | initialFilters | cxNgSelectA11yAriaControls, documentTypeOptions |
| CardComponent | i18nRoot, previous, showHint | subtitle |
| DeleteItemComponent | i18nRoot, additionalParam | key |
| DisableInfoComponent | i18nRoot, displayInfoConfig | displayCustomInfo |
| ToggleStatusComponent | i18nRoot, disabled | key |
| FormComponent | i18nRoot | animateBack, subtitle |
| ListComponent | hideAddButton | key |
| SubListComponent | routerKey | previous, key, showHint |
| UnitFormComponent | createChildUnit | i18nRoot |
| ConfiguratorGroupComponent | group, owner | isNavigationToGroupEnabled, isPricingAsync |
| ConfiguratorShowMoreComponent | text, attributeLabel, valueLabel, itemLabel | textSize, productName, tabIndex |
| ConfiguratorTextfieldAddToCartButtonComponent | configuration | productCode |
| ProductImageZoomThumbnailsComponent | activeThumb | thumbs$ |
| ProductImageZoomTriggerComponent | expandImage | galleryIndex |
| ProductVariantColorSelectorComponent | variants | product |
| ProductVariantSizeSelectorComponent | variants | product |
| StoreFinderListItemComponent | locationIndex | listOrderLabel, displayDistance, useClickEvent |
| StoreFinderListComponent | locations | useMylocation |
| StoreFinderStoreDescriptionComponent | location | disableMap |
| AddressFormComponent | cancelBtnLabel, setAsDefaultField, showTitleCode, showCancelBtn | addressData, actionBtnLabel, countries |
| AttributesDirective | cxAttributesNamePrefix | cxAttributes |
| OpfCheckoutPaymentsComponent | isPaymentInfoMessageEnabled, disabled, explicitTermsAndConditions, customPaymentTemplate, forceDefaultPaymentOptionInputSelection | isHeadingDisplayed, headingTranslationKey, isPaymentRenderBelow, elementsPerPage, onlyPaymentWrapperMode, showBeforePaymentOptionsOutlet, hideOnlyOnePaymentProviderLabel, forceRadioInputsView, renderPaymentWrapper, noRenderPaymentWrapperMessage |
| OpfCheckoutReviewCardComponent | editConfig | cardContent$ |
| OpfCheckoutReviewCartDetailsComponent | cart, entries | isAddressCardVisible |
| OpfCheckoutTermsAndConditionsAlertComponent | isVisible | isDismissible, isExplicit |
