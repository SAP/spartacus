/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

//
// Generated file, don't update manually.
// Regenerate with tools/breaking-changes/generate-signal-members.cjs.
// Public and protected members that changed from plain values to signals
// (input(), model() or signal queries) in 221121.24, including members
// inherited by exported subclasses.
//
import { SignalMemberClass } from '../signal-member-access';

export const GENERATED_SIGNAL_MEMBERS: SignalMemberClass[] = [
  {
    class: 'AsmBindCartComponent',
    importPath: '@spartacus/asm/components',
    members: [
      {
        name: 'bindToCartElemRef',
        kind: 'query',
      },
      {
        name: 'saveInactiveCartElemRef',
        kind: 'query',
      },
    ],
  },
  {
    class: 'AsmMainUiComponent',
    importPath: '@spartacus/asm/components',
    members: [
      {
        name: 'addNewCustomerLink',
        kind: 'query',
      },
      {
        name: 'element',
        kind: 'query',
      },
    ],
  },
  {
    class: 'CSAgentLoginFormComponent',
    importPath: '@spartacus/asm/components',
    members: [
      {
        name: 'csAgentTokenLoading',
        kind: 'input',
      },
    ],
  },
  {
    class: 'CustomerEmulationComponent',
    importPath: '@spartacus/asm/components',
    members: [
      {
        name: 'asmCustomer360LauncherElement',
        kind: 'query',
      },
    ],
  },
  {
    class: 'CustomerListComponent',
    importPath: '@spartacus/asm/components',
    members: [
      {
        name: 'addNewCustomerLink',
        kind: 'query',
      },
    ],
  },
  {
    class: 'CustomerSelectionComponent',
    importPath: '@spartacus/asm/components',
    members: [
      {
        name: 'createCustomerLink',
        kind: 'query',
      },
      {
        name: 'resultList',
        kind: 'query',
      },
      {
        name: 'searchOrder',
        kind: 'query',
      },
      {
        name: 'searchResultItems',
        kind: 'query',
      },
      {
        name: 'searchTerm',
        kind: 'query',
      },
    ],
  },
  {
    class: 'AsmCustomer360Component',
    importPath: '@spartacus/asm/customer-360/components',
    members: [
      {
        name: 'tabHeaderItems',
        kind: 'query',
      },
    ],
  },
  {
    class: 'AbstractOrderContextDirective',
    importPath: '@spartacus/cart/base/components',
    members: [
      {
        name: 'cxAbstractOrderContext',
        kind: 'input',
      },
    ],
  },
  {
    class: 'AppliedCouponsComponent',
    importPath: '@spartacus/cart/base/components',
    members: [
      {
        name: 'cartIsLoading',
        kind: 'input',
      },
      {
        name: 'isReadOnly',
        kind: 'input',
      },
    ],
  },
  {
    class: 'CartItemListComponent',
    importPath: '@spartacus/cart/base/components',
    members: [
      {
        name: 'hasHeader',
        kind: 'model',
      },
      {
        name: 'options',
        kind: 'model',
      },
      {
        name: 'promotionLocation',
        kind: 'model',
      },
      {
        name: 'readonly',
        kind: 'model',
      },
    ],
  },
  {
    class: 'CartItemListRowComponent',
    importPath: '@spartacus/cart/base/components',
    members: [
      {
        name: 'items',
        kind: 'input',
      },
      {
        name: 'quantityDisabled',
        kind: 'input',
      },
    ],
  },
  {
    class: 'ClearCartComponent',
    importPath: '@spartacus/cart/base/components',
    members: [
      {
        name: 'element',
        kind: 'query',
      },
    ],
  },
  {
    class: 'AddToCartComponent',
    importPath: '@spartacus/cart/base/components/add-to-cart',
    members: [
      {
        name: 'addToCartDialogTriggerEl',
        kind: 'query',
      },
      {
        name: 'options',
        kind: 'input',
      },
      {
        name: 'pickupStore',
        kind: 'model',
      },
      {
        name: 'savedCart',
        kind: 'input',
      },
      {
        name: 'showQuantity',
        kind: 'model',
      },
    ],
  },
  {
    class: 'ImportEntriesFormComponent',
    importPath: '@spartacus/cart/import-export/components',
    members: [
      {
        name: 'type',
        kind: 'input',
      },
    ],
  },
  {
    class: 'ImportEntriesSummaryComponent',
    importPath: '@spartacus/cart/import-export/components',
    members: [
      {
        name: 'type',
        kind: 'input',
      },
    ],
  },
  {
    class: 'ImportOrderEntriesComponent',
    importPath: '@spartacus/cart/import-export/components',
    members: [
      {
        name: 'element',
        kind: 'query',
      },
    ],
  },
  {
    class: 'ImportToNewSavedCartFormComponent',
    importPath: '@spartacus/cart/import-export/components',
    members: [
      {
        name: 'type',
        kind: 'input',
      },
    ],
  },
  {
    class: 'QuickOrderComponent',
    importPath: '@spartacus/cart/quick-order/components',
    members: [
      {
        name: 'quickOrderForm',
        kind: 'query',
      },
    ],
  },
  {
    class: 'QuickOrderFormComponent',
    importPath: '@spartacus/cart/quick-order/components',
    members: [
      {
        name: 'limit',
        kind: 'input',
      },
      {
        name: 'quickOrderInput',
        kind: 'query',
      },
    ],
  },
  {
    class: 'QuickOrderItemComponent',
    importPath: '@spartacus/cart/quick-order/components',
    members: [
      {
        name: 'loading',
        kind: 'input',
      },
    ],
  },
  {
    class: 'QuickOrderTableComponent',
    importPath: '@spartacus/cart/quick-order/components',
    members: [
      {
        name: 'loading',
        kind: 'input',
      },
    ],
  },
  {
    class: 'AddToSavedCartComponent',
    importPath: '@spartacus/cart/saved-cart/components',
    members: [
      {
        name: 'element',
        kind: 'query',
      },
    ],
  },
  {
    class: 'SavedCartDetailsActionComponent',
    importPath: '@spartacus/cart/saved-cart/components',
    members: [
      {
        name: 'element',
        kind: 'query',
      },
    ],
  },
  {
    class: 'SavedCartDetailsOverviewComponent',
    importPath: '@spartacus/cart/saved-cart/components',
    members: [
      {
        name: 'element',
        kind: 'query',
      },
    ],
  },
  {
    class: 'SavedCartListComponent',
    importPath: '@spartacus/cart/saved-cart/components',
    members: [
      {
        name: 'restoreButton',
        kind: 'query',
      },
    ],
  },
  {
    class: 'WishListItemComponent',
    importPath: '@spartacus/cart/wish-list/components',
    members: [
      {
        name: 'isLoading',
        kind: 'input',
      },
    ],
  },
  {
    class: 'AttributesDirective',
    importPath: '@spartacus/cds',
    members: [
      {
        name: 'cxAttributes',
        kind: 'input',
      },
    ],
  },
  {
    class: 'CheckoutPaymentFormComponent',
    importPath: '@spartacus/checkout/base/components',
    members: [
      {
        name: 'firstInvalidFieldFocus',
        kind: 'query',
      },
      {
        name: 'loading',
        kind: 'input',
      },
      {
        name: 'paymentDetails',
        kind: 'input',
      },
      {
        name: 'paymentMethodsCount',
        kind: 'input',
      },
      {
        name: 'setAsDefaultField',
        kind: 'input',
      },
    ],
  },
  {
    class: 'HttpErrorHandlerInterceptor',
    importPath: '@spartacus/core',
    members: [
      {
        name: 'userId',
        kind: 'query',
      },
    ],
  },
  {
    class: 'CpqQuoteHeadingComponent',
    importPath: '@spartacus/cpq-quote',
    members: [
      {
        name: 'quoteDiscountData',
        kind: 'input',
      },
    ],
  },
  {
    class: 'CpqQuoteHeadingComponent',
    importPath: '@spartacus/cpq-quote/cpq-quote-discount',
    members: [
      {
        name: 'quoteDiscountData',
        kind: 'input',
      },
    ],
  },
  {
    class: 'CustomerTicketingCloseComponent',
    importPath: '@spartacus/customer-ticketing/components',
    members: [
      {
        name: 'element',
        kind: 'query',
      },
    ],
  },
  {
    class: 'CustomerTicketingCreateComponent',
    importPath: '@spartacus/customer-ticketing/components',
    members: [
      {
        name: 'element',
        kind: 'query',
      },
    ],
  },
  {
    class: 'CustomerTicketingCreateDialogComponent',
    importPath: '@spartacus/customer-ticketing/components',
    members: [
      {
        name: 'selectedAssociatedObject',
        kind: 'input',
      },
      {
        name: 'selectedCategory',
        kind: 'input',
      },
    ],
  },
  {
    class: 'CustomerTicketingMessagesComponent',
    importPath: '@spartacus/customer-ticketing/components',
    members: [
      {
        name: 'messagingComponent',
        kind: 'query',
      },
    ],
  },
  {
    class: 'CustomerTicketingReopenComponent',
    importPath: '@spartacus/customer-ticketing/components',
    members: [
      {
        name: 'element',
        kind: 'query',
      },
    ],
  },
  {
    class: 'OpfB2bCheckoutPaymentTypeComponent',
    importPath: '@spartacus/opf/b2b-checkout/components',
    members: [
      {
        name: 'poNumberInputElement',
        kind: 'query',
      },
    ],
  },
  {
    class: 'OpfB2bCheckoutPlaceOrderComponent',
    importPath: '@spartacus/opf/b2b-checkout/components',
    members: [
      {
        name: 'isDisabled',
        kind: 'input',
      },
    ],
  },
  {
    class: 'OpfCheckoutPaymentsComponent',
    importPath: '@spartacus/opf/checkout/components',
    members: [
      {
        name: 'disabled',
        kind: 'input',
      },
      {
        name: 'elementsPerPage',
        kind: 'input',
      },
      {
        name: 'explicitTermsAndConditions',
        kind: 'input',
      },
      {
        name: 'forceDefaultPaymentOptionInputSelection',
        kind: 'input',
      },
      {
        name: 'forceRadioInputsView',
        kind: 'input',
      },
      {
        name: 'headingTranslationKey',
        kind: 'input',
      },
      {
        name: 'hideOnlyOnePaymentProviderLabel',
        kind: 'input',
      },
      {
        name: 'isHeadingDisplayed',
        kind: 'input',
      },
      {
        name: 'isPaymentInfoMessageEnabled',
        kind: 'input',
      },
      {
        name: 'isPaymentRenderBelow',
        kind: 'input',
      },
      {
        name: 'noRenderPaymentWrapperMessage',
        kind: 'input',
      },
      {
        name: 'onlyPaymentWrapperMode',
        kind: 'input',
      },
      {
        name: 'renderPaymentWrapper',
        kind: 'input',
      },
      {
        name: 'showBeforePaymentOptionsOutlet',
        kind: 'input',
      },
    ],
  },
  {
    class: 'OpfCheckoutReviewCardComponent',
    importPath: '@spartacus/opf/checkout/components',
    members: [
      {
        name: 'cardContent$',
        kind: 'input',
      },
    ],
  },
  {
    class: 'OpfCheckoutReviewCartDetailsComponent',
    importPath: '@spartacus/opf/checkout/components',
    members: [
      {
        name: 'cart',
        kind: 'input',
      },
      {
        name: 'entries',
        kind: 'input',
      },
      {
        name: 'isAddressCardVisible',
        kind: 'input',
      },
    ],
  },
  {
    class: 'OpfCheckoutTermsAndConditionsAlertComponent',
    importPath: '@spartacus/opf/checkout/components',
    members: [
      {
        name: 'isDismissible',
        kind: 'input',
      },
      {
        name: 'isExplicit',
        kind: 'input',
      },
      {
        name: 'isVisible',
        kind: 'model',
      },
    ],
  },
  {
    class: 'AmendOrderActionsComponent',
    importPath: '@spartacus/order/components',
    members: [
      {
        name: 'backRoute',
        kind: 'input',
      },
    ],
  },
  {
    class: 'CancelOrReturnItemsComponent',
    importPath: '@spartacus/order/components',
    members: [
      {
        name: 'isConfirmation',
        kind: 'input',
      },
    ],
  },
  {
    class: 'ConsignmentTrackingComponent',
    importPath: '@spartacus/order/components',
    members: [
      {
        name: 'consignment',
        kind: 'model',
      },
      {
        name: 'element',
        kind: 'query',
      },
    ],
  },
  {
    class: 'MyAccountV2ConsignmentEntriesComponent',
    importPath: '@spartacus/order/components',
    members: [
      {
        name: 'consignments',
        kind: 'input',
      },
      {
        name: 'orderCode',
        kind: 'input',
      },
    ],
  },
  {
    class: 'MyAccountV2ConsignmentTrackingComponent',
    importPath: '@spartacus/order/components',
    members: [
      {
        name: 'consignment',
        kind: 'model',
      },
      {
        name: 'element',
        kind: 'query',
      },
    ],
  },
  {
    class: 'MyAccountV2DownloadInvoicesComponent',
    importPath: '@spartacus/order/components',
    members: [
      {
        name: 'invoiceComponent',
        kind: 'query',
      },
    ],
  },
  {
    class: 'OrderAttachmentsComponent',
    importPath: '@spartacus/order/components',
    members: [
      {
        name: 'element',
        kind: 'query',
      },
    ],
  },
  {
    class: 'OrderAttachmentsDialogComponent',
    importPath: '@spartacus/order/components',
    members: [
      {
        name: 'attachmentsCount',
        kind: 'query',
      },
    ],
  },
  {
    class: 'OrderConfirmationShippingComponent',
    importPath: '@spartacus/order/components',
    members: [
      {
        name: 'showItemList',
        kind: 'model',
      },
    ],
  },
  {
    class: 'OrderConsignedEntriesComponent',
    importPath: '@spartacus/order/components',
    members: [
      {
        name: 'buyItAgainTranslation',
        kind: 'input',
      },
      {
        name: 'consignments',
        kind: 'input',
      },
      {
        name: 'enableAddToCart',
        kind: 'input',
      },
    ],
  },
  {
    class: 'OrderDetailReorderComponent',
    importPath: '@spartacus/order/components',
    members: [
      {
        name: 'element',
        kind: 'query',
      },
    ],
  },
  {
    class: 'OrderGuestRegisterFormComponent',
    importPath: '@spartacus/order/components',
    members: [
      {
        name: 'email',
        kind: 'input',
      },
    ],
  },
  {
    class: 'ReplenishmentOrderCancellationComponent',
    importPath: '@spartacus/order/components',
    members: [
      {
        name: 'element',
        kind: 'query',
      },
    ],
  },
  {
    class: 'ReplenishmentOrderHistoryComponent',
    importPath: '@spartacus/order/components',
    members: [
      {
        name: 'element',
        kind: 'query',
      },
    ],
  },
  {
    class: 'OrderDocumentFlowComponent',
    importPath: '@spartacus/order/document-flow/components',
    members: [
      {
        name: 'element',
        kind: 'query',
      },
    ],
  },
  {
    class: 'OrderDocumentFlowDialogComponent',
    importPath: '@spartacus/order/document-flow/components',
    members: [
      {
        name: 'scrollContainerRef',
        kind: 'query',
      },
    ],
  },
  {
    class: 'OrderDocumentOrderEntryListComponent',
    importPath: '@spartacus/order/document-flow/components',
    members: [
      {
        name: 'entries',
        kind: 'input',
      },
    ],
  },
  {
    class: 'OrderSubsequentDocumentListComponent',
    importPath: '@spartacus/order/document-flow/components',
    members: [
      {
        name: 'selectedDocument',
        kind: 'input',
      },
    ],
  },
  {
    class: 'OrderSubsequentDocumentNodeComponent',
    importPath: '@spartacus/order/document-flow/components',
    members: [
      {
        name: 'depth',
        kind: 'input',
      },
      {
        name: 'documents',
        kind: 'input',
      },
      {
        name: 'selectedDocument',
        kind: 'input',
      },
    ],
  },
  {
    class: 'AccountSummaryDocumentFilterComponent',
    importPath: '@spartacus/organization/account-summary/components',
    members: [
      {
        name: 'cxNgSelectA11yAriaControls',
        kind: 'input',
      },
      {
        name: 'documentTypeOptions',
        kind: 'input',
      },
    ],
  },
  {
    class: 'ActiveLinkCellComponent',
    importPath: '@spartacus/organization/administration/components',
    members: [
      {
        name: 'initialContext',
        kind: 'query',
      },
    ],
  },
  {
    class: 'AmountCellComponent',
    importPath: '@spartacus/organization/administration/components',
    members: [
      {
        name: 'initialContext',
        kind: 'query',
      },
    ],
  },
  {
    class: 'AssignCellComponent',
    importPath: '@spartacus/organization/administration/components',
    members: [
      {
        name: 'initialContext',
        kind: 'query',
      },
    ],
  },
  {
    class: 'BudgetDetailsCellComponent',
    importPath: '@spartacus/organization/administration/components',
    members: [
      {
        name: 'initialContext',
        kind: 'query',
      },
    ],
  },
  {
    class: 'CardComponent',
    importPath: '@spartacus/organization/administration/components',
    members: [
      {
        name: 'i18nRoot',
        kind: 'input',
      },
      {
        name: 'showHint',
        kind: 'input',
      },
      {
        name: 'subtitle',
        kind: 'input',
      },
      {
        name: 'view',
        kind: 'query',
      },
    ],
  },
  {
    class: 'CellComponent',
    importPath: '@spartacus/organization/administration/components',
    members: [
      {
        name: 'initialContext',
        kind: 'query',
      },
    ],
  },
  {
    class: 'CostCenterDetailsCellComponent',
    importPath: '@spartacus/organization/administration/components',
    members: [
      {
        name: 'initialContext',
        kind: 'query',
      },
    ],
  },
  {
    class: 'DateRangeCellComponent',
    importPath: '@spartacus/organization/administration/components',
    members: [
      {
        name: 'initialContext',
        kind: 'query',
      },
    ],
  },
  {
    class: 'DeleteItemComponent',
    importPath: '@spartacus/organization/administration/components',
    members: [
      {
        name: 'additionalParam',
        kind: 'input',
      },
      {
        name: 'i18nRoot',
        kind: 'input',
      },
      {
        name: 'key',
        kind: 'input',
      },
    ],
  },
  {
    class: 'DisableInfoComponent',
    importPath: '@spartacus/organization/administration/components',
    members: [
      {
        name: 'displayCustomInfo',
        kind: 'input',
      },
      {
        name: 'displayInfoConfig',
        kind: 'model',
      },
      {
        name: 'i18nRoot',
        kind: 'input',
      },
    ],
  },
  {
    class: 'FormComponent',
    importPath: '@spartacus/organization/administration/components',
    members: [
      {
        name: 'animateBack',
        kind: 'input',
      },
      {
        name: 'i18nRoot',
        kind: 'input',
      },
      {
        name: 'subtitle',
        kind: 'input',
      },
    ],
  },
  {
    class: 'LimitCellComponent',
    importPath: '@spartacus/organization/administration/components',
    members: [
      {
        name: 'initialContext',
        kind: 'query',
      },
    ],
  },
  {
    class: 'LinkCellComponent',
    importPath: '@spartacus/organization/administration/components',
    members: [
      {
        name: 'initialContext',
        kind: 'query',
      },
    ],
  },
  {
    class: 'ListComponent',
    importPath: '@spartacus/organization/administration/components',
    members: [
      {
        name: 'hideAddButton',
        kind: 'input',
      },
      {
        name: 'key',
        kind: 'input',
      },
    ],
  },
  {
    class: 'MessageComponent',
    importPath: '@spartacus/organization/administration/components',
    members: [
      {
        name: 'vcr',
        kind: 'query',
      },
    ],
  },
  {
    class: 'PermissionDetailsCellComponent',
    importPath: '@spartacus/organization/administration/components',
    members: [
      {
        name: 'initialContext',
        kind: 'query',
      },
    ],
  },
  {
    class: 'RolesCellComponent',
    importPath: '@spartacus/organization/administration/components',
    members: [
      {
        name: 'initialContext',
        kind: 'query',
      },
    ],
  },
  {
    class: 'StatusCellComponent',
    importPath: '@spartacus/organization/administration/components',
    members: [
      {
        name: 'initialContext',
        kind: 'query',
      },
    ],
  },
  {
    class: 'SubListComponent',
    importPath: '@spartacus/organization/administration/components',
    members: [
      {
        name: 'hideAddButton',
        kind: 'input',
      },
      {
        name: 'key',
        kind: 'input',
      },
      {
        name: 'messageService',
        kind: 'query',
      },
      {
        name: 'previous',
        kind: 'input',
      },
      {
        name: 'showHint',
        kind: 'input',
      },
    ],
  },
  {
    class: 'ToggleLinkCellComponent',
    importPath: '@spartacus/organization/administration/components',
    members: [
      {
        name: 'initialContext',
        kind: 'query',
      },
    ],
  },
  {
    class: 'ToggleStatusComponent',
    importPath: '@spartacus/organization/administration/components',
    members: [
      {
        name: 'disabled',
        kind: 'input',
      },
      {
        name: 'i18nRoot',
        kind: 'input',
      },
      {
        name: 'key',
        kind: 'input',
      },
    ],
  },
  {
    class: 'UnitCellComponent',
    importPath: '@spartacus/organization/administration/components',
    members: [
      {
        name: 'initialContext',
        kind: 'query',
      },
    ],
  },
  {
    class: 'UnitDetailsCellComponent',
    importPath: '@spartacus/organization/administration/components',
    members: [
      {
        name: 'initialContext',
        kind: 'query',
      },
    ],
  },
  {
    class: 'UnitFormComponent',
    importPath: '@spartacus/organization/administration/components',
    members: [
      {
        name: 'createChildUnit',
        kind: 'input',
      },
      {
        name: 'i18nRoot',
        kind: 'input',
      },
    ],
  },
  {
    class: 'UnitUserRolesCellComponent',
    importPath: '@spartacus/organization/administration/components',
    members: [
      {
        name: 'initialContext',
        kind: 'query',
      },
    ],
  },
  {
    class: 'UnitUserRolesFormComponent',
    importPath: '@spartacus/organization/administration/components',
    members: [
      {
        name: 'messageService',
        kind: 'query',
      },
    ],
  },
  {
    class: 'UserDetailsCellComponent',
    importPath: '@spartacus/organization/administration/components',
    members: [
      {
        name: 'initialContext',
        kind: 'query',
      },
    ],
  },
  {
    class: 'UserGroupDetailsCellComponent',
    importPath: '@spartacus/organization/administration/components',
    members: [
      {
        name: 'initialContext',
        kind: 'query',
      },
    ],
  },
  {
    class: 'RegisterVerificationTokenFormComponent',
    importPath: '@spartacus/organization/user-registration/components',
    members: [
      {
        name: 'element',
        kind: 'query',
      },
      {
        name: 'resendLink',
        kind: 'query',
      },
    ],
  },
  {
    class: 'PickupInfoComponent',
    importPath: '@spartacus/pickup-in-store/components',
    members: [
      {
        name: 'storeDetails',
        kind: 'input',
      },
    ],
  },
  {
    class: 'PickupInStoreOrderConsignmentContainerComponent',
    importPath: '@spartacus/pickup-in-store/components',
    members: [
      {
        name: 'pointOfService$',
        kind: 'model',
      },
    ],
  },
  {
    class: 'PickUpItemsDetailsComponent',
    importPath: '@spartacus/pickup-in-store/components',
    members: [
      {
        name: 'itemsDetails',
        kind: 'model',
      },
      {
        name: 'showEdit',
        kind: 'model',
      },
    ],
  },
  {
    class: 'PickupOptionsComponent',
    importPath: '@spartacus/pickup-in-store/components',
    members: [
      {
        name: 'deliveryTabPanel',
        kind: 'query',
      },
      {
        name: 'disableControls',
        kind: 'input',
      },
      {
        name: 'pickupTabPanel',
        kind: 'query',
      },
      {
        name: 'selectedOption',
        kind: 'input',
      },
      {
        name: 'tabComponent',
        kind: 'query',
      },
      {
        name: 'triggerElement',
        kind: 'query',
      },
    ],
  },
  {
    class: 'StoreComponent',
    importPath: '@spartacus/pickup-in-store/components',
    members: [
      {
        name: 'storeDetails',
        kind: 'input',
      },
    ],
  },
  {
    class: 'StoreScheduleComponent',
    importPath: '@spartacus/pickup-in-store/components',
    members: [
      {
        name: 'storeDetails',
        kind: 'input',
      },
    ],
  },
  {
    class: 'StoreSearchComponent',
    importPath: '@spartacus/pickup-in-store/components',
    members: [
      {
        name: 'hideOutOfStock',
        kind: 'input',
      },
    ],
  },
  {
    class: 'ConfiguratorCartEntryBundleInfoComponent',
    importPath: '@spartacus/product-configurator/common',
    members: [
      {
        name: 'toggleItemsButton',
        kind: 'query',
      },
    ],
  },
  {
    class: 'ConfiguratorAttributeCompositionDirective',
    importPath: '@spartacus/product-configurator/rulebased',
    members: [
      {
        name: 'context',
        kind: 'input',
      },
    ],
  },
  {
    class: 'ConfiguratorAttributeContainerComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    members: [
      {
        name: 'availableProductsSearchInput',
        kind: 'query',
      },
    ],
  },
  {
    class: 'ConfiguratorAttributeProductCardComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    members: [
      {
        name: 'actionsMenu',
        kind: 'query',
      },
    ],
  },
  {
    class: 'ConfiguratorGroupComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    members: [
      {
        name: 'isNavigationToGroupEnabled',
        kind: 'input',
      },
      {
        name: 'isPricingAsync',
        kind: 'input',
      },
    ],
  },
  {
    class: 'ConfiguratorGroupMenuComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    members: [
      {
        name: 'groups',
        kind: 'query',
      },
    ],
  },
  {
    class: 'ConfiguratorMessageComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    members: [
      {
        name: 'iconType',
        kind: 'input',
      },
      {
        name: 'idPrefix',
        kind: 'input',
      },
      {
        name: 'messageClass',
        kind: 'input',
      },
      {
        name: 'messages',
        kind: 'input',
      },
      {
        name: 'role',
        kind: 'input',
      },
      {
        name: 'showIcon',
        kind: 'input',
      },
    ],
  },
  {
    class: 'ConfiguratorOverviewFilterButtonComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    members: [
      {
        name: 'filterButton',
        kind: 'query',
      },
    ],
  },
  {
    class: 'ConfiguratorOverviewFilterComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    members: [
      {
        name: 'showFilterBar',
        kind: 'input',
      },
    ],
  },
  {
    class: 'ConfiguratorOverviewSidebarComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    members: [
      {
        name: 'filterTab',
        kind: 'query',
      },
      {
        name: 'menuTab',
        kind: 'query',
      },
    ],
  },
  {
    class: 'ConfiguratorShowMoreComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    members: [
      {
        name: 'attributeLabel',
        kind: 'input',
      },
      {
        name: 'itemLabel',
        kind: 'input',
      },
      {
        name: 'productName',
        kind: 'input',
      },
      {
        name: 'tabIndex',
        kind: 'input',
      },
      {
        name: 'text',
        kind: 'input',
      },
      {
        name: 'textSize',
        kind: 'input',
      },
      {
        name: 'valueLabel',
        kind: 'input',
      },
    ],
  },
  {
    class: 'ConfiguratorTabBarComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    members: [
      {
        name: 'configTab',
        kind: 'query',
      },
      {
        name: 'overviewTab',
        kind: 'query',
      },
    ],
  },
  {
    class: 'ConfiguratorTextfieldAddToCartButtonComponent',
    importPath: '@spartacus/product-configurator/textfield',
    members: [
      {
        name: 'productCode',
        kind: 'input',
      },
    ],
  },
  {
    class: 'ProductImageZoomDialogComponent',
    importPath: '@spartacus/product/image-zoom/components',
    members: [
      {
        name: 'galleryIndex',
        kind: 'model',
      },
    ],
  },
  {
    class: 'ProductImageZoomThumbnailsComponent',
    importPath: '@spartacus/product/image-zoom/components',
    members: [
      {
        name: 'thumbs$',
        kind: 'input',
      },
    ],
  },
  {
    class: 'ProductImageZoomTriggerComponent',
    importPath: '@spartacus/product/image-zoom/components',
    members: [
      {
        name: 'expandButton',
        kind: 'query',
      },
      {
        name: 'galleryIndex',
        kind: 'input',
      },
    ],
  },
  {
    class: 'ProductImageZoomViewComponent',
    importPath: '@spartacus/product/image-zoom/components',
    members: [
      {
        name: 'galleryIndex',
        kind: 'input',
      },
      {
        name: 'zoomedImage',
        kind: 'query',
      },
    ],
  },
  {
    class: 'ProductVariantColorSelectorComponent',
    importPath: '@spartacus/product/variants/components',
    members: [
      {
        name: 'product',
        kind: 'input',
      },
      {
        name: 'variants',
        kind: 'input',
      },
    ],
  },
  {
    class: 'ProductVariantSizeSelectorComponent',
    importPath: '@spartacus/product/variants/components',
    members: [
      {
        name: 'product',
        kind: 'input',
      },
      {
        name: 'variants',
        kind: 'input',
      },
    ],
  },
  {
    class: 'ProductVariantStyleIconsComponent',
    importPath: '@spartacus/product/variants/root',
    members: [
      {
        name: 'variants',
        kind: 'model',
      },
    ],
  },
  {
    class: 'PunchoutButtonsComponent',
    importPath: '@spartacus/punchout/components',
    members: [
      {
        name: 'removeCancelButton',
        kind: 'input',
      },
    ],
  },
  {
    class: 'QuoteCommentsComponent',
    importPath: '@spartacus/quote/components',
    members: [
      {
        name: 'commentsComponent',
        kind: 'query',
      },
    ],
  },
  {
    class: 'QuoteSummaryActionsComponent',
    importPath: '@spartacus/quote/components',
    members: [
      {
        name: 'element',
        kind: 'query',
      },
    ],
  },
  {
    class: 'QuoteSummarySellerEditComponent',
    importPath: '@spartacus/quote/components',
    members: [
      {
        name: 'element',
        kind: 'query',
      },
    ],
  },
  {
    class: 'ScheduleComponent',
    importPath: '@spartacus/storefinder/components',
    members: [
      {
        name: 'location',
        kind: 'input',
      },
    ],
  },
  {
    class: 'StoreFinderListComponent',
    importPath: '@spartacus/storefinder/components',
    members: [
      {
        name: 'backButton',
        kind: 'query',
      },
      {
        name: 'storeMap',
        kind: 'query',
      },
      {
        name: 'useMylocation',
        kind: 'input',
      },
    ],
  },
  {
    class: 'StoreFinderListItemComponent',
    importPath: '@spartacus/storefinder/components',
    members: [
      {
        name: 'displayDistance',
        kind: 'input',
      },
      {
        name: 'listOrderLabel',
        kind: 'input',
      },
      {
        name: 'locationIndex',
        kind: 'input',
      },
      {
        name: 'useClickEvent',
        kind: 'input',
      },
    ],
  },
  {
    class: 'StoreFinderMapComponent',
    importPath: '@spartacus/storefinder/components',
    members: [
      {
        name: 'locations',
        kind: 'input',
      },
    ],
  },
  {
    class: 'StoreFinderPaginationDetailsComponent',
    importPath: '@spartacus/storefinder/components',
    members: [
      {
        name: 'pagination',
        kind: 'input',
      },
    ],
  },
  {
    class: 'StoreFinderStoreComponent',
    importPath: '@spartacus/storefinder/components',
    members: [
      {
        name: 'disableMap',
        kind: 'input',
      },
      {
        name: 'location',
        kind: 'input',
      },
    ],
  },
  {
    class: 'StoreFinderStoreDescriptionComponent',
    importPath: '@spartacus/storefinder/components',
    members: [
      {
        name: 'disableMap',
        kind: 'input',
      },
    ],
  },
  {
    class: 'ActiveFacetsComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'closeIcon',
        kind: 'input',
      },
    ],
  },
  {
    class: 'AnonymousConsentOpenDialogComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'openElement',
        kind: 'query',
      },
    ],
  },
  {
    class: 'AtMessageDirective',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'cxAtMessage',
        kind: 'input',
      },
    ],
  },
  {
    class: 'CaptchaComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'captchaRef',
        kind: 'query',
      },
    ],
  },
  {
    class: 'CardComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'editMode',
        kind: 'model',
      },
      {
        name: 'isDefault',
        kind: 'model',
      },
      {
        name: 'role',
        kind: 'input',
      },
    ],
  },
  {
    class: 'CarouselComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'hideIndicators',
        kind: 'input',
      },
      {
        name: 'indicatorIcon',
        kind: 'input',
      },
      {
        name: 'itemWidth',
        kind: 'input',
      },
      {
        name: 'nextIcon',
        kind: 'input',
      },
      {
        name: 'previousIcon',
        kind: 'input',
      },
      {
        name: 'template',
        kind: 'input',
      },
      {
        name: 'trackByFn',
        kind: 'input',
      },
    ],
  },
  {
    class: 'CarouselScrollingComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'nextIcon',
        kind: 'input',
      },
      {
        name: 'previousIcon',
        kind: 'input',
      },
      {
        name: 'template',
        kind: 'input',
      },
      {
        name: 'trackByFn',
        kind: 'input',
      },
    ],
  },
  {
    class: 'ConsentManagementFormComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'checkboxInput',
        kind: 'query',
      },
      {
        name: 'consent',
        kind: 'input',
      },
      {
        name: 'disabled',
        kind: 'input',
      },
      {
        name: 'requiredConsents',
        kind: 'input',
      },
      {
        name: 'showMandatory',
        kind: 'input',
      },
    ],
  },
  {
    class: 'CouponCardComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'coupon',
        kind: 'input',
      },
      {
        name: 'couponSubscriptionLoading$',
        kind: 'input',
      },
      {
        name: 'element',
        kind: 'query',
      },
    ],
  },
  {
    class: 'CxRovingTabindexDirective',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'cxRovingTabindexActivate',
        kind: 'input',
      },
      {
        name: 'cxRovingTabindexAxis',
        kind: 'input',
      },
      {
        name: 'cxRovingTabindexForwardSecondaryAxis',
        kind: 'input',
      },
      {
        name: 'itemSelector',
        kind: 'input',
      },
    ],
  },
  {
    class: 'DatePickerComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'label',
        kind: 'input',
      },
      {
        name: 'required',
        kind: 'input',
      },
    ],
  },
  {
    class: 'DomChangeDirective',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'cxDomChangeTargetSelector',
        kind: 'input',
      },
    ],
  },
  {
    class: 'FacetComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'collapseIcon',
        kind: 'input',
      },
      {
        name: 'expandIcon',
        kind: 'input',
      },
      {
        name: 'keyboardFocus',
        kind: 'query',
      },
    ],
  },
  {
    class: 'FileUploadComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'accept',
        kind: 'input',
      },
      {
        name: 'multiple',
        kind: 'input',
      },
    ],
  },
  {
    class: 'FocusDirective',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'tabindex',
        kind: 'model',
      },
    ],
  },
  {
    class: 'FormErrorsComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'fallbackPrefix',
        kind: 'input',
      },
      {
        name: 'prefix',
        kind: 'input',
      },
      {
        name: 'translationParams',
        kind: 'input',
      },
    ],
  },
  {
    class: 'FormRequiredAsterisksComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'titleTranslation',
        kind: 'input',
      },
    ],
  },
  {
    class: 'FormRequiredLegendComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'formLegendTranslation',
        kind: 'input',
      },
    ],
  },
  {
    class: 'GenericLinkComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'id',
        kind: 'input',
      },
      {
        name: 'tabindex',
        kind: 'input',
      },
      {
        name: 'target',
        kind: 'input',
      },
      {
        name: 'title',
        kind: 'input',
      },
    ],
  },
  {
    class: 'HorizontalScrollingPositionDirective',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'scrollingArea',
        kind: 'input',
      },
      {
        name: 'scrollingAreaEnd',
        kind: 'input',
      },
      {
        name: 'scrollingAreaStart',
        kind: 'input',
      },
    ],
  },
  {
    class: 'ItemCounterComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'readonly',
        kind: 'input',
      },
      {
        name: 'step',
        kind: 'input',
      },
    ],
  },
  {
    class: 'MediaComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'alt',
        kind: 'input',
      },
      {
        name: 'container',
        kind: 'input',
      },
      {
        name: 'elementType',
        kind: 'input',
      },
      {
        name: 'fetchPriority',
        kind: 'input',
      },
      {
        name: 'format',
        kind: 'input',
      },
      {
        name: 'loading',
        kind: 'input',
      },
      {
        name: 'role',
        kind: 'input',
      },
      {
        name: 'sizesForImgElement',
        kind: 'input',
      },
    ],
  },
  {
    class: 'MessageComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'actionButtonMessage',
        kind: 'input',
      },
      {
        name: 'isVisibleCloseButton',
        kind: 'input',
      },
      {
        name: 'messageContainer',
        kind: 'query',
      },
      {
        name: 'showBody',
        kind: 'model',
      },
      {
        name: 'text',
        kind: 'input',
      },
      {
        name: 'type',
        kind: 'input',
      },
    ],
  },
  {
    class: 'MessagingComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'messageEvents$',
        kind: 'input',
      },
      {
        name: 'scrollToInput',
        kind: 'input',
      },
    ],
  },
  {
    class: 'MockIconComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'cxIcon',
        kind: 'input',
      },
      {
        name: 'type',
        kind: 'input',
      },
    ],
  },
  {
    class: 'MockKeyboardFocusDirective',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'config',
        kind: 'input',
      },
    ],
  },
  {
    class: 'MyAccountV2ConsentManagementFormComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'checkboxInput',
        kind: 'query',
      },
      {
        name: 'consent',
        kind: 'input',
      },
      {
        name: 'disabled',
        kind: 'input',
      },
      {
        name: 'requiredConsents',
        kind: 'input',
      },
      {
        name: 'showMandatory',
        kind: 'input',
      },
    ],
  },
  {
    class: 'NavigationUIComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'flyout',
        kind: 'input',
      },
      {
        name: 'focusableNodeTitles',
        kind: 'input',
      },
      {
        name: 'isOpen',
        kind: 'model',
      },
      {
        name: 'navAriaLabel',
        kind: 'input',
      },
      {
        name: 'resetMenuOnClose',
        kind: 'input',
      },
    ],
  },
  {
    class: 'NgSelectA11yDirective',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'cxNgSelectA11y',
        kind: 'input',
      },
    ],
  },
  {
    class: 'OutletDirective',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'cxComponentRef',
        kind: 'input',
      },
      {
        name: 'cxOutlet',
        kind: 'input',
      },
      {
        name: 'cxOutletContext',
        kind: 'input',
      },
      {
        name: 'cxOutletDefer',
        kind: 'input',
      },
    ],
  },
  {
    class: 'OutletRefDirective',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'cxOutletPos',
        kind: 'input',
      },
      {
        name: 'cxOutletRef',
        kind: 'input',
      },
    ],
  },
  {
    class: 'PageSlotComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'hasComponents',
        kind: 'model',
      },
      {
        name: 'isPageFold',
        kind: 'input',
      },
    ],
  },
  {
    class: 'PaginationComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'defaultPage',
        kind: 'input',
      },
      {
        name: 'pageRoute',
        kind: 'input',
      },
      {
        name: 'paginationID',
        kind: 'input',
      },
    ],
  },
  {
    class: 'PopoverDirective',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'cxPopover',
        kind: 'input',
      },
      {
        name: 'cxPopoverOptions',
        kind: 'input',
      },
    ],
  },
  {
    class: 'ProductFacetNavigationComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'trigger',
        kind: 'query',
      },
    ],
  },
  {
    class: 'ProductGridItemComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'itemIndex',
        kind: 'input',
      },
    ],
  },
  {
    class: 'ProductListItemComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'itemIndex',
        kind: 'input',
      },
    ],
  },
  {
    class: 'ProductReviewsComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'maxLengthReviewComment',
        kind: 'input',
      },
      {
        name: 'maxLengthReviewerName',
        kind: 'input',
      },
      {
        name: 'maxLengthReviewTitle',
        kind: 'input',
      },
      {
        name: 'reviewItems',
        kind: 'query',
      },
      {
        name: 'showMoreLessButton',
        kind: 'query',
      },
      {
        name: 'titleInput',
        kind: 'query',
      },
      {
        name: 'writeReviewButton',
        kind: 'query',
      },
    ],
  },
  {
    class: 'ProductViewComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'mode',
        kind: 'input',
      },
    ],
  },
  {
    class: 'ProgressButtonComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'ariaLabel',
        kind: 'input',
      },
      {
        name: 'class',
        kind: 'input',
      },
      {
        name: 'disabled',
        kind: 'input',
      },
      {
        name: 'loading',
        kind: 'input',
      },
    ],
  },
  {
    class: 'ProvideLcpPresenceDirective',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'cxProvideLcpPresence',
        kind: 'input',
      },
    ],
  },
  {
    class: 'ReadMoreComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'maxLength',
        kind: 'input',
      },
      {
        name: 'readLessI18nKey',
        kind: 'input',
      },
      {
        name: 'readMoreI18nKey',
        kind: 'input',
      },
      {
        name: 'text',
        kind: 'input',
      },
    ],
  },
  {
    class: 'SearchBoxComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'searchButton',
        kind: 'query',
      },
    ],
  },
  {
    class: 'SiteContextSelectorComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'context',
        kind: 'input',
      },
    ],
  },
  {
    class: 'SkipFocusDirective',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'config',
        kind: 'input',
      },
    ],
  },
  {
    class: 'SkipLinkDirective',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'cxSkipLink',
        kind: 'input',
      },
    ],
  },
  {
    class: 'SortingComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'ariaControls',
        kind: 'input',
      },
      {
        name: 'ariaLabel',
        kind: 'input',
      },
      {
        name: 'ngSelectComponent',
        kind: 'query',
      },
      {
        name: 'placeholder',
        kind: 'input',
      },
    ],
  },
  {
    class: 'StarRatingComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'disabled',
        kind: 'input',
      },
      {
        name: 'rating',
        kind: 'model',
      },
    ],
  },
  {
    class: 'StockNotificationComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'element',
        kind: 'query',
      },
    ],
  },
  {
    class: 'StorefrontComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'child',
        kind: 'query',
      },
    ],
  },
  {
    class: 'TabComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'config',
        kind: 'input',
      },
      {
        name: 'disabled',
        kind: 'input',
      },
      {
        name: 'tabHeaders',
        kind: 'query',
      },
      {
        name: 'tabs',
        kind: 'model',
      },
      {
        name: 'tabs$',
        kind: 'input',
      },
    ],
  },
  {
    class: 'TableDataCellComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'outletContext',
        kind: 'query',
      },
    ],
  },
  {
    class: 'TableHeaderCellComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'outletContext',
        kind: 'query',
      },
    ],
  },
  {
    class: 'TabPanelComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'mode',
        kind: 'input',
      },
    ],
  },
  {
    class: 'TruncateTextPopoverComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'customClass',
        kind: 'input',
      },
    ],
  },
  {
    class: 'ViewComponent',
    importPath: '@spartacus/storefront',
    members: [
      {
        name: 'position',
        kind: 'model',
      },
      {
        name: 'viewTitle',
        kind: 'input',
      },
    ],
  },
  {
    class: 'SubscriptionActionsModalComponent',
    importPath: '@spartacus/subscription-billing/components',
    members: [
      {
        name: 'mode',
        kind: 'query',
      },
      {
        name: 'subscriptionCode',
        kind: 'query',
      },
      {
        name: 'subscriptionDetailSignal',
        kind: 'query',
      },
    ],
  },
  {
    class: 'SubscriptionListComponent',
    importPath: '@spartacus/subscription-billing/components',
    members: [
      {
        name: 'subscriptions',
        kind: 'query',
      },
    ],
  },
  {
    class: 'SubscriptionProductPriceComponent',
    importPath: '@spartacus/subscription-billing/components',
    members: [
      {
        name: 'productCode',
        kind: 'input',
      },
    ],
  },
  {
    class: 'SubscriptionProductUsageChargeComponent',
    importPath: '@spartacus/subscription-billing/components',
    members: [
      {
        name: 'product',
        kind: 'input',
      },
    ],
  },
  {
    class: 'SubscriptionCartPriceBodyComponent',
    importPath: '@spartacus/subscription-billing/root',
    members: [
      {
        name: 'item',
        kind: 'query',
      },
      {
        name: 'outletData',
        kind: 'query',
      },
      {
        name: 'parent',
        kind: 'query',
      },
      {
        name: 'subscriptionItemExists',
        kind: 'query',
      },
    ],
  },
  {
    class: 'SubscriptionCartPriceHeadingComponent',
    importPath: '@spartacus/subscription-billing/root',
    members: [
      {
        name: 'cartItems',
        kind: 'query',
      },
      {
        name: 'subscriptionItem',
        kind: 'query',
      },
    ],
  },
  {
    class: 'LoginFormComponent',
    importPath: '@spartacus/user/account/components',
    members: [
      {
        name: 'loginForm',
        kind: 'query',
      },
    ],
  },
  {
    class: 'VerificationTokenFormComponent',
    importPath: '@spartacus/user/account/components',
    members: [
      {
        name: 'element',
        kind: 'query',
      },
      {
        name: 'resendLink',
        kind: 'query',
      },
      {
        name: 'verificationTokenForm',
        kind: 'query',
      },
    ],
  },
  {
    class: 'AddressFormComponent',
    importPath: '@spartacus/user/profile/components',
    members: [
      {
        name: 'actionBtnLabel',
        kind: 'input',
      },
      {
        name: 'addressData',
        kind: 'input',
      },
      {
        name: 'cancelBtnLabel',
        kind: 'input',
      },
      {
        name: 'countries',
        kind: 'input',
      },
      {
        name: 'element',
        kind: 'query',
      },
      {
        name: 'firstInvalidFieldFocus',
        kind: 'query',
      },
      {
        name: 'setAsDefaultField',
        kind: 'input',
      },
      {
        name: 'showCancelBtn',
        kind: 'input',
      },
      {
        name: 'showTitleCode',
        kind: 'input',
      },
    ],
  },
  {
    class: 'CloseAccountComponent',
    importPath: '@spartacus/user/profile/components',
    members: [
      {
        name: 'element',
        kind: 'query',
      },
    ],
  },
  {
    class: 'RegistrationVerificationTokenFormComponent',
    importPath: '@spartacus/user/profile/components',
    members: [
      {
        name: 'element',
        kind: 'query',
      },
      {
        name: 'resendLink',
        kind: 'query',
      },
    ],
  },
];
