/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

//
// Generated file, don't update manually.
// Angular 22: services/components moved from constructor DI to inject().
// For customers extending these classes, ng update strips the now-invalid
// super() arguments (and matching constructor params) automatically.
//
import { ConstructorDeprecation } from '../../../../shared/utils/file-utils';

export const GENERATED_CONSTRUCTOR_MIGRATIONS: ConstructorDeprecation[] = [
  {
    class: 'AbstractStoreItemComponent',
    importPath: '@spartacus/storefinder/components',
    deprecatedParams: [
      {
        className: 'StoreFinderService',
        importPath: '@spartacus/storefinder/core',
      },
    ],
    removeParams: [
      {
        className: 'StoreFinderService',
        importPath: '@spartacus/storefinder/core',
      },
    ],
  },
  {
    class: 'AccountSummaryConnector',
    importPath: '@spartacus/organization/account-summary/core',
    deprecatedParams: [
      {
        className: 'AccountSummaryAdapter',
        importPath: '@spartacus/organization/account-summary/core',
      },
    ],
    removeParams: [
      {
        className: 'AccountSummaryAdapter',
        importPath: '@spartacus/organization/account-summary/core',
      },
    ],
  },
  {
    class: 'AccountSummaryDocumentComponent',
    importPath: '@spartacus/organization/account-summary/components',
    deprecatedParams: [
      {
        className: 'AccountSummaryFacade',
        importPath: '@spartacus/organization/account-summary/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'FileDownloadService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'AccountSummaryFacade',
        importPath: '@spartacus/organization/account-summary/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'FileDownloadService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AccountSummaryDocumentFilterComponent',
    importPath: '@spartacus/organization/account-summary/components',
    deprecatedParams: [
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'FormBuilder',
        importPath: '@angular/forms',
      },
    ],
    removeParams: [
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'FormBuilder',
        importPath: '@angular/forms',
      },
    ],
  },
  {
    class: 'AccountSummaryHeaderComponent',
    importPath: '@spartacus/organization/account-summary/components',
    deprecatedParams: [
      {
        className: 'AccountSummaryFacade',
        importPath: '@spartacus/organization/account-summary/root',
      },
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'AccountSummaryFacade',
        importPath: '@spartacus/organization/account-summary/root',
      },
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AccountSummaryItemService',
    importPath: '@spartacus/organization/account-summary/components',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AccountSummaryPageMetaResolver',
    importPath: '@spartacus/organization/account-summary/core',
    deprecatedParams: [
      {
        className: 'ContentPageMetaResolver',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ContentPageMetaResolver',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AccountSummaryService',
    importPath: '@spartacus/organization/account-summary/core',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AccountSummaryConnector',
        importPath: '@spartacus/organization/account-summary/core',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AccountSummaryConnector',
        importPath: '@spartacus/organization/account-summary/core',
      },
    ],
  },
  {
    class: 'ActivatedRoutesService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'Router',
        importPath: '@angular/router',
      },
    ],
    removeParams: [
      {
        className: 'Router',
        importPath: '@angular/router',
      },
    ],
  },
  {
    class: 'ActiveCartOrderEntriesContext',
    importPath: '@spartacus/cart/base/components',
    deprecatedParams: [
      {
        className: 'ProductImportInfoService',
        importPath: '@spartacus/cart/base/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
    removeParams: [
      {
        className: 'ProductImportInfoService',
        importPath: '@spartacus/cart/base/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
  },
  {
    class: 'ActiveCartService',
    importPath: '@spartacus/cart/base/core',
    deprecatedParams: [
      {
        className: 'MultiCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'MultiCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ActiveFacetsComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'FacetService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'FacetService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'AddedToCartDialogComponent',
    importPath: '@spartacus/cart/base/components',
    deprecatedParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'AddedToCartDialogEventListener',
    importPath: '@spartacus/cart/base/components',
    deprecatedParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'AddedToCartDialogModule',
    importPath: '@spartacus/cart/base/components',
    deprecatedParams: [
      {
        className: 'AddedToCartDialogEventListener',
        importPath: '@spartacus/cart/base/components',
      },
    ],
    removeParams: [
      {
        className: 'AddedToCartDialogEventListener',
        importPath: '@spartacus/cart/base/components',
      },
    ],
  },
  {
    class: 'AddressBookComponent',
    importPath: '@spartacus/user/profile/components',
    deprecatedParams: [
      {
        className: 'AddressBookComponentService',
        importPath: '@spartacus/user/profile/components',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'AddressBookComponentService',
        importPath: '@spartacus/user/profile/components',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AddressBookComponentService',
    importPath: '@spartacus/user/profile/components',
    deprecatedParams: [
      {
        className: 'UserAddressService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'UserAddressService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AddressFormComponent',
    importPath: '@spartacus/user/profile/components',
    deprecatedParams: [
      {
        className: 'UntypedFormBuilder',
        importPath: '@angular/forms',
      },
      {
        className: 'UserAddressService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'UserProfileFacade',
        importPath: '@spartacus/user/profile/root',
      },
    ],
    removeParams: [
      {
        className: 'UntypedFormBuilder',
        importPath: '@angular/forms',
      },
      {
        className: 'UserAddressService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'UserProfileFacade',
        importPath: '@spartacus/user/profile/root',
      },
    ],
  },
  {
    class: 'AddToCartComponent',
    importPath: '@spartacus/cart/base/components/add-to-cart',
    deprecatedParams: [
      {
        className: 'CurrentProductService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProductListItemContext',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'CurrentProductService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProductListItemContext',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'AddToHomeScreenBannerComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'AddToHomeScreenService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'AddToHomeScreenService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'AddToHomeScreenBtnComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'AddToHomeScreenService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'AddToHomeScreenService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'AddToHomeScreenComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'AddToHomeScreenService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'AddToHomeScreenService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'AddToHomeScreenService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'PWAModuleConfig',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'PWAModuleConfig',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AddToSavedCartComponent',
    importPath: '@spartacus/cart/saved-cart/components',
    deprecatedParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'AddToWishListComponent',
    importPath: '@spartacus/cart/wish-list/components/add-to-wishlist',
    deprecatedParams: [
      {
        className: 'WishListFacade',
        importPath: '@spartacus/cart/wish-list/root',
      },
      {
        className: 'CurrentProductService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'WishListFacade',
        importPath: '@spartacus/cart/wish-list/root',
      },
      {
        className: 'CurrentProductService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AdminGuard',
    importPath: '@spartacus/organization/administration/core',
    deprecatedParams: [
      {
        className: 'UserAccountFacade',
        importPath: '@spartacus/user/account/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'UserAccountFacade',
        importPath: '@spartacus/user/account/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AepCollectorService',
    importPath: '@spartacus/tracking/tms/aep',
    deprecatedParams: [
      {
        className: 'ScriptLoader',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ScriptLoader',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AmendOrderActionsComponent',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AnonymousConsentDialogComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'AnonymousConsentsConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'AnonymousConsentsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'AnonymousConsentsConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'AnonymousConsentsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'AnonymousConsentManagementBannerComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'AnonymousConsentsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'AnonymousConsentsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'AnonymousConsentNormalizer',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'AnonymousConsentsService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'AnonymousConsentsService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AnonymousConsentOpenDialogComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'AnonymousConsentsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'AnonymousConsentsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'AnonymousConsentsInterceptor',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'AnonymousConsentsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AnonymousConsentsConfig',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'AnonymousConsentsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AnonymousConsentsConfig',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AnonymousConsentsService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AnonymousConsentsStatePersistenceService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'StatePersistenceService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'AnonymousConsentsService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'StatePersistenceService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'AnonymousConsentsService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AnonymousConsentTemplatesConnector',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'AnonymousConsentTemplatesAdapter',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'AnonymousConsentTemplatesAdapter',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AppliedCouponsComponent',
    importPath: '@spartacus/cart/base/components',
    deprecatedParams: [
      {
        className: 'CartVoucherFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
    removeParams: [
      {
        className: 'CartVoucherFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
  },
  {
    class: 'ApproverGuard',
    importPath: '@spartacus/organization/order-approval',
    deprecatedParams: [
      {
        className: 'UserAccountFacade',
        importPath: '@spartacus/user/account/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'UserAccountFacade',
        importPath: '@spartacus/user/account/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AsmAuthHttpHeaderService',
    importPath: '@spartacus/asm/root',
    deprecatedParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AsmAuthStorageService',
        importPath: '@spartacus/asm/root',
      },
      {
        className: 'CsAgentAuthService',
        importPath: '@spartacus/asm/root',
      },
      {
        className: 'OAuthLibWrapperService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthRedirectService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AsmAuthStorageService',
        importPath: '@spartacus/asm/root',
      },
      {
        className: 'CsAgentAuthService',
        importPath: '@spartacus/asm/root',
      },
      {
        className: 'OAuthLibWrapperService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthRedirectService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AsmAuthService',
    importPath: '@spartacus/asm/root',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OAuthLibWrapperService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AsmAuthStorageService',
        importPath: '@spartacus/asm/root',
      },
      {
        className: 'AuthRedirectService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthMultisiteIsolationService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OAuthLibWrapperService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AsmAuthStorageService',
        importPath: '@spartacus/asm/root',
      },
      {
        className: 'AuthRedirectService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthMultisiteIsolationService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AsmAuthStorageService',
    importPath: '@spartacus/asm/root',
    deprecatedParams: [
      {
        className: 'StatePersistenceService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'StatePersistenceService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AsmBindCartComponent',
    importPath: '@spartacus/asm/components',
    deprecatedParams: [
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'MultiCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'AsmBindCartFacade',
        importPath: '@spartacus/asm/root',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'SavedCartFacade',
        importPath: '@spartacus/cart/saved-cart/root',
      },
      {
        className: 'AsmComponentService',
        importPath: '@spartacus/asm/components',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'MultiCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'AsmBindCartFacade',
        importPath: '@spartacus/asm/root',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'SavedCartFacade',
        importPath: '@spartacus/cart/saved-cart/root',
      },
      {
        className: 'AsmComponentService',
        importPath: '@spartacus/asm/components',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AsmBindCartDialogComponent',
    importPath: '@spartacus/asm/components',
    deprecatedParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'AsmComponentService',
    importPath: '@spartacus/asm/components',
    deprecatedParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CsAgentAuthService',
        importPath: '@spartacus/asm/root',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'AsmEnablerService',
        importPath: '@spartacus/asm/root',
      },
      {
        className: 'AsmDeepLinkService',
        importPath: '@spartacus/asm/root',
      },
    ],
    removeParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CsAgentAuthService',
        importPath: '@spartacus/asm/root',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'AsmEnablerService',
        importPath: '@spartacus/asm/root',
      },
      {
        className: 'AsmDeepLinkService',
        importPath: '@spartacus/asm/root',
      },
    ],
  },
  {
    class: 'AsmConnector',
    importPath: '@spartacus/asm/core',
    deprecatedParams: [
      {
        className: 'AsmAdapter',
        importPath: '@spartacus/asm/core',
      },
    ],
    removeParams: [
      {
        className: 'AsmAdapter',
        importPath: '@spartacus/asm/core',
      },
    ],
  },
  {
    class: 'AsmCreateCustomerFormComponent',
    importPath: '@spartacus/asm/components',
    deprecatedParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'FormBuilder',
        importPath: '@angular/forms',
      },
      {
        className: 'AsmCreateCustomerFacade',
        importPath: '@spartacus/asm/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'FormBuilder',
        importPath: '@angular/forms',
      },
      {
        className: 'AsmCreateCustomerFacade',
        importPath: '@spartacus/asm/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AsmCreateCustomerService',
    importPath: '@spartacus/asm/core',
    deprecatedParams: [
      {
        className: 'AsmConnector',
        importPath: '@spartacus/asm/core',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'AsmConnector',
        importPath: '@spartacus/asm/core',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AsmCustomer360ActiveCartComponent',
    importPath: '@spartacus/asm/customer-360/components',
    deprecatedParams: [
      {
        className: 'AsmCustomer360SectionContext',
        importPath: '',
      },
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'AsmCustomer360SectionContext',
        importPath: '',
      },
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AsmCustomer360ActivityComponent',
    importPath: '@spartacus/asm/customer-360/components',
    deprecatedParams: [
      {
        className: 'AsmCustomer360SectionContext',
        importPath: '',
      },
    ],
    removeParams: [
      {
        className: 'AsmCustomer360SectionContext',
        importPath: '',
      },
    ],
  },
  {
    class: 'AsmCustomer360Component',
    importPath: '@spartacus/asm/customer-360/components',
    deprecatedParams: [
      {
        className: 'AsmCustomer360Config',
        importPath: '@spartacus/asm/customer-360/components',
      },
      {
        className: 'AsmCustomer360Facade',
        importPath: '@spartacus/asm/customer-360/root',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'CsAgentAuthService',
        importPath: '@spartacus/asm/root',
      },
      {
        className: 'DirectionService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'AsmCustomer360Config',
        importPath: '@spartacus/asm/customer-360/components',
      },
      {
        className: 'AsmCustomer360Facade',
        importPath: '@spartacus/asm/customer-360/root',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'CsAgentAuthService',
        importPath: '@spartacus/asm/root',
      },
      {
        className: 'DirectionService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'AsmCustomer360Connector',
    importPath: '@spartacus/asm/customer-360/core',
    deprecatedParams: [
      {
        className: 'AsmCustomer360Adapter',
        importPath: '@spartacus/asm/customer-360/core',
      },
    ],
    removeParams: [
      {
        className: 'AsmCustomer360Adapter',
        importPath: '@spartacus/asm/customer-360/core',
      },
    ],
  },
  {
    class: 'AsmCustomer360CouponComponent',
    importPath: '@spartacus/asm/customer-360/components',
    deprecatedParams: [
      {
        className: 'AsmCustomer360SectionContext',
        importPath: '',
      },
      {
        className: 'CartVoucherFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'AsmCustomer360Facade',
        importPath: '@spartacus/asm/customer-360/root',
      },
    ],
    removeParams: [
      {
        className: 'AsmCustomer360SectionContext',
        importPath: '',
      },
      {
        className: 'CartVoucherFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'AsmCustomer360Facade',
        importPath: '@spartacus/asm/customer-360/root',
      },
    ],
  },
  {
    class: 'AsmCustomer360CustomerCouponComponent',
    importPath: '@spartacus/asm/customer-360/components',
    deprecatedParams: [
      {
        className: 'AsmCustomer360SectionContext',
        importPath: '',
      },
      {
        className: 'AsmCustomer360Facade',
        importPath: '@spartacus/asm/customer-360/root',
      },
      {
        className: 'CustomerCouponService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'AsmCustomer360SectionContext',
        importPath: '',
      },
      {
        className: 'AsmCustomer360Facade',
        importPath: '@spartacus/asm/customer-360/root',
      },
      {
        className: 'CustomerCouponService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AsmCustomer360MapComponent',
    importPath: '@spartacus/asm/customer-360/components',
    deprecatedParams: [
      {
        className: 'AsmCustomer360SectionContext',
        importPath: '',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
      {
        className: 'StoreFinderService',
        importPath: '@spartacus/storefinder/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'StoreFinderConfig',
        importPath: '@spartacus/storefinder/core',
      },
    ],
    removeParams: [
      {
        className: 'AsmCustomer360SectionContext',
        importPath: '',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
      {
        className: 'StoreFinderService',
        importPath: '@spartacus/storefinder/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'StoreFinderConfig',
        importPath: '@spartacus/storefinder/core',
      },
    ],
  },
  {
    class: 'AsmCustomer360ProductInterestsComponent',
    importPath: '@spartacus/asm/customer-360/components',
    deprecatedParams: [
      {
        className: 'AsmCustomer360SectionContext',
        importPath: '',
      },
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'AsmCustomer360SectionContext',
        importPath: '',
      },
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AsmCustomer360ProductReviewsComponent',
    importPath: '@spartacus/asm/customer-360/components',
    deprecatedParams: [
      {
        className: 'AsmCustomer360Config',
        importPath: '@spartacus/asm/customer-360/components',
      },
      {
        className: 'AsmCustomer360SectionContext',
        importPath: '',
      },
      {
        className: 'CxDatePipe',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'AsmCustomer360Config',
        importPath: '@spartacus/asm/customer-360/components',
      },
      {
        className: 'AsmCustomer360SectionContext',
        importPath: '',
      },
      {
        className: 'CxDatePipe',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AsmCustomer360ProfileComponent',
    importPath: '@spartacus/asm/customer-360/components',
    deprecatedParams: [
      {
        className: 'AsmCustomer360SectionContext',
        importPath: '',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'AsmCustomer360SectionContext',
        importPath: '',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AsmCustomer360PromotionComponent',
    importPath: '@spartacus/asm/customer-360/components',
    deprecatedParams: [
      {
        className: 'AsmCustomer360SectionContext',
        importPath: '',
      },
      {
        className: 'AsmCustomer360Facade',
        importPath: '@spartacus/asm/customer-360/root',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
    removeParams: [
      {
        className: 'AsmCustomer360SectionContext',
        importPath: '',
      },
      {
        className: 'AsmCustomer360Facade',
        importPath: '@spartacus/asm/customer-360/root',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
  },
  {
    class: 'AsmCustomer360SavedCartComponent',
    importPath: '@spartacus/asm/customer-360/components',
    deprecatedParams: [
      {
        className: 'AsmCustomer360SectionContext',
        importPath: '',
      },
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'AsmCustomer360SectionContext',
        importPath: '',
      },
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AsmCustomer360Service',
    importPath: '@spartacus/asm/customer-360/core',
    deprecatedParams: [
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AsmCustomer360Connector',
        importPath: '@spartacus/asm/customer-360/core',
      },
      {
        className: 'UserAccountFacade',
        importPath: '@spartacus/user/account/root',
      },
    ],
    removeParams: [
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AsmCustomer360Connector',
        importPath: '@spartacus/asm/customer-360/core',
      },
      {
        className: 'UserAccountFacade',
        importPath: '@spartacus/user/account/root',
      },
    ],
  },
  {
    class: 'AsmCustomer360SupportTicketsComponent',
    importPath: '@spartacus/asm/customer-360/components',
    deprecatedParams: [
      {
        className: 'AsmCustomer360SectionContext',
        importPath: '',
      },
    ],
    removeParams: [
      {
        className: 'AsmCustomer360SectionContext',
        importPath: '',
      },
    ],
  },
  {
    class: 'AsmCustomerListService',
    importPath: '@spartacus/asm/core',
    deprecatedParams: [
      {
        className: 'QueryService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AsmConnector',
        importPath: '@spartacus/asm/core',
      },
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
    ],
    removeParams: [
      {
        className: 'QueryService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AsmConnector',
        importPath: '@spartacus/asm/core',
      },
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
    ],
  },
  {
    class: 'AsmDeepLinkService',
    importPath: '@spartacus/asm/root',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'AsmEnablerService',
        importPath: '@spartacus/asm/root',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'AsmEnablerService',
        importPath: '@spartacus/asm/root',
      },
    ],
  },
  {
    class: 'AsmEnablerService',
    importPath: '@spartacus/asm/root',
    deprecatedParams: [
      {
        className: 'Location',
        importPath: '@angular/common',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'FeatureModulesService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Location',
        importPath: '@angular/common',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'FeatureModulesService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AsmMainUiComponent',
    importPath: '@spartacus/asm/components',
    deprecatedParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CsAgentAuthService',
        importPath: '@spartacus/asm/root',
      },
      {
        className: 'AsmComponentService',
        importPath: '@spartacus/asm/components',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AsmService',
        importPath: '@spartacus/asm/core',
      },
      {
        className: 'UserAccountFacade',
        importPath: '@spartacus/user/account/root',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CsAgentAuthService',
        importPath: '@spartacus/asm/root',
      },
      {
        className: 'AsmComponentService',
        importPath: '@spartacus/asm/components',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AsmService',
        importPath: '@spartacus/asm/core',
      },
      {
        className: 'UserAccountFacade',
        importPath: '@spartacus/user/account/root',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'AsmSaveCartDialogComponent',
    importPath: '@spartacus/asm/components',
    deprecatedParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'SavedCartFacade',
        importPath: '@spartacus/cart/saved-cart/root',
      },
    ],
    removeParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'SavedCartFacade',
        importPath: '@spartacus/cart/saved-cart/root',
      },
    ],
  },
  {
    class: 'AsmService',
    importPath: '@spartacus/asm/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
    ],
  },
  {
    class: 'AsmSessionTimerComponent',
    importPath: '@spartacus/asm/components',
    deprecatedParams: [
      {
        className: 'AsmConfig',
        importPath: '@spartacus/asm/root',
      },
      {
        className: 'AsmComponentService',
        importPath: '@spartacus/asm/components',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'AsmConfig',
        importPath: '@spartacus/asm/root',
      },
      {
        className: 'AsmComponentService',
        importPath: '@spartacus/asm/components',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AsmStatePersistenceService',
    importPath: '@spartacus/asm/core',
    deprecatedParams: [
      {
        className: 'StatePersistenceService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'AsmAuthStorageService',
        importPath: '@spartacus/asm/root',
      },
    ],
    removeParams: [
      {
        className: 'StatePersistenceService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'AsmAuthStorageService',
        importPath: '@spartacus/asm/root',
      },
    ],
  },
  {
    class: 'AsmSwitchCustomerDialogComponent',
    importPath: '@spartacus/asm/components',
    deprecatedParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'AsmComponentService',
        importPath: '@spartacus/asm/components',
      },
    ],
    removeParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'AsmComponentService',
        importPath: '@spartacus/asm/components',
      },
    ],
  },
  {
    class: 'AsmToggleUiComponent',
    importPath: '@spartacus/asm/components',
    deprecatedParams: [
      {
        className: 'AsmService',
        importPath: '@spartacus/asm/core',
      },
    ],
    removeParams: [
      {
        className: 'AsmService',
        importPath: '@spartacus/asm/core',
      },
    ],
  },
  {
    class: 'AssignCellComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'OutletContextData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'MessageService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'ListService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
    removeParams: [
      {
        className: 'OutletContextData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'MessageService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'ListService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
  },
  {
    class: 'AtMessageDirective',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'TemplateRef',
        importPath: '@angular/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'TemplateRef',
        importPath: '@angular/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AttributesDirective',
    importPath: '@spartacus/cds',
    deprecatedParams: [
      {
        className: 'Renderer2',
        importPath: '@angular/core',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'Renderer2',
        importPath: '@angular/core',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'AuthConfigService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'AuthConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'OccConfig',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'AuthConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'OccConfig',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AuthFlowRoutesService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'RoutingConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'UrlParsingService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'RoutingConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'UrlParsingService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AuthGuard',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthRedirectService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthRedirectService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AuthHttpHeaderService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthStorageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OAuthLibWrapperService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthRedirectService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthStorageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OAuthLibWrapperService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthRedirectService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AuthInterceptor',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'AuthHttpHeaderService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthConfigService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'AuthHttpHeaderService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthConfigService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AuthMultisiteIsolationService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'BaseSiteService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'BaseSiteService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AuthRedirectService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
      {
        className: 'AuthRedirectStorageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthFlowRoutesService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
      {
        className: 'AuthRedirectStorageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthFlowRoutesService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AuthService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OAuthLibWrapperService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthStorageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthRedirectService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthMultisiteIsolationService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OAuthLibWrapperService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthStorageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthRedirectService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthMultisiteIsolationService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'AuthStatePersistenceService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'StatePersistenceService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthStorageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthRedirectStorageService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'StatePersistenceService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthStorageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthRedirectStorageService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'B2BCheckoutDeliveryAddressComponent',
    importPath: '@spartacus/checkout/b2b/components',
    deprecatedParams: [
      {
        className: 'UserAddressService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutDeliveryAddressFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'ActivatedRoute',
        importPath: '@angular/router',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'CheckoutStepService',
        importPath: '@spartacus/checkout/base/components',
      },
      {
        className: 'CheckoutDeliveryModesFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutCostCenterFacade',
        importPath: '@spartacus/checkout/b2b/root',
      },
      {
        className: 'CheckoutPaymentTypeFacade',
        importPath: '@spartacus/checkout/b2b/root',
      },
      {
        className: 'UserCostCenterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'UserAddressService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutDeliveryAddressFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'ActivatedRoute',
        importPath: '@angular/router',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'CheckoutStepService',
        importPath: '@spartacus/checkout/base/components',
      },
      {
        className: 'CheckoutDeliveryModesFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutCostCenterFacade',
        importPath: '@spartacus/checkout/b2b/root',
      },
      {
        className: 'CheckoutPaymentTypeFacade',
        importPath: '@spartacus/checkout/b2b/root',
      },
      {
        className: 'UserCostCenterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'B2BCheckoutReviewSubmitComponent',
    importPath: '@spartacus/checkout/b2b/components',
    deprecatedParams: [
      {
        className: 'CheckoutDeliveryAddressFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'CheckoutPaymentFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutStepService',
        importPath: '@spartacus/checkout/base/components',
      },
      {
        className: 'CheckoutDeliveryModesFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'CheckoutPaymentTypeFacade',
        importPath: '@spartacus/checkout/b2b/root',
      },
      {
        className: 'CheckoutCostCenterFacade',
        importPath: '@spartacus/checkout/b2b/root',
      },
      {
        className: 'UserCostCenterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'CheckoutDeliveryAddressFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'CheckoutPaymentFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutStepService',
        importPath: '@spartacus/checkout/base/components',
      },
      {
        className: 'CheckoutDeliveryModesFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'CheckoutPaymentTypeFacade',
        importPath: '@spartacus/checkout/b2b/root',
      },
      {
        className: 'CheckoutCostCenterFacade',
        importPath: '@spartacus/checkout/b2b/root',
      },
      {
        className: 'UserCostCenterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'B2BUserConnector',
    importPath: '@spartacus/organization/administration/core',
    deprecatedParams: [
      {
        className: 'B2BUserAdapter',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'B2BUserAdapter',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'B2BUserService',
    importPath: '@spartacus/organization/administration/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'BannerCarouselComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'BannerComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'BaseMessageComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'MessageData',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'any',
        importPath: '',
      },
    ],
    removeParams: [
      {
        className: 'MessageData',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'any',
        importPath: '',
      },
    ],
  },
  {
    class: 'BasePageMetaResolver',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingPageMetaResolver',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
      {
        className: 'PageLinkService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingPageMetaResolver',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
      {
        className: 'PageLinkService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'BaseSiteInitializer',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'BaseSiteService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfigInitializerService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'BaseSiteService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfigInitializerService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'BaseSiteService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'SiteContextConfig',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'SiteContextConfig',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'BreadcrumbComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'PageMetaService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'PageMetaService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'BreadcrumbSchemaBuilder',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'PageMetaService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'PageMetaService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'BreakpointService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'LayoutConfig',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'any',
        importPath: '',
      },
    ],
    removeParams: [
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'LayoutConfig',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'any',
        importPath: '',
      },
    ],
  },
  {
    class: 'BudgetConnector',
    importPath: '@spartacus/organization/administration/core',
    deprecatedParams: [
      {
        className: 'BudgetAdapter',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'BudgetAdapter',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'BudgetCostCenterListService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'BudgetService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'BudgetService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'BudgetDetailsComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
    removeParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
  },
  {
    class: 'BudgetFormComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
      {
        className: 'CurrencyService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
      {
        className: 'CurrencyService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'BudgetFormService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'DatePickerService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'DatePickerService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'BudgetItemService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'CurrentBudgetService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'BudgetFormService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'BudgetService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'CurrentBudgetService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'BudgetFormService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'BudgetService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'BudgetListService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'BudgetService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'BudgetService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'BudgetService',
    importPath: '@spartacus/organization/administration/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'BulkPricingService',
    importPath: '@spartacus/product/bulk-pricing/core',
    deprecatedParams: [
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'BulkPricingTableComponent',
    importPath: '@spartacus/product/bulk-pricing/components',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'BulkPricingService',
        importPath: '@spartacus/product/bulk-pricing/core',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'BulkPricingService',
        importPath: '@spartacus/product/bulk-pricing/core',
      },
    ],
  },
  {
    class: 'CancelOrderComponent',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'OrderAmendService',
        importPath: '@spartacus/order/components',
      },
    ],
    removeParams: [
      {
        className: 'OrderAmendService',
        importPath: '@spartacus/order/components',
      },
    ],
  },
  {
    class: 'CancelOrderConfirmationComponent',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'OrderAmendService',
        importPath: '@spartacus/order/components',
      },
    ],
    removeParams: [
      {
        className: 'OrderAmendService',
        importPath: '@spartacus/order/components',
      },
    ],
  },
  {
    class: 'CancelOrReturnItemsComponent',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'OrderAmendService',
        importPath: '@spartacus/order/components',
      },
    ],
    removeParams: [
      {
        className: 'OrderAmendService',
        importPath: '@spartacus/order/components',
      },
    ],
  },
  {
    class: 'CaptchaComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'CaptchaApiConfig',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'Injector',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'CaptchaApiConfig',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'Injector',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'CaptchaService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'SiteAdapter',
        importPath: '@spartacus/core',
      },
      {
        className: 'CaptchaApiConfig',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ScriptLoader',
        importPath: '@spartacus/core',
      },
      {
        className: 'BaseSiteService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'SiteAdapter',
        importPath: '@spartacus/core',
      },
      {
        className: 'CaptchaApiConfig',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ScriptLoader',
        importPath: '@spartacus/core',
      },
      {
        className: 'BaseSiteService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CardComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'MessageService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
    removeParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'MessageService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
  },
  {
    class: 'CarouselComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'CarouselService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'CarouselService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'CarouselService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CartBaseEventModule',
    importPath: '@spartacus/cart/base/root',
    deprecatedParams: [
      {
        className: 'MultiCartEventListener',
        importPath: '@spartacus/cart/base/root',
      },
    ],
    removeParams: [
      {
        className: 'MultiCartEventListener',
        importPath: '@spartacus/cart/base/root',
      },
    ],
  },
  {
    class: 'CartConfigService',
    importPath: '@spartacus/cart/base/core',
    deprecatedParams: [
      {
        className: 'CartConfig',
        importPath: '@spartacus/cart/base/root',
      },
    ],
    removeParams: [
      {
        className: 'CartConfig',
        importPath: '@spartacus/cart/base/root',
      },
    ],
  },
  {
    class: 'CartConnector',
    importPath: '@spartacus/cart/base/core',
    deprecatedParams: [
      {
        className: 'CartAdapter',
        importPath: '@spartacus/cart/base/core',
      },
    ],
    removeParams: [
      {
        className: 'CartAdapter',
        importPath: '@spartacus/cart/base/core',
      },
    ],
  },
  {
    class: 'CartCouponComponent',
    importPath: '@spartacus/cart/base/components',
    deprecatedParams: [
      {
        className: 'CartVoucherFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'UntypedFormBuilder',
        importPath: '@angular/forms',
      },
      {
        className: 'CustomerCouponService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
    removeParams: [
      {
        className: 'CartVoucherFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'UntypedFormBuilder',
        importPath: '@angular/forms',
      },
      {
        className: 'CustomerCouponService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
  },
  {
    class: 'CartDetailsComponent',
    importPath: '@spartacus/cart/base/components',
    deprecatedParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'SelectiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CartConfigService',
        importPath: '@spartacus/cart/base/core',
      },
    ],
    removeParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'SelectiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CartConfigService',
        importPath: '@spartacus/cart/base/core',
      },
    ],
  },
  {
    class: 'CartEntryConnector',
    importPath: '@spartacus/cart/base/core',
    deprecatedParams: [
      {
        className: 'CartEntryAdapter',
        importPath: '@spartacus/cart/base/core',
      },
    ],
    removeParams: [
      {
        className: 'CartEntryAdapter',
        importPath: '@spartacus/cart/base/core',
      },
    ],
  },
  {
    class: 'CartEventBuilder',
    importPath: '@spartacus/cart/base/core',
    deprecatedParams: [
      {
        className: 'ActionsSubject',
        importPath: '@ngrx/store',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'StateEventService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ActionsSubject',
        importPath: '@ngrx/store',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'StateEventService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CartEventModule',
    importPath: '@spartacus/cart/base/core',
    deprecatedParams: [
      {
        className: 'CartEventBuilder',
        importPath: '@spartacus/cart/base/core',
      },
    ],
    removeParams: [
      {
        className: 'CartEventBuilder',
        importPath: '@spartacus/cart/base/core',
      },
    ],
  },
  {
    class: 'CartItemComponent',
    importPath: '@spartacus/cart/base/components',
    deprecatedParams: [
      {
        className: 'CartItemContextSource',
        importPath: '@spartacus/cart/base/components',
      },
    ],
    removeParams: [
      {
        className: 'CartItemContextSource',
        importPath: '@spartacus/cart/base/components',
      },
    ],
  },
  {
    class: 'CartItemListComponent',
    importPath: '@spartacus/cart/base/components',
    deprecatedParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'SelectiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'MultiCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
      {
        className: 'OutletContextData',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'SelectiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'MultiCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
      {
        className: 'OutletContextData',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'CartItemListRowComponent',
    importPath: '@spartacus/cart/base/components',
    deprecatedParams: [
      {
        className: 'CartItemContextSource',
        importPath: '@spartacus/cart/base/components',
      },
    ],
    removeParams: [
      {
        className: 'CartItemContextSource',
        importPath: '@spartacus/cart/base/components',
      },
    ],
  },
  {
    class: 'CartNotEmptyGuard',
    importPath: '@spartacus/checkout/base/components',
    deprecatedParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
    ],
    removeParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
    ],
  },
  {
    class: 'CartPageEventBuilder',
    importPath: '@spartacus/cart/base/core',
    deprecatedParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CartPageEventModule',
    importPath: '@spartacus/cart/base/core',
    deprecatedParams: [
      {
        className: 'CartPageEventBuilder',
        importPath: '@spartacus/cart/base/core',
      },
    ],
    removeParams: [
      {
        className: 'CartPageEventBuilder',
        importPath: '@spartacus/cart/base/core',
      },
    ],
  },
  {
    class: 'CartPageLayoutHandler',
    importPath: '@spartacus/cart/base/components',
    deprecatedParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'SelectiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'CartConfigService',
        importPath: '@spartacus/cart/base/core',
      },
    ],
    removeParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'SelectiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'CartConfigService',
        importPath: '@spartacus/cart/base/core',
      },
    ],
  },
  {
    class: 'CartPickupOptionsContainerComponent',
    importPath: '@spartacus/pickup-in-store/components',
    deprecatedParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'PickupLocationsSearchFacade',
        importPath: '@spartacus/pickup-in-store/root',
      },
      {
        className: 'PickupOptionFacade',
        importPath: '@spartacus/pickup-in-store/root',
      },
      {
        className: 'PreferredStoreFacade',
        importPath: '@spartacus/pickup-in-store/root',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'IntendedPickupLocationFacade',
        importPath: '@spartacus/pickup-in-store/root',
      },
      {
        className: 'OutletContextData',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'PickupLocationsSearchFacade',
        importPath: '@spartacus/pickup-in-store/root',
      },
      {
        className: 'PickupOptionFacade',
        importPath: '@spartacus/pickup-in-store/root',
      },
      {
        className: 'PreferredStoreFacade',
        importPath: '@spartacus/pickup-in-store/root',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'IntendedPickupLocationFacade',
        importPath: '@spartacus/pickup-in-store/root',
      },
      {
        className: 'OutletContextData',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'CartProceedToCheckoutComponent',
    importPath: '@spartacus/cart/base/components',
    deprecatedParams: [
      {
        className: 'Router',
        importPath: '@angular/router',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'Router',
        importPath: '@angular/router',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'CartQuickOrderFormComponent',
    importPath: '@spartacus/cart/quick-order/components',
    deprecatedParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UntypedFormBuilder',
        importPath: '@angular/forms',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UntypedFormBuilder',
        importPath: '@angular/forms',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CartTotalsComponent',
    importPath: '@spartacus/cart/base/components',
    deprecatedParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
    removeParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
  },
  {
    class: 'CartValidationConnector',
    importPath: '@spartacus/cart/base/core',
    deprecatedParams: [
      {
        className: 'CartValidationAdapter',
        importPath: '@spartacus/cart/base/core',
      },
    ],
    removeParams: [
      {
        className: 'CartValidationAdapter',
        importPath: '@spartacus/cart/base/core',
      },
    ],
  },
  {
    class: 'CartValidationGuard',
    importPath: '@spartacus/cart/base/core',
    deprecatedParams: [
      {
        className: 'CartValidationFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'CartValidationStateService',
        importPath: '@spartacus/cart/base/core',
      },
      {
        className: 'CartConfigService',
        importPath: '@spartacus/cart/base/core',
      },
    ],
    removeParams: [
      {
        className: 'CartValidationFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'CartValidationStateService',
        importPath: '@spartacus/cart/base/core',
      },
      {
        className: 'CartConfigService',
        importPath: '@spartacus/cart/base/core',
      },
    ],
  },
  {
    class: 'CartValidationService',
    importPath: '@spartacus/cart/base/core',
    deprecatedParams: [
      {
        className: 'CartValidationConnector',
        importPath: '@spartacus/cart/base/core',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'CartValidationStateService',
        importPath: '@spartacus/cart/base/core',
      },
    ],
    removeParams: [
      {
        className: 'CartValidationConnector',
        importPath: '@spartacus/cart/base/core',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'CartValidationStateService',
        importPath: '@spartacus/cart/base/core',
      },
    ],
  },
  {
    class: 'CartValidationStateService',
    importPath: '@spartacus/cart/base/core',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CartValidationWarningsComponent',
    importPath: '@spartacus/cart/base/components',
    deprecatedParams: [
      {
        className: 'CartValidationFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
    removeParams: [
      {
        className: 'CartValidationFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
  },
  {
    class: 'CartVoucherConnector',
    importPath: '@spartacus/cart/base/core',
    deprecatedParams: [
      {
        className: 'CartVoucherAdapter',
        importPath: '@spartacus/cart/base/core',
      },
    ],
    removeParams: [
      {
        className: 'CartVoucherAdapter',
        importPath: '@spartacus/cart/base/core',
      },
    ],
  },
  {
    class: 'CartVoucherService',
    importPath: '@spartacus/cart/base/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CategoryNavigationComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'NavigationService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'NavigationService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'CategoryPageMetaResolver',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'ProductSearchService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'BasePageMetaResolver',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ProductSearchService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'BasePageMetaResolver',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CdcAuthService',
    importPath: '@spartacus/cdc/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'AuthStorageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthRedirectService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'AuthStorageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthRedirectService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CDCB2BRegisterComponentService',
    importPath: '@spartacus/cdc/organization/user-registration',
    deprecatedParams: [
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CdcJsService',
        importPath: '@spartacus/cdc/root',
      },
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserRegisterFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'UserAddressService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserRegistrationFacade',
        importPath: '@spartacus/organization/user-registration/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthConfigService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'FormBuilder',
        importPath: '@angular/forms',
      },
    ],
    removeParams: [
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CdcJsService',
        importPath: '@spartacus/cdc/root',
      },
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserRegisterFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'UserAddressService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserRegistrationFacade',
        importPath: '@spartacus/organization/user-registration/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthConfigService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'FormBuilder',
        importPath: '@angular/forms',
      },
    ],
  },
  {
    class: 'CdcConsentManagementComponentService',
    importPath: '@spartacus/cdc/root',
    deprecatedParams: [
      {
        className: 'CdcConsentsLocalStorageService',
        importPath: '@spartacus/cdc/root',
      },
    ],
    removeParams: [
      {
        className: 'CdcConsentsLocalStorageService',
        importPath: '@spartacus/cdc/root',
      },
    ],
  },
  {
    class: 'CdcConsentsLocalStorageService',
    importPath: '@spartacus/cdc/root',
    deprecatedParams: [
      {
        className: 'StatePersistenceService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'StatePersistenceService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CdcEventBuilder',
    importPath: '@spartacus/cdc/core',
    deprecatedParams: [
      {
        className: 'StateEventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'StateEventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CdcEventModule',
    importPath: '@spartacus/cdc/core',
    deprecatedParams: [
      {
        className: 'CdcEventBuilder',
        importPath: '@spartacus/cdc/core',
      },
    ],
    removeParams: [
      {
        className: 'CdcEventBuilder',
        importPath: '@spartacus/cdc/core',
      },
    ],
  },
  {
    class: 'CDCForgotPasswordComponentService',
    importPath: '@spartacus/cdc/user-profile',
    deprecatedParams: [
      {
        className: 'UserPasswordFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthConfigService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CdcJsService',
        importPath: '@spartacus/cdc/root',
      },
    ],
    removeParams: [
      {
        className: 'UserPasswordFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthConfigService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CdcJsService',
        importPath: '@spartacus/cdc/root',
      },
    ],
  },
  {
    class: 'CdcJsService',
    importPath: '@spartacus/cdc/root',
    deprecatedParams: [
      {
        className: 'CdcConfig',
        importPath: '@spartacus/cdc/root',
      },
      {
        className: 'BaseSiteService',
        importPath: '@spartacus/core',
      },
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ScriptLoader',
        importPath: '@spartacus/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'CdcAuthFacade',
        importPath: '@spartacus/cdc/root',
      },
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'NgZone',
        importPath: '@angular/core',
      },
      {
        className: 'UserProfileFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'any',
        importPath: '',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CdcConsentsLocalStorageService',
        importPath: '@spartacus/cdc/root',
      },
    ],
    removeParams: [
      {
        className: 'CdcConfig',
        importPath: '@spartacus/cdc/root',
      },
      {
        className: 'BaseSiteService',
        importPath: '@spartacus/core',
      },
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ScriptLoader',
        importPath: '@spartacus/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'CdcAuthFacade',
        importPath: '@spartacus/cdc/root',
      },
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'NgZone',
        importPath: '@angular/core',
      },
      {
        className: 'UserProfileFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'any',
        importPath: '',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CdcConsentsLocalStorageService',
        importPath: '@spartacus/cdc/root',
      },
    ],
  },
  {
    class: 'CdcLoginFormComponentService',
    importPath: '@spartacus/cdc/user-account',
    deprecatedParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'CdcJsService',
        importPath: '@spartacus/cdc/root',
      },
    ],
    removeParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'CdcJsService',
        importPath: '@spartacus/cdc/root',
      },
    ],
  },
  {
    class: 'CdcLoginGuard',
    importPath: '@spartacus/cdc/root',
    deprecatedParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthConfigService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CmsPageGuard',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthConfigService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CmsPageGuard',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'CdcLogoutGuard',
    importPath: '@spartacus/cdc/root',
    deprecatedParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CmsService',
        importPath: '',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProtectedRoutesService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CmsService',
        importPath: '',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProtectedRoutesService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CdcReconsentComponent',
    importPath: '@spartacus/cdc/user-account',
    deprecatedParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'AnonymousConsentsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CdcReconsentComponentService',
        importPath: '@spartacus/cdc/user-account',
      },
    ],
    removeParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'AnonymousConsentsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CdcReconsentComponentService',
        importPath: '@spartacus/cdc/user-account',
      },
    ],
  },
  {
    class: 'CdcReconsentComponentService',
    importPath: '@spartacus/cdc/user-account',
    deprecatedParams: [
      {
        className: 'CdcUserConsentService',
        importPath: '@spartacus/cdc/root',
      },
      {
        className: 'CdcJsService',
        importPath: '@spartacus/cdc/root',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'CdcUserConsentService',
        importPath: '@spartacus/cdc/root',
      },
      {
        className: 'CdcJsService',
        importPath: '@spartacus/cdc/root',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'CdcReconsentDialogEventListener',
    importPath: '@spartacus/cdc/user-account',
    deprecatedParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'CdcReconsentModule',
    importPath: '@spartacus/cdc/user-account',
    deprecatedParams: [
      {
        className: 'CdcReconsentDialogEventListener',
        importPath: '@spartacus/cdc/user-account',
      },
    ],
    removeParams: [
      {
        className: 'CdcReconsentDialogEventListener',
        importPath: '@spartacus/cdc/user-account',
      },
    ],
  },
  {
    class: 'CDCRegisterComponentService',
    importPath: '@spartacus/cdc/user-profile',
    deprecatedParams: [
      {
        className: 'UserRegisterFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'CdcJsService',
        importPath: '@spartacus/cdc/root',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserProfileFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'CdcConsentManagementComponentService',
        importPath: '@spartacus/cdc/root',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UntypedFormBuilder',
        importPath: '@angular/forms',
      },
      {
        className: 'AnonymousConsentsService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'UserRegisterFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'CdcJsService',
        importPath: '@spartacus/cdc/root',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserProfileFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'CdcConsentManagementComponentService',
        importPath: '@spartacus/cdc/root',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UntypedFormBuilder',
        importPath: '@angular/forms',
      },
      {
        className: 'AnonymousConsentsService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CdcUserAuthenticationTokenService',
    importPath: '@spartacus/cdc/core',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'AuthConfigService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'AuthConfigService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CdcUserConsentAdapter',
    importPath: '@spartacus/cdc/root',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CdcUserConsentService',
        importPath: '@spartacus/cdc/root',
      },
      {
        className: 'CdcConsentsLocalStorageService',
        importPath: '@spartacus/cdc/root',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CdcUserConsentService',
        importPath: '@spartacus/cdc/root',
      },
      {
        className: 'CdcConsentsLocalStorageService',
        importPath: '@spartacus/cdc/root',
      },
    ],
  },
  {
    class: 'CdcUserConsentService',
    importPath: '@spartacus/cdc/root',
    deprecatedParams: [
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserProfileFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'CdcJsService',
        importPath: '@spartacus/cdc/root',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CdcConsentsLocalStorageService',
        importPath: '@spartacus/cdc/root',
      },
    ],
    removeParams: [
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserProfileFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'CdcJsService',
        importPath: '@spartacus/cdc/root',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CdcConsentsLocalStorageService',
        importPath: '@spartacus/cdc/root',
      },
    ],
  },
  {
    class: 'CdcUserListService',
    importPath: '@spartacus/cdc/organization/administration',
    deprecatedParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'CdcJsService',
        importPath: '@spartacus/cdc/root',
      },
    ],
    removeParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'CdcJsService',
        importPath: '@spartacus/cdc/root',
      },
    ],
  },
  {
    class: 'CdsBackendConnector',
    importPath: '@spartacus/cds',
    deprecatedParams: [
      {
        className: 'CdsBackendNotificationAdapter',
        importPath: '@spartacus/cds',
      },
    ],
    removeParams: [
      {
        className: 'CdsBackendNotificationAdapter',
        importPath: '@spartacus/cds',
      },
    ],
  },
  {
    class: 'CdsMerchandisingProductService',
    importPath: '@spartacus/cds',
    deprecatedParams: [
      {
        className: 'MerchandisingStrategyConnector',
        importPath: '@spartacus/cds',
      },
      {
        className: 'CdsMerchandisingUserContextService',
        importPath: '@spartacus/cds',
      },
      {
        className: 'CdsMerchandisingSiteContextService',
        importPath: '@spartacus/cds',
      },
    ],
    removeParams: [
      {
        className: 'MerchandisingStrategyConnector',
        importPath: '@spartacus/cds',
      },
      {
        className: 'CdsMerchandisingUserContextService',
        importPath: '@spartacus/cds',
      },
      {
        className: 'CdsMerchandisingSiteContextService',
        importPath: '@spartacus/cds',
      },
    ],
  },
  {
    class: 'CdsMerchandisingSiteContextService',
    importPath: '@spartacus/cds',
    deprecatedParams: [
      {
        className: 'BaseSiteService',
        importPath: '@spartacus/core',
      },
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'BaseSiteService',
        importPath: '@spartacus/core',
      },
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CdsMerchandisingStrategyAdapter',
    importPath: '@spartacus/cds',
    deprecatedParams: [
      {
        className: 'CdsEndpointsService',
        importPath: '',
      },
      {
        className: 'BaseSiteService',
        importPath: '@spartacus/core',
      },
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
    ],
    removeParams: [
      {
        className: 'CdsEndpointsService',
        importPath: '',
      },
      {
        className: 'BaseSiteService',
        importPath: '@spartacus/core',
      },
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
    ],
  },
  {
    class: 'CdsMerchandisingUserContextService',
    importPath: '@spartacus/cds',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProductSearchService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProfileTagEventService',
        importPath: '@spartacus/cds',
      },
      {
        className: 'ProfileTagLifecycleService',
        importPath: '@spartacus/cds',
      },
      {
        className: 'FacetService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProductSearchService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProfileTagEventService',
        importPath: '@spartacus/cds',
      },
      {
        className: 'ProfileTagLifecycleService',
        importPath: '@spartacus/cds',
      },
      {
        className: 'FacetService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'CellComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'OutletContextData',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'OutletContextData',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'CheckoutAuthGuard',
    importPath: '@spartacus/checkout/base/components',
    deprecatedParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthRedirectService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutConfigService',
        importPath: '@spartacus/checkout/base/components',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
    ],
    removeParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthRedirectService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutConfigService',
        importPath: '@spartacus/checkout/base/components',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
    ],
  },
  {
    class: 'CheckoutB2BAuthGuard',
    importPath: '@spartacus/checkout/b2b/components',
    deprecatedParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthRedirectService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutConfigService',
        importPath: '@spartacus/checkout/base/components',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
      {
        className: 'UserAccountFacade',
        importPath: '@spartacus/user/account/root',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthRedirectService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutConfigService',
        importPath: '@spartacus/checkout/base/components',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
      {
        className: 'UserAccountFacade',
        importPath: '@spartacus/user/account/root',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CheckoutB2BEventModule',
    importPath: '@spartacus/checkout/b2b/root',
    deprecatedParams: [
      {
        className: 'CheckoutCostCenterEventListener',
        importPath: '@spartacus/checkout/b2b/root',
      },
      {
        className: 'CheckoutPaymentTypeEventListener',
        importPath: '@spartacus/checkout/b2b/root',
      },
    ],
    removeParams: [
      {
        className: 'CheckoutCostCenterEventListener',
        importPath: '@spartacus/checkout/b2b/root',
      },
      {
        className: 'CheckoutPaymentTypeEventListener',
        importPath: '@spartacus/checkout/b2b/root',
      },
    ],
  },
  {
    class: 'CheckoutB2BStepsSetGuard',
    importPath: '@spartacus/checkout/b2b/components',
    deprecatedParams: [
      {
        className: 'CheckoutStepService',
        importPath: '@spartacus/checkout/base/components',
      },
      {
        className: 'RoutingConfigService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutDeliveryAddressFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'CheckoutPaymentFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'CheckoutDeliveryModesFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
      {
        className: 'CheckoutPaymentTypeFacade',
        importPath: '@spartacus/checkout/b2b/root',
      },
      {
        className: 'CheckoutCostCenterFacade',
        importPath: '@spartacus/checkout/b2b/root',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
    removeParams: [
      {
        className: 'CheckoutStepService',
        importPath: '@spartacus/checkout/base/components',
      },
      {
        className: 'RoutingConfigService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutDeliveryAddressFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'CheckoutPaymentFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'CheckoutDeliveryModesFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
      {
        className: 'CheckoutPaymentTypeFacade',
        importPath: '@spartacus/checkout/b2b/root',
      },
      {
        className: 'CheckoutCostCenterFacade',
        importPath: '@spartacus/checkout/b2b/root',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
  },
  {
    class: 'CheckoutConfigService',
    importPath: '@spartacus/checkout/base/components',
    deprecatedParams: [
      {
        className: 'CheckoutConfig',
        importPath: '@spartacus/checkout/base/root',
      },
    ],
    removeParams: [
      {
        className: 'CheckoutConfig',
        importPath: '@spartacus/checkout/base/root',
      },
    ],
  },
  {
    class: 'CheckoutConnector',
    importPath: '@spartacus/checkout/base/core',
    deprecatedParams: [
      {
        className: 'CheckoutAdapter',
        importPath: '@spartacus/checkout/base/core',
      },
    ],
    removeParams: [
      {
        className: 'CheckoutAdapter',
        importPath: '@spartacus/checkout/base/core',
      },
    ],
  },
  {
    class: 'CheckoutCostCenterComponent',
    importPath: '@spartacus/checkout/b2b/components',
    deprecatedParams: [
      {
        className: 'UserCostCenterService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutCostCenterFacade',
        importPath: '@spartacus/checkout/b2b/root',
      },
      {
        className: 'CheckoutPaymentTypeFacade',
        importPath: '@spartacus/checkout/b2b/root',
      },
    ],
    removeParams: [
      {
        className: 'UserCostCenterService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutCostCenterFacade',
        importPath: '@spartacus/checkout/b2b/root',
      },
      {
        className: 'CheckoutPaymentTypeFacade',
        importPath: '@spartacus/checkout/b2b/root',
      },
    ],
  },
  {
    class: 'CheckoutCostCenterConnector',
    importPath: '@spartacus/checkout/b2b/core',
    deprecatedParams: [
      {
        className: 'CheckoutCostCenterAdapter',
        importPath: '@spartacus/checkout/b2b/core',
      },
    ],
    removeParams: [
      {
        className: 'CheckoutCostCenterAdapter',
        importPath: '@spartacus/checkout/b2b/core',
      },
    ],
  },
  {
    class: 'CheckoutCostCenterEventListener',
    importPath: '@spartacus/checkout/b2b/root',
    deprecatedParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CheckoutCostCenterService',
    importPath: '@spartacus/checkout/b2b/core',
    deprecatedParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutCostCenterConnector',
        importPath: '@spartacus/checkout/b2b/core',
      },
      {
        className: 'CheckoutQueryFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutCostCenterConnector',
        importPath: '@spartacus/checkout/b2b/core',
      },
      {
        className: 'CheckoutQueryFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CheckoutDeliveryAddressComponent',
    importPath: '@spartacus/checkout/base/components',
    deprecatedParams: [
      {
        className: 'UserAddressService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutDeliveryAddressFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'ActivatedRoute',
        importPath: '@angular/router',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'CheckoutStepService',
        importPath: '@spartacus/checkout/base/components',
      },
      {
        className: 'CheckoutDeliveryModesFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'UserAddressService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutDeliveryAddressFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'ActivatedRoute',
        importPath: '@angular/router',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'CheckoutStepService',
        importPath: '@spartacus/checkout/base/components',
      },
      {
        className: 'CheckoutDeliveryModesFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CheckoutDeliveryAddressConnector',
    importPath: '@spartacus/checkout/base/core',
    deprecatedParams: [
      {
        className: 'CheckoutDeliveryAddressAdapter',
        importPath: '@spartacus/checkout/base/core',
      },
    ],
    removeParams: [
      {
        className: 'CheckoutDeliveryAddressAdapter',
        importPath: '@spartacus/checkout/base/core',
      },
    ],
  },
  {
    class: 'CheckoutDeliveryAddressEventListener',
    importPath: '@spartacus/checkout/base/root',
    deprecatedParams: [
      {
        className: 'CheckoutDeliveryAddressFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
    removeParams: [
      {
        className: 'CheckoutDeliveryAddressFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
  },
  {
    class: 'CheckoutDeliveryAddressService',
    importPath: '@spartacus/checkout/base/core',
    deprecatedParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutDeliveryAddressConnector',
        importPath: '@spartacus/checkout/base/core',
      },
      {
        className: 'CheckoutQueryFacade',
        importPath: '@spartacus/checkout/base/root',
      },
    ],
    removeParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutDeliveryAddressConnector',
        importPath: '@spartacus/checkout/base/core',
      },
      {
        className: 'CheckoutQueryFacade',
        importPath: '@spartacus/checkout/base/root',
      },
    ],
  },
  {
    class: 'CheckoutDeliveryModeComponent',
    importPath: '@spartacus/checkout/base/components',
    deprecatedParams: [
      {
        className: 'UntypedFormBuilder',
        importPath: '@angular/forms',
      },
      {
        className: 'CheckoutConfigService',
        importPath: '@spartacus/checkout/base/components',
      },
      {
        className: 'ActivatedRoute',
        importPath: '@angular/router',
      },
      {
        className: 'CheckoutStepService',
        importPath: '@spartacus/checkout/base/components',
      },
      {
        className: 'CheckoutDeliveryModesFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
    removeParams: [
      {
        className: 'UntypedFormBuilder',
        importPath: '@angular/forms',
      },
      {
        className: 'CheckoutConfigService',
        importPath: '@spartacus/checkout/base/components',
      },
      {
        className: 'ActivatedRoute',
        importPath: '@angular/router',
      },
      {
        className: 'CheckoutStepService',
        importPath: '@spartacus/checkout/base/components',
      },
      {
        className: 'CheckoutDeliveryModesFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
  },
  {
    class: 'CheckoutDeliveryModeEventListener',
    importPath: '@spartacus/checkout/base/root',
    deprecatedParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CheckoutDeliveryModesConnector',
    importPath: '@spartacus/checkout/base/core',
    deprecatedParams: [
      {
        className: 'CheckoutDeliveryModesAdapter',
        importPath: '@spartacus/checkout/base/core',
      },
    ],
    removeParams: [
      {
        className: 'CheckoutDeliveryModesAdapter',
        importPath: '@spartacus/checkout/base/core',
      },
    ],
  },
  {
    class: 'CheckoutDeliveryModesService',
    importPath: '@spartacus/checkout/base/core',
    deprecatedParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'QueryService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutDeliveryModesConnector',
        importPath: '@spartacus/checkout/base/core',
      },
      {
        className: 'CheckoutQueryFacade',
        importPath: '@spartacus/checkout/base/root',
      },
    ],
    removeParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'QueryService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutDeliveryModesConnector',
        importPath: '@spartacus/checkout/base/core',
      },
      {
        className: 'CheckoutQueryFacade',
        importPath: '@spartacus/checkout/base/root',
      },
    ],
  },
  {
    class: 'CheckoutEventModule',
    importPath: '@spartacus/checkout/base/root',
    deprecatedParams: [
      {
        className: 'CheckoutQueryEventListener',
        importPath: '',
      },
      {
        className: 'CheckoutDeliveryAddressEventListener',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'CheckoutDeliveryModeEventListener',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'CheckoutPaymentEventListener',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'CheckoutPlaceOrderEventListener',
        importPath: '',
      },
      {
        className: 'CheckoutLegacyStoreEventListener',
        importPath: '',
      },
    ],
    removeParams: [
      {
        className: 'CheckoutQueryEventListener',
        importPath: '',
      },
      {
        className: 'CheckoutDeliveryAddressEventListener',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'CheckoutDeliveryModeEventListener',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'CheckoutPaymentEventListener',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'CheckoutPlaceOrderEventListener',
        importPath: '',
      },
      {
        className: 'CheckoutLegacyStoreEventListener',
        importPath: '',
      },
    ],
  },
  {
    class: 'CheckoutGuard',
    importPath: '@spartacus/checkout/base/components',
    deprecatedParams: [
      {
        className: 'Router',
        importPath: '@angular/router',
      },
      {
        className: 'RoutingConfigService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutConfigService',
        importPath: '@spartacus/checkout/base/components',
      },
      {
        className: 'ExpressCheckoutService',
        importPath: '@spartacus/checkout/base/components',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'CheckoutStepService',
        importPath: '@spartacus/checkout/base/components',
      },
    ],
    removeParams: [
      {
        className: 'Router',
        importPath: '@angular/router',
      },
      {
        className: 'RoutingConfigService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutConfigService',
        importPath: '@spartacus/checkout/base/components',
      },
      {
        className: 'ExpressCheckoutService',
        importPath: '@spartacus/checkout/base/components',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'CheckoutStepService',
        importPath: '@spartacus/checkout/base/components',
      },
    ],
  },
  {
    class: 'CheckoutLoginComponent',
    importPath: '@spartacus/checkout/base/components',
    deprecatedParams: [
      {
        className: 'UntypedFormBuilder',
        importPath: '@angular/forms',
      },
      {
        className: 'AuthRedirectService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
    removeParams: [
      {
        className: 'UntypedFormBuilder',
        importPath: '@angular/forms',
      },
      {
        className: 'AuthRedirectService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
  },
  {
    class: 'CheckoutOrderSummaryComponent',
    importPath: '@spartacus/checkout/base/components',
    deprecatedParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
    removeParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
  },
  {
    class: 'CheckoutPageMetaResolver',
    importPath: '@spartacus/checkout/base/core',
    deprecatedParams: [
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'BasePageMetaResolver',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'BasePageMetaResolver',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CheckoutPaymentConnector',
    importPath: '@spartacus/checkout/base/core',
    deprecatedParams: [
      {
        className: 'CheckoutPaymentAdapter',
        importPath: '@spartacus/checkout/base/core',
      },
    ],
    removeParams: [
      {
        className: 'CheckoutPaymentAdapter',
        importPath: '@spartacus/checkout/base/core',
      },
    ],
  },
  {
    class: 'CheckoutPaymentEventListener',
    importPath: '@spartacus/checkout/base/root',
    deprecatedParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CheckoutPaymentFormComponent',
    importPath: '@spartacus/checkout/base/components',
    deprecatedParams: [
      {
        className: 'CheckoutPaymentFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'CheckoutDeliveryAddressFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'UserPaymentService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UntypedFormBuilder',
        importPath: '@angular/forms',
      },
      {
        className: 'UserAddressService',
        importPath: '@spartacus/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'CheckoutPaymentFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'CheckoutDeliveryAddressFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'UserPaymentService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UntypedFormBuilder',
        importPath: '@angular/forms',
      },
      {
        className: 'UserAddressService',
        importPath: '@spartacus/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CheckoutPaymentMethodComponent',
    importPath: '@spartacus/checkout/base/components',
    deprecatedParams: [
      {
        className: 'UserPaymentService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutDeliveryAddressFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'CheckoutPaymentFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'ActivatedRoute',
        importPath: '@angular/router',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'CheckoutStepService',
        importPath: '@spartacus/checkout/base/components',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'UserPaymentService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutDeliveryAddressFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'CheckoutPaymentFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'ActivatedRoute',
        importPath: '@angular/router',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'CheckoutStepService',
        importPath: '@spartacus/checkout/base/components',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CheckoutPaymentService',
    importPath: '@spartacus/checkout/base/core',
    deprecatedParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'QueryService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutPaymentConnector',
        importPath: '@spartacus/checkout/base/core',
      },
      {
        className: 'CheckoutQueryFacade',
        importPath: '@spartacus/checkout/base/root',
      },
    ],
    removeParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'QueryService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutPaymentConnector',
        importPath: '@spartacus/checkout/base/core',
      },
      {
        className: 'CheckoutQueryFacade',
        importPath: '@spartacus/checkout/base/root',
      },
    ],
  },
  {
    class: 'CheckoutPaymentTypeComponent',
    importPath: '@spartacus/checkout/b2b/components',
    deprecatedParams: [
      {
        className: 'CheckoutPaymentTypeFacade',
        importPath: '@spartacus/checkout/b2b/root',
      },
      {
        className: 'CheckoutStepService',
        importPath: '@spartacus/checkout/base/components',
      },
      {
        className: 'ActivatedRoute',
        importPath: '@angular/router',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'CheckoutPaymentTypeFacade',
        importPath: '@spartacus/checkout/b2b/root',
      },
      {
        className: 'CheckoutStepService',
        importPath: '@spartacus/checkout/base/components',
      },
      {
        className: 'ActivatedRoute',
        importPath: '@angular/router',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CheckoutPaymentTypeConnector',
    importPath: '@spartacus/checkout/b2b/core',
    deprecatedParams: [
      {
        className: 'CheckoutPaymentTypeAdapter',
        importPath: '@spartacus/checkout/b2b/core',
      },
    ],
    removeParams: [
      {
        className: 'CheckoutPaymentTypeAdapter',
        importPath: '@spartacus/checkout/b2b/core',
      },
    ],
  },
  {
    class: 'CheckoutPaymentTypeEventListener',
    importPath: '@spartacus/checkout/b2b/root',
    deprecatedParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CheckoutPaymentTypeService',
    importPath: '@spartacus/checkout/b2b/core',
    deprecatedParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'QueryService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutPaymentTypeConnector',
        importPath: '@spartacus/checkout/b2b/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutQueryFacade',
        importPath: '@spartacus/checkout/base/root',
      },
    ],
    removeParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'QueryService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutPaymentTypeConnector',
        importPath: '@spartacus/checkout/b2b/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutQueryFacade',
        importPath: '@spartacus/checkout/base/root',
      },
    ],
  },
  {
    class: 'CheckoutPlaceOrderComponent',
    importPath: '@spartacus/checkout/base/components',
    deprecatedParams: [
      {
        className: 'OrderFacade',
        importPath: '@spartacus/order/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UntypedFormBuilder',
        importPath: '@angular/forms',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'OrderFacade',
        importPath: '@spartacus/order/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UntypedFormBuilder',
        importPath: '@angular/forms',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'CheckoutProgressComponent',
    importPath: '@spartacus/checkout/base/components',
    deprecatedParams: [
      {
        className: 'CheckoutStepService',
        importPath: '@spartacus/checkout/base/components',
      },
    ],
    removeParams: [
      {
        className: 'CheckoutStepService',
        importPath: '@spartacus/checkout/base/components',
      },
    ],
  },
  {
    class: 'CheckoutProgressMobileBottomComponent',
    importPath: '@spartacus/checkout/base/components',
    deprecatedParams: [
      {
        className: 'CheckoutStepService',
        importPath: '@spartacus/checkout/base/components',
      },
    ],
    removeParams: [
      {
        className: 'CheckoutStepService',
        importPath: '@spartacus/checkout/base/components',
      },
    ],
  },
  {
    class: 'CheckoutProgressMobileTopComponent',
    importPath: '@spartacus/checkout/base/components',
    deprecatedParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'CheckoutStepService',
        importPath: '@spartacus/checkout/base/components',
      },
    ],
    removeParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'CheckoutStepService',
        importPath: '@spartacus/checkout/base/components',
      },
    ],
  },
  {
    class: 'CheckoutQueryService',
    importPath: '@spartacus/checkout/base/core',
    deprecatedParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'QueryService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutConnector',
        importPath: '@spartacus/checkout/base/core',
      },
    ],
    removeParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'QueryService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutConnector',
        importPath: '@spartacus/checkout/base/core',
      },
    ],
  },
  {
    class: 'CheckoutReplenishmentFormService',
    importPath: '@spartacus/checkout/scheduled-replenishment/components',
    deprecatedParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CheckoutReviewOverviewComponent',
    importPath: '@spartacus/checkout/base/components',
    deprecatedParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
    removeParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
  },
  {
    class: 'CheckoutReviewPaymentComponent',
    importPath: '@spartacus/checkout/base/components',
    deprecatedParams: [
      {
        className: 'CheckoutStepService',
        importPath: '@spartacus/checkout/base/components',
      },
      {
        className: 'CheckoutPaymentFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'CheckoutStepService',
        importPath: '@spartacus/checkout/base/components',
      },
      {
        className: 'CheckoutPaymentFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CheckoutReviewShippingComponent',
    importPath: '@spartacus/checkout/base/components',
    deprecatedParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'CheckoutDeliveryModesFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'CheckoutDeliveryAddressFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutStepService',
        importPath: '@spartacus/checkout/base/components',
      },
    ],
    removeParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'CheckoutDeliveryModesFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'CheckoutDeliveryAddressFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutStepService',
        importPath: '@spartacus/checkout/base/components',
      },
    ],
  },
  {
    class: 'CheckoutReviewSubmitComponent',
    importPath: '@spartacus/checkout/base/components',
    deprecatedParams: [
      {
        className: 'CheckoutDeliveryAddressFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'CheckoutPaymentFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutStepService',
        importPath: '@spartacus/checkout/base/components',
      },
      {
        className: 'CheckoutDeliveryModesFacade',
        importPath: '@spartacus/checkout/base/root',
      },
    ],
    removeParams: [
      {
        className: 'CheckoutDeliveryAddressFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'CheckoutPaymentFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutStepService',
        importPath: '@spartacus/checkout/base/components',
      },
      {
        className: 'CheckoutDeliveryModesFacade',
        importPath: '@spartacus/checkout/base/root',
      },
    ],
  },
  {
    class: 'CheckoutScheduledReplenishmentEventListener',
    importPath: '@spartacus/checkout/scheduled-replenishment/root',
    deprecatedParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CheckoutScheduledReplenishmentEventModule',
    importPath: '@spartacus/checkout/scheduled-replenishment/root',
    deprecatedParams: [
      {
        className: 'CheckoutScheduledReplenishmentEventListener',
        importPath: '@spartacus/checkout/scheduled-replenishment/root',
      },
    ],
    removeParams: [
      {
        className: 'CheckoutScheduledReplenishmentEventListener',
        importPath: '@spartacus/checkout/scheduled-replenishment/root',
      },
    ],
  },
  {
    class: 'CheckoutScheduledReplenishmentPlaceOrderComponent',
    importPath: '@spartacus/checkout/scheduled-replenishment/components',
    deprecatedParams: [
      {
        className: 'OrderFacade',
        importPath: '@spartacus/order/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UntypedFormBuilder',
        importPath: '@angular/forms',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'CheckoutReplenishmentFormService',
        importPath: '@spartacus/checkout/scheduled-replenishment/components',
      },
      {
        className: 'ScheduledReplenishmentOrderFacade',
        importPath: '@spartacus/order/root',
      },
    ],
    removeParams: [
      {
        className: 'OrderFacade',
        importPath: '@spartacus/order/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UntypedFormBuilder',
        importPath: '@angular/forms',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'CheckoutReplenishmentFormService',
        importPath: '@spartacus/checkout/scheduled-replenishment/components',
      },
      {
        className: 'ScheduledReplenishmentOrderFacade',
        importPath: '@spartacus/order/root',
      },
    ],
  },
  {
    class: 'CheckoutScheduleReplenishmentOrderComponent',
    importPath: '@spartacus/checkout/scheduled-replenishment/components',
    deprecatedParams: [
      {
        className: 'CheckoutReplenishmentFormService',
        importPath: '@spartacus/checkout/scheduled-replenishment/components',
      },
    ],
    removeParams: [
      {
        className: 'CheckoutReplenishmentFormService',
        importPath: '@spartacus/checkout/scheduled-replenishment/components',
      },
    ],
  },
  {
    class: 'CheckoutServiceDetailsEventListener',
    importPath: '@spartacus/s4-service/root',
    deprecatedParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CheckoutServiceDetailsEventModule',
    importPath: '@spartacus/s4-service/root',
    deprecatedParams: [
      {
        className: 'CheckoutServiceDetailsEventListener',
        importPath: '@spartacus/s4-service/root',
      },
    ],
    removeParams: [
      {
        className: 'CheckoutServiceDetailsEventListener',
        importPath: '@spartacus/s4-service/root',
      },
    ],
  },
  {
    class: 'CheckoutStepService',
    importPath: '@spartacus/checkout/base/components',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutConfig',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'RoutingConfigService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutConfig',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'RoutingConfigService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CheckoutStepsSetGuard',
    importPath: '@spartacus/checkout/base/components',
    deprecatedParams: [
      {
        className: 'CheckoutStepService',
        importPath: '@spartacus/checkout/base/components',
      },
      {
        className: 'RoutingConfigService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutDeliveryAddressFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'CheckoutPaymentFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'CheckoutDeliveryModesFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
    removeParams: [
      {
        className: 'CheckoutStepService',
        importPath: '@spartacus/checkout/base/components',
      },
      {
        className: 'RoutingConfigService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutDeliveryAddressFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'CheckoutPaymentFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'CheckoutDeliveryModesFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
  },
  {
    class: 'ClearCartComponent',
    importPath: '@spartacus/cart/base/components',
    deprecatedParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ClearCartDialogComponent',
    importPath: '@spartacus/cart/base/components',
    deprecatedParams: [
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'ClearCartDialogComponentService',
        importPath: '@spartacus/cart/base/components',
      },
    ],
    removeParams: [
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'ClearCartDialogComponentService',
        importPath: '@spartacus/cart/base/components',
      },
    ],
  },
  {
    class: 'ClearCartDialogComponentService',
    importPath: '@spartacus/cart/base/components',
    deprecatedParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'MultiCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'MultiCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ClientAuthenticationTokenService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'AuthConfigService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'AuthConfigService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ClientErrorHandlingService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'ClientTokenService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ClientTokenService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ClientTokenInterceptor',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'ClientTokenService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ClientErrorHandlingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ClientTokenService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ClientErrorHandlingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ClientTokenService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
    ],
  },
  {
    class: 'CloseAccountComponent',
    importPath: '@spartacus/user/profile/components',
    deprecatedParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'CloseAccountModalComponent',
    importPath: '@spartacus/user/profile/components',
    deprecatedParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserProfileFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserProfileFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'CmsComponentConnector',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'CmsStructureConfigService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CmsComponentAdapter',
        importPath: '@spartacus/core',
      },
      {
        className: 'CmsConfig',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'CmsStructureConfigService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CmsComponentAdapter',
        importPath: '@spartacus/core',
      },
      {
        className: 'CmsConfig',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CmsComponentsService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'CmsConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'Object',
        importPath: '',
      },
      {
        className: 'CmsFeaturesService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ConfigInitializerService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'CmsConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'Object',
        importPath: '',
      },
      {
        className: 'CmsFeaturesService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ConfigInitializerService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CmsFeaturesService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'ConfigInitializerService',
        importPath: '@spartacus/core',
      },
      {
        className: 'FeatureModulesService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ConfigInitializerService',
        importPath: '@spartacus/core',
      },
      {
        className: 'FeatureModulesService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CmsGuardsService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'CmsComponentsService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'UnifiedInjector',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'CmsComponentsService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'UnifiedInjector',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CmsI18nService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'CmsComponentsService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationChunkService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'CmsComponentsService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationChunkService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CmsInjectorService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'CmsComponentsService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'Injector',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'CmsComponentsService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'Injector',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'CmsPageConnector',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'CmsPageAdapter',
        importPath: '@spartacus/core',
      },
      {
        className: 'CmsStructureConfigService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'CmsPageAdapter',
        importPath: '@spartacus/core',
      },
      {
        className: 'CmsStructureConfigService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CmsPageGuard',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProtectedRoutesGuard',
        importPath: '@spartacus/core',
      },
      {
        className: 'CmsPageGuardService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'RoutingConfigService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProtectedRoutesGuard',
        importPath: '@spartacus/core',
      },
      {
        className: 'CmsPageGuardService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'RoutingConfigService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CmsPageGuardService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CmsRoutesService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'CmsI18nService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'CmsGuardsService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'CmsComponentsService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CmsRoutesService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'CmsI18nService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'CmsGuardsService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'CmsComponentsService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CmsService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CmsStructureConfigService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'CmsStructureConfig',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'CmsStructureConfig',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CmsTicketInterceptor',
    importPath: '@spartacus/smartedit/root',
    deprecatedParams: [
      {
        className: 'SmartEditLauncherService',
        importPath: '@spartacus/smartedit/root',
      },
    ],
    removeParams: [
      {
        className: 'SmartEditLauncherService',
        importPath: '@spartacus/smartedit/root',
      },
    ],
  },
  {
    class: 'CommonConfiguratorUtilsService',
    importPath: '@spartacus/product-configurator/common',
    deprecatedParams: [
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ComponentHandlerService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'ComponentHandler',
        importPath: '',
      },
    ],
    removeParams: [
      {
        className: 'ComponentHandler',
        importPath: '',
      },
    ],
  },
  {
    class: 'ComponentWrapperDirective',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'CmsComponentsService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'Injector',
        importPath: '@angular/core',
      },
      {
        className: 'DynamicAttributeService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Renderer2',
        importPath: '@angular/core',
      },
      {
        className: 'ComponentHandlerService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'CmsInjectorService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'CmsComponentsService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'Injector',
        importPath: '@angular/core',
      },
      {
        className: 'DynamicAttributeService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Renderer2',
        importPath: '@angular/core',
      },
      {
        className: 'ComponentHandlerService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'CmsInjectorService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ConfigInitializerService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'Config',
        importPath: '',
      },
      {
        className: 'any',
        importPath: '',
      },
      {
        className: 'Config',
        importPath: '',
      },
    ],
    removeParams: [
      {
        className: 'Config',
        importPath: '',
      },
      {
        className: 'any',
        importPath: '',
      },
      {
        className: 'Config',
        importPath: '',
      },
    ],
  },
  {
    class: 'ConfigModule',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'ConfigurationService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ConfigurationService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ConfigurableRoutesService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'Injector',
        importPath: '@angular/core',
      },
      {
        className: 'RoutingConfigService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UrlMatcherService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Injector',
        importPath: '@angular/core',
      },
      {
        className: 'RoutingConfigService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UrlMatcherService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ConfigurationService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'Config',
        importPath: '',
      },
      {
        className: 'Config',
        importPath: '',
      },
      {
        className: 'UnifiedInjector',
        importPath: '@spartacus/core',
      },
      {
        className: 'Config',
        importPath: '',
      },
    ],
    removeParams: [
      {
        className: 'Config',
        importPath: '',
      },
      {
        className: 'Config',
        importPath: '',
      },
      {
        className: 'UnifiedInjector',
        importPath: '@spartacus/core',
      },
      {
        className: 'Config',
        importPath: '',
      },
    ],
  },
  {
    class: 'ConfiguratorAddToCartButtonComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorCartService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorGroupsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OrderHistoryFacade',
        importPath: '@spartacus/order/root',
      },
      {
        className: 'CommonConfiguratorUtilsService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'IntersectionService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ConfiguratorQuantityService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorCartService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorGroupsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OrderHistoryFacade',
        importPath: '@spartacus/order/root',
      },
      {
        className: 'CommonConfiguratorUtilsService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'IntersectionService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ConfiguratorQuantityService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorAttributeCheckBoxComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorAttributeCompositionContext',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorAttributeCompositionContext',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorAttributeCheckBoxListComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorAttributeQuantityService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorAttributeCompositionContext',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorAttributeQuantityService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorAttributeCompositionContext',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorAttributeCompositionDirective',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'ConfiguratorAttributeCompositionConfig',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'ConfiguratorAttributeCompositionConfig',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorAttributeDropDownComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorAttributeQuantityService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfiguratorAttributeCompositionContext',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorAttributeQuantityService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfiguratorAttributeCompositionContext',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorAttributeFooterComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorAttributeCompositionContext',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorAttributeCompositionContext',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorAttributeHeaderComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorGroupsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorUISettingsConfig',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorAttributeCompositionContext',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorGroupsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorUISettingsConfig',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorAttributeCompositionContext',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorAttributeInputFieldComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorUISettingsConfig',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorAttributeCompositionContext',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorUISettingsConfig',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorAttributeCompositionContext',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorAttributeMultiSelectionBaseComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorAttributeQuantityService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorAttributeCompositionContext',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorAttributeQuantityService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorAttributeCompositionContext',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorAttributeMultiSelectionImageComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorAttributeCompositionContext',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorAttributeCompositionContext',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorAttributeNumericInputFieldComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorAttributeNumericInputFieldService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorUISettingsConfig',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfiguratorAttributeCompositionContext',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorAttributeNumericInputFieldService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorUISettingsConfig',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfiguratorAttributeCompositionContext',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorAttributeProductCardComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
      {
        className: 'KeyboardFocusService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
      {
        className: 'KeyboardFocusService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ConfiguratorAttributeQuantityComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorUISettingsConfig',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorUISettingsConfig',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorAttributeRadioButtonComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorAttributeQuantityService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfiguratorAttributeCompositionContext',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorAttributeQuantityService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfiguratorAttributeCompositionContext',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorAttributeReadOnlyComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfiguratorAttributeCompositionContext',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfiguratorAttributeCompositionContext',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorAttributeSingleSelectionBaseComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorAttributeQuantityService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfiguratorAttributeCompositionContext',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorAttributeQuantityService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfiguratorAttributeCompositionContext',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorAttributeSingleSelectionBundleDropdownComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorAttributeQuantityService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfiguratorAttributeCompositionContext',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorAttributeQuantityService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfiguratorAttributeCompositionContext',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorAttributeSingleSelectionImageComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorAttributeCompositionContext',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorAttributeCompositionContext',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorBadRequestHandler',
    importPath: '@spartacus/product-configurator/rulebased/root',
    deprecatedParams: [
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ConfiguratorCartEntryBundleInfoComponent',
    importPath: '@spartacus/product-configurator/common',
    deprecatedParams: [
      {
        className: 'CommonConfiguratorUtilsService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'ConfiguratorCartEntryBundleInfoService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'BreakpointService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CartItemContext',
        importPath: '@spartacus/cart/base/root',
      },
    ],
    removeParams: [
      {
        className: 'CommonConfiguratorUtilsService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'ConfiguratorCartEntryBundleInfoService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'BreakpointService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CartItemContext',
        importPath: '@spartacus/cart/base/root',
      },
    ],
  },
  {
    class: 'ConfiguratorCartEntryInfoComponent',
    importPath: '@spartacus/product-configurator/common',
    deprecatedParams: [
      {
        className: 'CartItemContext',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'CommonConfiguratorUtilsService',
        importPath: '@spartacus/product-configurator/common',
      },
    ],
    removeParams: [
      {
        className: 'CartItemContext',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'CommonConfiguratorUtilsService',
        importPath: '@spartacus/product-configurator/common',
      },
    ],
  },
  {
    class: 'ConfiguratorCartService',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'CommonConfiguratorUtilsService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'CheckoutQueryFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfiguratorUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'CommonConfiguratorUtilsService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'CheckoutQueryFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfiguratorUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorCommonsService',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'CommonConfiguratorUtilsService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'ConfiguratorCartService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'ConfiguratorUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'CommonConfiguratorUtilsService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'ConfiguratorCartService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'ConfiguratorUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorConflictAndErrorMessagesComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
    ],
  },
  {
    class: 'ConfiguratorConflictSolverDialogComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'KeyboardFocusService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'KeyboardFocusService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ConfiguratorConflictSolverDialogLauncherService',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'ConfiguratorGroupsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'ConfiguratorGroupsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorConflictSolverDialogModule',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorConflictSolverDialogLauncherService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorConflictSolverDialogLauncherService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorExitButtonComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'BreakpointService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'Location',
        importPath: '@angular/common',
      },
    ],
    removeParams: [
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'BreakpointService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'Location',
        importPath: '@angular/common',
      },
    ],
  },
  {
    class: 'ConfiguratorFormComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorGroupsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'ConfiguratorExpertModeService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorGroupsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'ConfiguratorExpertModeService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ConfiguratorGroupComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorGroupsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorExpertModeService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorGroupsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorExpertModeService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorGroupMenuComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorGroupsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'HamburgerMenuService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorGroupMenuService',
        importPath: '',
      },
      {
        className: 'DirectionService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfiguratorExpertModeService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorGroupsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'HamburgerMenuService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorGroupMenuService',
        importPath: '',
      },
      {
        className: 'DirectionService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfiguratorExpertModeService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorGroupsService',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorGroupStatusService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorGroupStatusService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorGroupStatusService',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'ConfiguratorUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'ConfiguratorUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorGroupTitleComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorGroupsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'ConfiguratorExpertModeService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'BreakpointService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'HamburgerMenuService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorGroupsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'ConfiguratorExpertModeService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'BreakpointService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'HamburgerMenuService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ConfiguratorIssuesNotificationComponent',
    importPath: '@spartacus/product-configurator/common',
    deprecatedParams: [
      {
        className: 'CommonConfiguratorUtilsService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'CartItemContext',
        importPath: '@spartacus/cart/base/root',
      },
    ],
    removeParams: [
      {
        className: 'CommonConfiguratorUtilsService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'CartItemContext',
        importPath: '@spartacus/cart/base/root',
      },
    ],
  },
  {
    class: 'ConfiguratorLogoutEventListener',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfiguratorExpertModeService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfiguratorExpertModeService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorOverviewAttributeComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'BreakpointService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'BreakpointService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ConfiguratorOverviewBundleAttributeComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ConfiguratorOverviewFilterBarComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorOverviewFilterButtonComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
    ],
    removeParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
    ],
  },
  {
    class: 'ConfiguratorOverviewFilterComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorOverviewFilterDialogComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ConfiguratorOverviewFormComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorOverviewMenuComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorOverviewNotificationBannerComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'CommonConfiguratorUtilsService',
        importPath: '@spartacus/product-configurator/common',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'CommonConfiguratorUtilsService',
        importPath: '@spartacus/product-configurator/common',
      },
    ],
  },
  {
    class: 'ConfiguratorOverviewSidebarComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorPreviousNextButtonsComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorGroupsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorGroupsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorPriceComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'DirectionService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'DirectionService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ConfiguratorPriceSummaryComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
    ],
  },
  {
    class: 'ConfiguratorProductTitleComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfiguratorExpertModeService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfiguratorExpertModeService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorRestartDialogComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ConfiguratorRouterExtractorService',
    importPath: '@spartacus/product-configurator/common',
    deprecatedParams: [
      {
        className: 'CommonConfiguratorUtilsService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'CommonConfiguratorUtilsService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ConfiguratorRouterListener',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorCartService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfiguratorQuantityService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorCartService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfiguratorQuantityService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorRouterModule',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorRouterListener',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorRouterListener',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorShowMoreComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'ConfiguratorShowOptionsComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorStorefrontUtilsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorStorefrontUtilsService',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorGroupsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'KeyboardFocusService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorGroupsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'KeyboardFocusService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ConfiguratorTabBarComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorTextfieldAddToCartButtonComponent',
    importPath: '@spartacus/product-configurator/textfield',
    deprecatedParams: [
      {
        className: 'ConfiguratorTextfieldService',
        importPath: '',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorTextfieldService',
        importPath: '',
      },
    ],
  },
  {
    class: 'ConfiguratorTextfieldFormComponent',
    importPath: '@spartacus/product-configurator/textfield',
    deprecatedParams: [
      {
        className: 'ConfiguratorTextfieldService',
        importPath: '',
      },
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorTextfieldService',
        importPath: '',
      },
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
    ],
  },
  {
    class: 'ConfiguratorUpdateMessageComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'ConfiguratorMessageConfig',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'ConfiguratorMessageConfig',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfiguratorVariantCarouselComponent',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'ConfiguratorCommonsService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'ConfigureCartEntryComponent',
    importPath: '@spartacus/product-configurator/common',
    deprecatedParams: [
      {
        className: 'CommonConfiguratorUtilsService',
        importPath: '@spartacus/product-configurator/common',
      },
    ],
    removeParams: [
      {
        className: 'CommonConfiguratorUtilsService',
        importPath: '@spartacus/product-configurator/common',
      },
    ],
  },
  {
    class: 'ConfigureProductComponent',
    importPath: '@spartacus/product-configurator/common',
    deprecatedParams: [
      {
        className: 'ProductListItemContext',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'CurrentProductService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'ProductListItemContext',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'CurrentProductService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ConfirmationMessageComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'MessageData',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'any',
        importPath: '',
      },
      {
        className: 'MessageService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
    removeParams: [
      {
        className: 'MessageData',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'any',
        importPath: '',
      },
      {
        className: 'MessageService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
  },
  {
    class: 'ConsentManagementComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'UserConsentService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AnonymousConsentsConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'AnonymousConsentsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConsentManagementComponentService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'UserConsentService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AnonymousConsentsConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'AnonymousConsentsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConsentManagementComponentService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ConsentManagementComponentService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'AnonymousConsentsConfig',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'AnonymousConsentsConfig',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ConsentReferenceInterceptor',
    importPath: '@spartacus/cds',
    deprecatedParams: [
      {
        className: 'ProfileTagEventService',
        importPath: '@spartacus/cds',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ProfileTagEventService',
        importPath: '@spartacus/cds',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ConsentService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'AnonymousConsentsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserConsentService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'AnonymousConsentsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserConsentService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ConsignmentTrackingComponent',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'OrderHistoryFacade',
        importPath: '@spartacus/order/root',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'OrderHistoryFacade',
        importPath: '@spartacus/order/root',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'ContentPageMetaResolver',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'BasePageMetaResolver',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'BasePageMetaResolver',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ContextService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'RoutingContextService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'RoutingContextService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ConverterService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'UnifiedInjector',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'UnifiedInjector',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CostCenterBudgetListService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'CostCenterService',
        importPath: '@spartacus/organization/administration/core',
      },
      {
        className: 'BudgetService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'CostCenterService',
        importPath: '@spartacus/organization/administration/core',
      },
      {
        className: 'BudgetService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'CostCenterConnector',
    importPath: '@spartacus/organization/administration/core',
    deprecatedParams: [
      {
        className: 'CostCenterAdapter',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'CostCenterAdapter',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'CostCenterDetailsComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
    removeParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
  },
  {
    class: 'CostCenterFormComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
      {
        className: 'CurrencyService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
      {
        className: 'CurrencyService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CostCenterListService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'CostCenterService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'CostCenterService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'CostCenterService',
    importPath: '@spartacus/organization/administration/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CouponCardComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'MyCouponsComponentService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'MyCouponsComponentService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'CouponClaimComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'CustomerCouponService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'CustomerCouponService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CouponDialogComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'CpqConfiguratorNormalizer',
    importPath: '@spartacus/product-configurator/rulebased/cpq',
    deprecatedParams: [
      {
        className: 'CpqConfiguratorNormalizerUtilsService',
        importPath: '@spartacus/product-configurator/rulebased/cpq',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'CpqConfiguratorNormalizerUtilsService',
        importPath: '@spartacus/product-configurator/rulebased/cpq',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CpqConfiguratorNormalizerUtilsService',
    importPath: '@spartacus/product-configurator/rulebased/cpq',
    deprecatedParams: [
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CpqConfiguratorOccAdapter',
    importPath: '@spartacus/product-configurator/rulebased/cpq',
    deprecatedParams: [
      {
        className: 'CpqConfiguratorOccService',
        importPath: '@spartacus/product-configurator/rulebased/cpq',
      },
    ],
    removeParams: [
      {
        className: 'CpqConfiguratorOccService',
        importPath: '@spartacus/product-configurator/rulebased/cpq',
      },
    ],
  },
  {
    class: 'CpqConfiguratorOccService',
    importPath: '@spartacus/product-configurator/rulebased/cpq',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CpqConfiguratorOverviewNormalizer',
    importPath: '@spartacus/product-configurator/rulebased/cpq',
    deprecatedParams: [
      {
        className: 'CpqConfiguratorNormalizerUtilsService',
        importPath: '@spartacus/product-configurator/rulebased/cpq',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'CpqConfiguratorNormalizerUtilsService',
        importPath: '@spartacus/product-configurator/rulebased/cpq',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CpqQuoteDiscountComponent',
    importPath: '@spartacus/cpq-quote/cpq-quote-discount',
    deprecatedParams: [
      {
        className: 'CartItemContext',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'CpqQuoteService',
        importPath: '@spartacus/cpq-quote',
        importPaths: [
          '@spartacus/cpq-quote',
          '@spartacus/cpq-quote/cpq-quote-discount',
        ],
      },
    ],
    removeParams: [
      {
        className: 'CartItemContext',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'CpqQuoteService',
        importPath: '@spartacus/cpq-quote',
        importPaths: [
          '@spartacus/cpq-quote',
          '@spartacus/cpq-quote/cpq-quote-discount',
        ],
      },
    ],
  },
  {
    class: 'CpqQuoteHeadingComponent',
    importPath: '@spartacus/cpq-quote/cpq-quote-discount',
    deprecatedParams: [
      {
        className: 'OutletContextData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CpqQuoteService',
        importPath: '@spartacus/cpq-quote',
        importPaths: [
          '@spartacus/cpq-quote',
          '@spartacus/cpq-quote/cpq-quote-discount',
        ],
      },
    ],
    removeParams: [
      {
        className: 'OutletContextData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CpqQuoteService',
        importPath: '@spartacus/cpq-quote',
        importPaths: [
          '@spartacus/cpq-quote',
          '@spartacus/cpq-quote/cpq-quote-discount',
        ],
      },
    ],
  },
  {
    class: 'CpqQuoteOfferComponent',
    importPath: '@spartacus/cpq-quote/cpq-quote-discount',
    deprecatedParams: [
      {
        className: 'CartItemContext',
        importPath: '@spartacus/cart/base/root',
      },
    ],
    removeParams: [
      {
        className: 'CartItemContext',
        importPath: '@spartacus/cart/base/root',
      },
    ],
  },
  {
    class: 'CpqQuoteSharedService',
    importPath: '@spartacus/cpq-quote/cpq-quote-discount',
    deprecatedParams: [
      {
        className: 'CpqQuoteService',
        importPath: '@spartacus/cpq-quote',
        importPaths: [
          '@spartacus/cpq-quote',
          '@spartacus/cpq-quote/cpq-quote-discount',
        ],
      },
    ],
    removeParams: [
      {
        className: 'CpqQuoteService',
        importPath: '@spartacus/cpq-quote',
        importPaths: [
          '@spartacus/cpq-quote',
          '@spartacus/cpq-quote/cpq-quote-discount',
        ],
      },
    ],
  },
  {
    class: 'CsAgentAuthService',
    importPath: '@spartacus/asm/root',
    deprecatedParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AsmAuthStorageService',
        importPath: '@spartacus/asm/root',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OAuthLibWrapperService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserAccountFacade',
        importPath: '@spartacus/user/account/root',
      },
    ],
    removeParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AsmAuthStorageService',
        importPath: '@spartacus/asm/root',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OAuthLibWrapperService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserAccountFacade',
        importPath: '@spartacus/user/account/root',
      },
    ],
  },
  {
    class: 'CSAgentLoginFormComponent',
    importPath: '@spartacus/asm/components',
    deprecatedParams: [
      {
        className: 'UntypedFormBuilder',
        importPath: '@angular/forms',
      },
    ],
    removeParams: [
      {
        className: 'UntypedFormBuilder',
        importPath: '@angular/forms',
      },
    ],
  },
  {
    class: 'CurrencyInitializer',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'CurrencyService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CurrencyStatePersistenceService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfigInitializerService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'CurrencyService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CurrencyStatePersistenceService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfigInitializerService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CurrencyService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'SiteContextConfig',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'SiteContextConfig',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CurrencyStatePersistenceService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'StatePersistenceService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CurrencyService',
        importPath: '@spartacus/core',
      },
      {
        className: 'SiteContextConfig',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'StatePersistenceService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CurrencyService',
        importPath: '@spartacus/core',
      },
      {
        className: 'SiteContextConfig',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CurrentBudgetService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'BudgetService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'BudgetService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'CurrentCostCenterService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CostCenterService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CostCenterService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'CurrentItemService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CurrentPermissionService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'PermissionService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'PermissionService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'CurrentProductService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CurrentUnitAddressService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'CurrentUnitService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'CurrentUnitUserService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'CurrentUserGroupService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserGroupService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserGroupService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'CurrentUserService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'CustomerCouponConnector',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'CustomerCouponAdapter',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'CustomerCouponAdapter',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CustomerCouponService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CustomerEmulationComponent',
    importPath: '@spartacus/asm/components',
    deprecatedParams: [
      {
        className: 'AsmComponentService',
        importPath: '@spartacus/asm/components',
      },
      {
        className: 'UserAccountFacade',
        importPath: '@spartacus/user/account/root',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'FeatureModulesService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'AsmComponentService',
        importPath: '@spartacus/asm/components',
      },
      {
        className: 'UserAccountFacade',
        importPath: '@spartacus/user/account/root',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'FeatureModulesService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CustomerListComponent',
    importPath: '@spartacus/asm/components',
    deprecatedParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'BreakpointService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'AsmConfig',
        importPath: '@spartacus/asm/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AsmCustomerListFacade',
        importPath: '@spartacus/asm/root',
      },
      {
        className: 'OccConfig',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'BreakpointService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'AsmConfig',
        importPath: '@spartacus/asm/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AsmCustomerListFacade',
        importPath: '@spartacus/asm/root',
      },
      {
        className: 'OccConfig',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CustomerSelectionComponent',
    importPath: '@spartacus/asm/components',
    deprecatedParams: [
      {
        className: 'UntypedFormBuilder',
        importPath: '@angular/forms',
      },
      {
        className: 'AsmService',
        importPath: '@spartacus/asm/core',
      },
      {
        className: 'AsmConfig',
        importPath: '@spartacus/asm/root',
      },
      {
        className: 'DirectionService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'UntypedFormBuilder',
        importPath: '@angular/forms',
      },
      {
        className: 'AsmService',
        importPath: '@spartacus/asm/core',
      },
      {
        className: 'AsmConfig',
        importPath: '@spartacus/asm/root',
      },
      {
        className: 'DirectionService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'CustomerTicketingCloseComponent',
    importPath: '@spartacus/customer-ticketing/components',
    deprecatedParams: [
      {
        className: 'CustomerTicketingFacade',
        importPath: '@spartacus/customer-ticketing/root',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'CustomerTicketingFacade',
        importPath: '@spartacus/customer-ticketing/root',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'CustomerTicketingConnector',
    importPath: '@spartacus/customer-ticketing/core',
    deprecatedParams: [
      {
        className: 'CustomerTicketingAdapter',
        importPath: '@spartacus/customer-ticketing/core',
      },
    ],
    removeParams: [
      {
        className: 'CustomerTicketingAdapter',
        importPath: '@spartacus/customer-ticketing/core',
      },
    ],
  },
  {
    class: 'CustomerTicketingCreateComponent',
    importPath: '@spartacus/customer-ticketing/components',
    deprecatedParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'CustomerTicketingDetailsComponent',
    importPath: '@spartacus/customer-ticketing/components',
    deprecatedParams: [
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CustomerTicketingFacade',
        importPath: '@spartacus/customer-ticketing/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CustomerTicketingFacade',
        importPath: '@spartacus/customer-ticketing/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CustomerTicketingDialogComponent',
    importPath: '@spartacus/customer-ticketing/components',
    deprecatedParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'CustomerTicketingConfig',
        importPath: '@spartacus/customer-ticketing/root',
      },
      {
        className: 'FilesFormValidators',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'CustomerTicketingFacade',
        importPath: '@spartacus/customer-ticketing/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'CustomerTicketingConfig',
        importPath: '@spartacus/customer-ticketing/root',
      },
      {
        className: 'FilesFormValidators',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'CustomerTicketingFacade',
        importPath: '@spartacus/customer-ticketing/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CustomerTicketingEventListener',
    importPath: '@spartacus/customer-ticketing/root',
    deprecatedParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CustomerTicketingEventModule',
    importPath: '@spartacus/customer-ticketing/root',
    deprecatedParams: [
      {
        className: 'CustomerTicketingEventListener',
        importPath: '@spartacus/customer-ticketing/root',
      },
    ],
    removeParams: [
      {
        className: 'CustomerTicketingEventListener',
        importPath: '@spartacus/customer-ticketing/root',
      },
    ],
  },
  {
    class: 'CustomerTicketingListComponent',
    importPath: '@spartacus/customer-ticketing/components',
    deprecatedParams: [
      {
        className: 'CustomerTicketingFacade',
        importPath: '@spartacus/customer-ticketing/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CustomerTicketingConfig',
        importPath: '@spartacus/customer-ticketing/root',
      },
    ],
    removeParams: [
      {
        className: 'CustomerTicketingFacade',
        importPath: '@spartacus/customer-ticketing/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CustomerTicketingConfig',
        importPath: '@spartacus/customer-ticketing/root',
      },
    ],
  },
  {
    class: 'CustomerTicketingMessagesComponent',
    importPath: '@spartacus/customer-ticketing/components',
    deprecatedParams: [
      {
        className: 'CustomerTicketingConfig',
        importPath: '@spartacus/customer-ticketing/root',
      },
      {
        className: 'CustomerTicketingFacade',
        importPath: '@spartacus/customer-ticketing/root',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'CustomerTicketingConfig',
        importPath: '@spartacus/customer-ticketing/root',
      },
      {
        className: 'CustomerTicketingFacade',
        importPath: '@spartacus/customer-ticketing/root',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CustomerTicketingPageMetaResolver',
    importPath: '@spartacus/customer-ticketing/core',
    deprecatedParams: [
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'BasePageMetaResolver',
        importPath: '@spartacus/core',
      },
      {
        className: 'CustomerTicketingFacade',
        importPath: '@spartacus/customer-ticketing/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'BasePageMetaResolver',
        importPath: '@spartacus/core',
      },
      {
        className: 'CustomerTicketingFacade',
        importPath: '@spartacus/customer-ticketing/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CustomerTicketingReopenComponent',
    importPath: '@spartacus/customer-ticketing/components',
    deprecatedParams: [
      {
        className: 'CustomerTicketingFacade',
        importPath: '@spartacus/customer-ticketing/root',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'CustomerTicketingFacade',
        importPath: '@spartacus/customer-ticketing/root',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'CustomerTicketingService',
    importPath: '@spartacus/customer-ticketing/core',
    deprecatedParams: [
      {
        className: 'QueryService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CustomerTicketingConnector',
        importPath: '@spartacus/customer-ticketing/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'QueryService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CustomerTicketingConnector',
        importPath: '@spartacus/customer-ticketing/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CxDatePipe',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'CxNumericPipe',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'DatePickerComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'DatePickerService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'DatePickerService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'DebugInterceptor',
    importPath: '@spartacus/cds',
    deprecatedParams: [
      {
        className: 'ProfileTagEventService',
        importPath: '@spartacus/cds',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ProfileTagEventService',
        importPath: '@spartacus/cds',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'DefaultPointOfServiceEffect',
    importPath: '@spartacus/pickup-in-store/core',
    deprecatedParams: [
      {
        className: 'Actions',
        importPath: '@ngrx/effects',
      },
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserProfileFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Actions',
        importPath: '@ngrx/effects',
      },
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserProfileFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'DefaultRoutePageMetaResolver',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'DeferLoaderService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'Object',
        importPath: '',
      },
      {
        className: 'LayoutConfig',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'IntersectionService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'Object',
        importPath: '',
      },
      {
        className: 'LayoutConfig',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'IntersectionService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'DeleteItemComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'MessageService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
    removeParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'MessageService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
  },
  {
    class: 'DeliveryModeDatePickerComponent',
    importPath: '@spartacus/requested-delivery-date/root',
    deprecatedParams: [
      {
        className: 'CxDatePipe',
        importPath: '@spartacus/core',
      },
      {
        className: 'RequestedDeliveryDateFacade',
        importPath: '@spartacus/requested-delivery-date/root',
      },
      {
        className: 'DateValidationService',
        importPath: '',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OutletContextData',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'CxDatePipe',
        importPath: '@spartacus/core',
      },
      {
        className: 'RequestedDeliveryDateFacade',
        importPath: '@spartacus/requested-delivery-date/root',
      },
      {
        className: 'DateValidationService',
        importPath: '',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OutletContextData',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'DirectionService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'ConfigInitializerService',
        importPath: '@spartacus/core',
      },
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ConfigInitializerService',
        importPath: '@spartacus/core',
      },
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'DisableInfoComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'DisableInfoService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
    removeParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'DisableInfoService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
  },
  {
    class: 'DpCheckoutPaymentService',
    importPath: '@spartacus/digital-payments',
    deprecatedParams: [
      {
        className: 'DigitalPaymentsAdapter',
        importPath: '',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
      {
        className: 'QueryService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'DigitalPaymentsAdapter',
        importPath: '',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
      {
        className: 'QueryService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'DynamicAttributeService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'UnifiedInjector',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'UnifiedInjector',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ExportCsvFileService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'FileDownloadService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'FileDownloadService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ExportOrderEntriesComponent',
    importPath: '@spartacus/cart/import-export/components',
    deprecatedParams: [
      {
        className: 'ExportOrderEntriesToCsvService',
        importPath: '@spartacus/cart/import-export/components',
      },
      {
        className: 'ContextService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'ExportOrderEntriesToCsvService',
        importPath: '@spartacus/cart/import-export/components',
      },
      {
        className: 'ContextService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ExportOrderEntriesToCsvService',
    importPath: '@spartacus/cart/import-export/components',
    deprecatedParams: [
      {
        className: 'ExportCsvFileService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ImportExportConfig',
        importPath: '@spartacus/cart/import-export/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ExportCsvFileService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ImportExportConfig',
        importPath: '@spartacus/cart/import-export/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ExpressCheckoutService',
    importPath: '@spartacus/checkout/base/components',
    deprecatedParams: [
      {
        className: 'UserAddressService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserPaymentService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutDeliveryAddressFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'CheckoutPaymentFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'CheckoutConfigService',
        importPath: '@spartacus/checkout/base/components',
      },
      {
        className: 'CheckoutDeliveryModesFacade',
        importPath: '@spartacus/checkout/base/root',
      },
    ],
    removeParams: [
      {
        className: 'UserAddressService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserPaymentService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutDeliveryAddressFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'CheckoutPaymentFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'CheckoutConfigService',
        importPath: '@spartacus/checkout/base/components',
      },
      {
        className: 'CheckoutDeliveryModesFacade',
        importPath: '@spartacus/checkout/base/root',
      },
    ],
  },
  {
    class: 'ExternalRoutesGuard',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'Object',
        importPath: '',
      },
    ],
    removeParams: [
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'Object',
        importPath: '',
      },
    ],
  },
  {
    class: 'ExternalRoutesService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'ExternalRoutesConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'UrlMatcherService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Injector',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'ExternalRoutesConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'UrlMatcherService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Injector',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'FacadeFactoryService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'FeatureModulesService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Injector',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'FeatureModulesService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Injector',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'FacetComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'FacetService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'FacetService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'FacetListComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'FacetService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'Renderer2',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'FacetService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'Renderer2',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'FacetService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'ProductFacetService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'ProductFacetService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'FeatureConfigService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'FeaturesConfig',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'FeaturesConfig',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'FeatureDirective',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'TemplateRef',
        importPath: '@angular/core',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'FeatureConfigService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'TemplateRef',
        importPath: '@angular/core',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'FeatureConfigService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'FeatureLevelDirective',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'TemplateRef',
        importPath: '@angular/core',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'FeatureConfigService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'TemplateRef',
        importPath: '@angular/core',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'FeatureConfigService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'FeatureModulesService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'CmsConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'LazyModulesService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'CmsConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'LazyModulesService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'FocusableCarouselItemDirective',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'LoggerService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'LoggerService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'FocusDirective',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'KeyboardFocusService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'Renderer2',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'KeyboardFocusService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'Renderer2',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'FooterNavigationComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'NavigationService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'NavigationService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ForbiddenHandler',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ForgotPasswordComponent',
    importPath: '@spartacus/user/profile/components',
    deprecatedParams: [
      {
        className: 'ForgotPasswordComponentService',
        importPath: '@spartacus/user/profile/components',
      },
    ],
    removeParams: [
      {
        className: 'ForgotPasswordComponentService',
        importPath: '@spartacus/user/profile/components',
      },
    ],
  },
  {
    class: 'ForgotPasswordComponentService',
    importPath: '@spartacus/user/profile/components',
    deprecatedParams: [
      {
        className: 'UserPasswordFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthConfigService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'UserPasswordFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthConfigService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'FormComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'MessageService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
    removeParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'MessageService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
  },
  {
    class: 'FormErrorsComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'FutureStockAccordionComponent',
    importPath: '@spartacus/product/future-stock/components',
    deprecatedParams: [
      {
        className: 'FutureStockFacade',
        importPath: '@spartacus/product/future-stock/root',
      },
    ],
    removeParams: [
      {
        className: 'FutureStockFacade',
        importPath: '@spartacus/product/future-stock/root',
      },
    ],
  },
  {
    class: 'FutureStockConnector',
    importPath: '@spartacus/product/future-stock/core',
    deprecatedParams: [
      {
        className: 'FutureStockAdapter',
        importPath: '@spartacus/product/future-stock/core',
      },
    ],
    removeParams: [
      {
        className: 'FutureStockAdapter',
        importPath: '@spartacus/product/future-stock/core',
      },
    ],
  },
  {
    class: 'FutureStockService',
    importPath: '@spartacus/product/future-stock/core',
    deprecatedParams: [
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'FutureStockConnector',
        importPath: '@spartacus/product/future-stock/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'FutureStockConnector',
        importPath: '@spartacus/product/future-stock/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'GenericLinkComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'Router',
        importPath: '@angular/router',
      },
      {
        className: 'GenericLinkComponentService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'Router',
        importPath: '@angular/router',
      },
      {
        className: 'GenericLinkComponentService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'GigyaRaasComponent',
    importPath: '@spartacus/cdc/components',
    deprecatedParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'BaseSiteService',
        importPath: '@spartacus/core',
      },
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CdcConfig',
        importPath: '@spartacus/cdc/root',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'CdcJsService',
        importPath: '@spartacus/cdc/root',
      },
      {
        className: 'NgZone',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'BaseSiteService',
        importPath: '@spartacus/core',
      },
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CdcConfig',
        importPath: '@spartacus/cdc/root',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'CdcJsService',
        importPath: '@spartacus/cdc/root',
      },
      {
        className: 'NgZone',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'GlobalMessageComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'GlobalMessageService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
    ],
  },
  {
    class: 'GoogleMapRendererService',
    importPath: '@spartacus/storefinder/core',
    deprecatedParams: [
      {
        className: 'StoreFinderConfig',
        importPath: '@spartacus/storefinder/core',
      },
      {
        className: 'StoreFinderService',
        importPath: '@spartacus/storefinder/core',
      },
      {
        className: 'ScriptLoader',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'StoreFinderConfig',
        importPath: '@spartacus/storefinder/core',
      },
      {
        className: 'StoreFinderService',
        importPath: '@spartacus/storefinder/core',
      },
      {
        className: 'ScriptLoader',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'GtmCollectorService',
    importPath: '@spartacus/tracking/tms/gtm',
    deprecatedParams: [
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'HamburgerMenuComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'HamburgerMenuService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'HamburgerMenuService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'HamburgerMenuService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'Router',
        importPath: '@angular/router',
      },
    ],
    removeParams: [
      {
        className: 'Router',
        importPath: '@angular/router',
      },
    ],
  },
  {
    class: 'HomePageEventBuilder',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'HomePageEventModule',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'HomePageEventBuilder',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'HomePageEventBuilder',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'HttpErrorHandler',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Object',
        importPath: '',
      },
    ],
    removeParams: [
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Object',
        importPath: '',
      },
    ],
  },
  {
    class: 'HttpTimeoutInterceptor',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'OccConfig',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'OccConfig',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'I18nConfigInitializer',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'ConfigInitializerService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ConfigInitializerService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'I18nextBackendService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'I18nextBackendInitializer',
        importPath: '',
      },
    ],
    removeParams: [
      {
        className: 'I18nextBackendInitializer',
        importPath: '',
      },
    ],
  },
  {
    class: 'I18nextHttpBackendInitializer',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'i18n',
        importPath: 'i18next',
      },
      {
        className: 'I18nextHttpBackendClient',
        importPath: '@spartacus/core',
      },
      {
        className: 'I18nConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'i18n',
        importPath: 'i18next',
      },
      {
        className: 'I18nextHttpBackendClient',
        importPath: '@spartacus/core',
      },
      {
        className: 'I18nConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'I18nextInitializer',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'i18n',
        importPath: 'i18next',
      },
      {
        className: 'I18nConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'I18nextBackendService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'i18n',
        importPath: 'i18next',
      },
      {
        className: 'I18nConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'I18nextBackendService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'I18nextResourcesToBackendInitializer',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'I18nConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'i18n',
        importPath: 'i18next',
      },
    ],
    removeParams: [
      {
        className: 'I18nConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'i18n',
        importPath: 'i18next',
      },
    ],
  },
  {
    class: 'I18nextTranslationService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'I18nConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationChunkService',
        importPath: '@spartacus/core',
      },
      {
        className: 'i18n',
        importPath: 'i18next',
      },
    ],
    removeParams: [
      {
        className: 'I18nConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationChunkService',
        importPath: '@spartacus/core',
      },
      {
        className: 'i18n',
        importPath: 'i18next',
      },
    ],
  },
  {
    class: 'IconComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'IconLoaderService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'Renderer2',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'IconLoaderService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'Renderer2',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'IconLoaderService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'IconConfig',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'DomSanitizer',
        importPath: '@angular/platform-browser',
      },
    ],
    removeParams: [
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'IconConfig',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'DomSanitizer',
        importPath: '@angular/platform-browser',
      },
    ],
  },
  {
    class: 'ImportCsvFileService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'FileReaderService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'FileReaderService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ImportEntriesDialogComponent',
    importPath: '@spartacus/cart/import-export/components',
    deprecatedParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ImportEntriesFormComponent',
    importPath: '@spartacus/cart/import-export/components',
    deprecatedParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ImportProductsFromCsvService',
        importPath: '@spartacus/cart/import-export/components',
      },
      {
        className: 'ImportCsvFileService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'FilesFormValidators',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ImportExportConfig',
        importPath: '@spartacus/cart/import-export/core',
      },
    ],
    removeParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ImportProductsFromCsvService',
        importPath: '@spartacus/cart/import-export/components',
      },
      {
        className: 'ImportCsvFileService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'FilesFormValidators',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ImportExportConfig',
        importPath: '@spartacus/cart/import-export/core',
      },
    ],
  },
  {
    class: 'ImportExportOrderEntriesComponent',
    importPath: '@spartacus/cart/import-export/components',
    deprecatedParams: [
      {
        className: 'ContextService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'ContextService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ImportOrderEntriesComponent',
    importPath: '@spartacus/cart/import-export/components',
    deprecatedParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ContextService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ContextService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ImportToNewSavedCartFormComponent',
    importPath: '@spartacus/cart/import-export/components',
    deprecatedParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ImportProductsFromCsvService',
        importPath: '@spartacus/cart/import-export/components',
      },
      {
        className: 'ImportCsvFileService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'FilesFormValidators',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ImportExportConfig',
        importPath: '@spartacus/cart/import-export/core',
      },
      {
        className: 'CxDatePipe',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ImportProductsFromCsvService',
        importPath: '@spartacus/cart/import-export/components',
      },
      {
        className: 'ImportCsvFileService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'FilesFormValidators',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ImportExportConfig',
        importPath: '@spartacus/cart/import-export/core',
      },
      {
        className: 'CxDatePipe',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'InlineRenderStrategy',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'any',
        importPath: '',
      },
      {
        className: 'RendererFactory2',
        importPath: '',
      },
    ],
    removeParams: [
      {
        className: 'any',
        importPath: '',
      },
      {
        className: 'RendererFactory2',
        importPath: '',
      },
    ],
  },
  {
    class: 'InlineRootRenderStrategy',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'any',
        importPath: '',
      },
      {
        className: 'RendererFactory2',
        importPath: '',
      },
      {
        className: 'Injector',
        importPath: '',
      },
    ],
    removeParams: [
      {
        className: 'any',
        importPath: '',
      },
      {
        className: 'RendererFactory2',
        importPath: '',
      },
      {
        className: 'Injector',
        importPath: '',
      },
    ],
  },
  {
    class: 'InnerComponentsHostDirective',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'CmsComponentsService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'Injector',
        importPath: '@angular/core',
      },
      {
        className: 'DynamicAttributeService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Renderer2',
        importPath: '@angular/core',
      },
      {
        className: 'ComponentHandlerService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'CmsInjectorService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'CmsComponentsService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'Injector',
        importPath: '@angular/core',
      },
      {
        className: 'DynamicAttributeService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Renderer2',
        importPath: '@angular/core',
      },
      {
        className: 'ComponentHandlerService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'CmsInjectorService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'IntersectionService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'LayoutConfig',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'LayoutConfig',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'InvoicesListComponent',
    importPath: '@spartacus/pdf-invoices/components',
    deprecatedParams: [
      {
        className: 'PDFInvoicesFacade',
        importPath: '@spartacus/pdf-invoices/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'FileDownloadService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'PDFInvoicesFacade',
        importPath: '@spartacus/pdf-invoices/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'FileDownloadService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ItemActiveDirective',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'MessageService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
    removeParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'MessageService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
  },
  {
    class: 'ItemExistsDirective',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'MessageService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
    removeParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'MessageService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
  },
  {
    class: 'ItemService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'CurrentItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'FormService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
    removeParams: [
      {
        className: 'CurrentItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'FormService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
  },
  {
    class: 'JsonLdDirective',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'Renderer2',
        importPath: '@angular/core',
      },
      {
        className: 'JsonLdScriptFactory',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'Renderer2',
        importPath: '@angular/core',
      },
      {
        className: 'JsonLdScriptFactory',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'JsonLdProductReviewBuilder',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'ProductReviewService',
        importPath: '@spartacus/core',
      },
      {
        className: 'SeoConfig',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'ProductReviewService',
        importPath: '@spartacus/core',
      },
      {
        className: 'SeoConfig',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'JsonLdScriptFactory',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'string',
        importPath: '',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'RendererFactory2',
        importPath: '@angular/core',
      },
      {
        className: 'SeoConfig',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'string',
        importPath: '',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'RendererFactory2',
        importPath: '@angular/core',
      },
      {
        className: 'SeoConfig',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'LanguageInitializer',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'LanguageStatePersistenceService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfigInitializerService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'LanguageStatePersistenceService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfigInitializerService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'LanguageService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'SiteContextConfig',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'SiteContextConfig',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'LanguageStatePersistenceService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'StatePersistenceService',
        importPath: '@spartacus/core',
      },
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'SiteContextConfig',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'StatePersistenceService',
        importPath: '@spartacus/core',
      },
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'SiteContextConfig',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'LaunchDialogService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'LaunchRenderStrategy',
        importPath: '',
      },
      {
        className: 'LayoutConfig',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'LaunchRenderStrategy',
        importPath: '',
      },
      {
        className: 'LayoutConfig',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'LaunchRenderStrategy',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'any',
        importPath: '',
      },
      {
        className: 'RendererFactory2',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'any',
        importPath: '',
      },
      {
        className: 'RendererFactory2',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'LazyComponentHandler',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'DefaultComponentHandler',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'DefaultComponentHandler',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'LazyModulesService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'Compiler',
        importPath: '@angular/core',
      },
      {
        className: 'Injector',
        importPath: '@angular/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Compiler',
        importPath: '@angular/core',
      },
      {
        className: 'Injector',
        importPath: '@angular/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'LinkCellComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'OutletContextData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
    removeParams: [
      {
        className: 'OutletContextData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
  },
  {
    class: 'LinkComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ListComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'ListService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
    removeParams: [
      {
        className: 'ListService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
  },
  {
    class: 'ListService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'LoadingScopesService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'OccConfig',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'OccConfig',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'LoginComponent',
    importPath: '@spartacus/user/account/components',
    deprecatedParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserAccountFacade',
        importPath: '@spartacus/user/account/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserAccountFacade',
        importPath: '@spartacus/user/account/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'LoginFormComponent',
    importPath: '@spartacus/user/account/components',
    deprecatedParams: [
      {
        className: 'LoginFormComponentService',
        importPath: '@spartacus/user/account/components',
      },
    ],
    removeParams: [
      {
        className: 'LoginFormComponentService',
        importPath: '@spartacus/user/account/components',
      },
    ],
  },
  {
    class: 'LoginFormComponentService',
    importPath: '@spartacus/user/account/components',
    deprecatedParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'LoginGuard',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthConfigService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CmsPageGuard',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthConfigService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CmsPageGuard',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'LoginRegisterComponent',
    importPath: '@spartacus/user/account/components',
    deprecatedParams: [
      {
        className: 'ActivatedRoute',
        importPath: '@angular/router',
      },
    ],
    removeParams: [
      {
        className: 'ActivatedRoute',
        importPath: '@angular/router',
      },
    ],
  },
  {
    class: 'LogoutGuard',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CmsService',
        importPath: '',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProtectedRoutesService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
    ],
    removeParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CmsService',
        importPath: '',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProtectedRoutesService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
    ],
  },
  {
    class: 'MediaComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'MediaService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'MediaService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'MediaService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'Config',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Config',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'MerchandisingCarouselComponent',
    importPath: '@spartacus/cds',
    deprecatedParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'MerchandisingCarouselComponentService',
        importPath: '@spartacus/cds',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'IntersectionService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'MerchandisingCarouselComponentService',
        importPath: '@spartacus/cds',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'IntersectionService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'MerchandisingCarouselComponentService',
    importPath: '@spartacus/cds',
    deprecatedParams: [
      {
        className: 'CdsMerchandisingProductService',
        importPath: '@spartacus/cds',
      },
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProfileTagEventService',
        importPath: '@spartacus/cds',
      },
      {
        className: 'CdsConfig',
        importPath: '@spartacus/cds',
      },
    ],
    removeParams: [
      {
        className: 'CdsMerchandisingProductService',
        importPath: '@spartacus/cds',
      },
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProfileTagEventService',
        importPath: '@spartacus/cds',
      },
      {
        className: 'CdsConfig',
        importPath: '@spartacus/cds',
      },
    ],
  },
  {
    class: 'MerchandisingStrategyConnector',
    importPath: '@spartacus/cds',
    deprecatedParams: [
      {
        className: 'MerchandisingStrategyAdapter',
        importPath: '@spartacus/cds',
      },
    ],
    removeParams: [
      {
        className: 'MerchandisingStrategyAdapter',
        importPath: '@spartacus/cds',
      },
    ],
  },
  {
    class: 'MessageComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'MessageService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'MessageRenderService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
    removeParams: [
      {
        className: 'MessageService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'MessageRenderService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
  },
  {
    class: 'MessagingComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'FilesFormValidators',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'FilesFormValidators',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'MiniCartComponent',
    importPath: '@spartacus/cart/base/components/mini-cart',
    deprecatedParams: [
      {
        className: 'MiniCartComponentService',
        importPath: '@spartacus/cart/base/components/mini-cart',
      },
    ],
    removeParams: [
      {
        className: 'MiniCartComponentService',
        importPath: '@spartacus/cart/base/components/mini-cart',
      },
    ],
  },
  {
    class: 'MiniCartComponentService',
    importPath: '@spartacus/cart/base/components/mini-cart',
    deprecatedParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'StatePersistenceService',
        importPath: '@spartacus/core',
      },
      {
        className: 'SiteContextParamsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'StatePersistenceService',
        importPath: '@spartacus/core',
      },
      {
        className: 'SiteContextParamsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'MultiCartEventListener',
    importPath: '@spartacus/cart/base/root',
    deprecatedParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'MultiCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
    removeParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'MultiCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
  },
  {
    class: 'MultiCartService',
    importPath: '@spartacus/cart/base/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'MultiCartStatePersistenceService',
    importPath: '@spartacus/cart/base/core',
    deprecatedParams: [
      {
        className: 'StatePersistenceService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'SiteContextParamsService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'StatePersistenceService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'SiteContextParamsService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'MyCouponsComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'CustomerCouponService',
        importPath: '@spartacus/core',
      },
      {
        className: 'MyCouponsComponentService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'CustomerCouponService',
        importPath: '@spartacus/core',
      },
      {
        className: 'MyCouponsComponentService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'MyCouponsComponentService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'MyInterestsComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'UserInterestsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'UserInterestsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'MyPreferredStoreComponent',
    importPath: '@spartacus/pickup-in-store/components',
    deprecatedParams: [
      {
        className: 'PreferredStoreFacade',
        importPath: '@spartacus/pickup-in-store/root',
      },
      {
        className: 'PickupLocationsSearchFacade',
        importPath: '@spartacus/pickup-in-store/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'StoreFinderFacade',
        importPath: '@spartacus/storefinder/root',
      },
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'PreferredStoreFacade',
        importPath: '@spartacus/pickup-in-store/root',
      },
      {
        className: 'PickupLocationsSearchFacade',
        importPath: '@spartacus/pickup-in-store/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'StoreFinderFacade',
        importPath: '@spartacus/storefinder/root',
      },
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'NavigationComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'NavigationService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'NavigationService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'NavigationEventBuilder',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'ActionsSubject',
        importPath: '@ngrx/store',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ActionsSubject',
        importPath: '@ngrx/store',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'NavigationEventModule',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'NavigationEventBuilder',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'NavigationEventBuilder',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'NavigationService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'NavigationUIComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'Router',
        importPath: '@angular/router',
      },
      {
        className: 'Renderer2',
        importPath: '@angular/core',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'HamburgerMenuService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Router',
        importPath: '@angular/router',
      },
      {
        className: 'Renderer2',
        importPath: '@angular/core',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'HamburgerMenuService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'NewSavedCartOrderEntriesContext',
    importPath: '@spartacus/cart/saved-cart/components',
    deprecatedParams: [
      {
        className: 'ProductImportInfoService',
        importPath: '@spartacus/cart/base/core',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'MultiCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'SavedCartFacade',
        importPath: '@spartacus/cart/saved-cart/root',
      },
    ],
    removeParams: [
      {
        className: 'ProductImportInfoService',
        importPath: '@spartacus/cart/base/core',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'MultiCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'SavedCartFacade',
        importPath: '@spartacus/cart/saved-cart/root',
      },
    ],
  },
  {
    class: 'NgSelectA11yDirective',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'Renderer2',
        importPath: '@angular/core',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'Renderer2',
        importPath: '@angular/core',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'NotAuthGuard',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
    ],
    removeParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
    ],
  },
  {
    class: 'NotCheckoutAuthGuard',
    importPath: '@spartacus/checkout/base/components',
    deprecatedParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
    ],
    removeParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
    ],
  },
  {
    class: 'NotFoundTicketRequestHandler',
    importPath: '@spartacus/customer-ticketing/core',
    deprecatedParams: [
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Object',
        importPath: '',
      },
    ],
    removeParams: [
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Object',
        importPath: '',
      },
    ],
  },
  {
    class: 'NotificationPreferenceComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'UserNotificationPreferenceService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'UserNotificationPreferenceService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OAuthLibWrapperService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'OAuthService',
        importPath: 'angular-oauth2-oidc',
      },
      {
        className: 'AuthConfigService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Object',
        importPath: '',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'OAuthService',
        importPath: 'angular-oauth2-oidc',
      },
      {
        className: 'AuthConfigService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Object',
        importPath: '',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccAccountSummaryAdapter',
    importPath: '@spartacus/organization/account-summary/occ',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccAnonymousConsentTemplatesAdapter',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccAsmAdapter',
    importPath: '@spartacus/asm/occ',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AsmConfig',
        importPath: '@spartacus/asm/root',
      },
      {
        className: 'BaseSiteService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AsmConfig',
        importPath: '@spartacus/asm/root',
      },
      {
        className: 'BaseSiteService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccAsmCustomer360Adapter',
    importPath: '@spartacus/asm/customer-360/occ',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
      {
        className: 'BaseSiteService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
      {
        className: 'BaseSiteService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccB2BUserAdapter',
    importPath: '@spartacus/organization/administration/occ',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccBackendNotification',
    importPath: '@spartacus/cds',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccBudgetAdapter',
    importPath: '@spartacus/organization/administration/occ',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccBudgetListNormalizer',
    importPath: '@spartacus/organization/administration/occ',
    deprecatedParams: [
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccCartAdapter',
    importPath: '@spartacus/cart/base/occ',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccCartEntryAdapter',
    importPath: '@spartacus/cart/base/occ',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccCartNormalizer',
    importPath: '@spartacus/cart/base/occ',
    deprecatedParams: [
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccCartValidationAdapter',
    importPath: '@spartacus/cart/base/occ',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccCartVoucherAdapter',
    importPath: '@spartacus/cart/base/occ',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccCheckoutAdapter',
    importPath: '@spartacus/checkout/base/occ',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccCheckoutCostCenterAdapter',
    importPath: '@spartacus/checkout/b2b/occ',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccCheckoutDeliveryAddressAdapter',
    importPath: '@spartacus/checkout/base/occ',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccCheckoutDeliveryModesAdapter',
    importPath: '@spartacus/checkout/base/occ',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccCheckoutPaymentAdapter',
    importPath: '@spartacus/checkout/base/occ',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccCheckoutPaymentTypeAdapter',
    importPath: '@spartacus/checkout/b2b/occ',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccCmsComponentAdapter',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccCmsPageAdapter',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccConfiguratorTextfieldAdapter',
    importPath: '@spartacus/product-configurator/textfield',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccConfiguratorVariantNormalizer',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'OccConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfiguratorUISettingsConfig',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'OccConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfiguratorUISettingsConfig',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'OccConfiguratorVariantOverviewNormalizer',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccConfiguratorVariantOverviewSerializer',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccCostCenterAdapter',
    importPath: '@spartacus/organization/administration/occ',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccCostCenterListNormalizer',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccCustomerCouponAdapter',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccCustomerTicketingAdapter',
    importPath: '@spartacus/customer-ticketing/occ',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccEndpointsService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'OccConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'BaseSiteService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'OccConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'BaseSiteService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccFieldsService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
    ],
  },
  {
    class: 'OccFutureStockAdapter',
    importPath: '@spartacus/product/future-stock/occ',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccOrderAdapter',
    importPath: '@spartacus/order/occ',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccOrderApprovalAdapter',
    importPath: '@spartacus/organization/order-approval',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccOrderApprovalListNormalizer',
    importPath: '@spartacus/organization/order-approval',
    deprecatedParams: [
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccOrderApprovalNormalizer',
    importPath: '@spartacus/organization/order-approval',
    deprecatedParams: [
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccOrderHistoryAdapter',
    importPath: '@spartacus/order/occ',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccOrderNormalizer',
    importPath: '@spartacus/order/occ',
    deprecatedParams: [
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccOrgUnitAdapter',
    importPath: '@spartacus/organization/administration/occ',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccPDFInvoicesAdapter',
    importPath: '@spartacus/pdf-invoices/occ',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccPermissionAdapter',
    importPath: '@spartacus/organization/administration/occ',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccPermissionListNormalizer',
    importPath: '@spartacus/organization/administration/occ',
    deprecatedParams: [
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccPermissionTypeListNormalizer',
    importPath: '@spartacus/organization/administration/occ',
    deprecatedParams: [
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccPersonalizationIdInterceptor',
    importPath: '@spartacus/tracking/personalization/root',
    deprecatedParams: [
      {
        className: 'PersonalizationConfig',
        importPath: '@spartacus/tracking/personalization/root',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'PersonalizationConfig',
        importPath: '@spartacus/tracking/personalization/root',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccPersonalizationTimeInterceptor',
    importPath: '@spartacus/tracking/personalization/root',
    deprecatedParams: [
      {
        className: 'PersonalizationConfig',
        importPath: '@spartacus/tracking/personalization/root',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'PersonalizationConfig',
        importPath: '@spartacus/tracking/personalization/root',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccPickupLocationAdapter',
    importPath: '@spartacus/pickup-in-store/occ',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccProductAdapter',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OccRequestsOptimizerService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OccRequestsOptimizerService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccProductReferencesAdapter',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccProductReferencesListNormalizer',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccProductReviewsAdapter',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccProductSearchAdapter',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccProductSearchPageNormalizer',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccReplenishmentOrderHistoryAdapter',
    importPath: '@spartacus/order/occ',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccReplenishmentOrderNormalizer',
    importPath: '@spartacus/order/occ',
    deprecatedParams: [
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccRequestedDeliveryDateAdapter',
    importPath: '@spartacus/requested-delivery-date/occ',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccRequestsOptimizerService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccFieldsService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccFieldsService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccReturnRequestNormalizer',
    importPath: '@spartacus/order/occ',
    deprecatedParams: [
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccSavedCartAdapter',
    importPath: '@spartacus/cart/saved-cart/occ',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccScheduledReplenishmentOrderAdapter',
    importPath: '@spartacus/order/occ',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccSiteAdapter',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccStockAdapter',
    importPath: '@spartacus/pickup-in-store/occ',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccStoreFinderAdapter',
    importPath: '@spartacus/storefinder/occ',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccUnitOrderAdapter',
    importPath: '@spartacus/organization/unit-order/occ',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccUserAccountAdapter',
    importPath: '@spartacus/user/account/occ',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccUserAddressAdapter',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccUserConsentAdapter',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccUserGroupAdapter',
    importPath: '@spartacus/organization/administration/occ',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccUserGroupListNormalizer',
    importPath: '@spartacus/organization/administration/occ',
    deprecatedParams: [
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccUserInterestsAdapter',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OccConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OccConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccUserInterestsNormalizer',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccUserListNormalizer',
    importPath: '@spartacus/organization/administration/occ',
    deprecatedParams: [
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccUserNotificationPreferenceAdapter',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccUserPaymentAdapter',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccUserProfileAdapter',
    importPath: '@spartacus/user/profile/occ',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OccUserRegistrationAdapter',
    importPath: '@spartacus/organization/user-registration/occ',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OnNavigateService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'OnNavigateConfig',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
      {
        className: 'ViewportScroller',
        importPath: '@angular/common',
      },
      {
        className: 'Injector',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'OnNavigateConfig',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
      {
        className: 'ViewportScroller',
        importPath: '@angular/common',
      },
      {
        className: 'Injector',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'OpfB2bCheckoutPaymentTypeService',
    importPath: '@spartacus/opf/b2b-checkout/core',
    deprecatedParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'QueryService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutQueryFacade',
        importPath: '@spartacus/checkout/base/root',
      },
    ],
    removeParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'QueryService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutQueryFacade',
        importPath: '@spartacus/checkout/base/root',
      },
    ],
  },
  {
    class: 'OrderAmendService',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'OrderDetailsService',
        importPath: '@spartacus/order/components',
      },
    ],
    removeParams: [
      {
        className: 'OrderDetailsService',
        importPath: '@spartacus/order/components',
      },
    ],
  },
  {
    class: 'OrderApprovalConnector',
    importPath: '@spartacus/organization/order-approval',
    deprecatedParams: [
      {
        className: 'OrderApprovalAdapter',
        importPath: '@spartacus/organization/order-approval',
      },
    ],
    removeParams: [
      {
        className: 'OrderApprovalAdapter',
        importPath: '@spartacus/organization/order-approval',
      },
    ],
  },
  {
    class: 'OrderApprovalDetailFormComponent',
    importPath: '@spartacus/organization/order-approval',
    deprecatedParams: [
      {
        className: 'OrderApprovalDetailService',
        importPath: '@spartacus/organization/order-approval',
      },
      {
        className: 'OrderApprovalService',
        importPath: '@spartacus/organization/order-approval',
      },
      {
        className: 'UntypedFormBuilder',
        importPath: '@angular/forms',
      },
    ],
    removeParams: [
      {
        className: 'OrderApprovalDetailService',
        importPath: '@spartacus/organization/order-approval',
      },
      {
        className: 'OrderApprovalService',
        importPath: '@spartacus/organization/order-approval',
      },
      {
        className: 'UntypedFormBuilder',
        importPath: '@angular/forms',
      },
    ],
  },
  {
    class: 'OrderApprovalDetailService',
    importPath: '@spartacus/organization/order-approval',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OrderApprovalService',
        importPath: '@spartacus/organization/order-approval',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OrderApprovalService',
        importPath: '@spartacus/organization/order-approval',
      },
    ],
  },
  {
    class: 'OrderApprovalListComponent',
    importPath: '@spartacus/organization/order-approval',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OrderApprovalService',
        importPath: '@spartacus/organization/order-approval',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OrderApprovalService',
        importPath: '@spartacus/organization/order-approval',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OrderApprovalService',
    importPath: '@spartacus/organization/order-approval',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OrderCancellationGuard',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'OrderCancellationService',
        importPath: '@spartacus/order/components',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
    ],
    removeParams: [
      {
        className: 'OrderCancellationService',
        importPath: '@spartacus/order/components',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
    ],
  },
  {
    class: 'OrderCancellationService',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'OrderDetailsService',
        importPath: '@spartacus/order/components',
      },
      {
        className: 'OrderHistoryFacade',
        importPath: '@spartacus/order/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'OrderDetailsService',
        importPath: '@spartacus/order/components',
      },
      {
        className: 'OrderHistoryFacade',
        importPath: '@spartacus/order/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OrderConfirmationGuard',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'OrderFacade',
        importPath: '@spartacus/order/root',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'OrderFacade',
        importPath: '@spartacus/order/root',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OrderConfirmationItemsComponent',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'OrderFacade',
        importPath: '@spartacus/order/root',
      },
    ],
    removeParams: [
      {
        className: 'OrderFacade',
        importPath: '@spartacus/order/root',
      },
    ],
  },
  {
    class: 'OrderConfirmationOrderEntriesContext',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'OrderFacade',
        importPath: '@spartacus/order/root',
      },
    ],
    removeParams: [
      {
        className: 'OrderFacade',
        importPath: '@spartacus/order/root',
      },
    ],
  },
  {
    class: 'OrderConfirmationShippingComponent',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'OrderFacade',
        importPath: '@spartacus/order/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
      {
        className: 'OutletContextData',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'OrderFacade',
        importPath: '@spartacus/order/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
      {
        className: 'OutletContextData',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'OrderConfirmationThankYouMessageComponent',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'OrderFacade',
        importPath: '@spartacus/order/root',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'OrderFacade',
        importPath: '@spartacus/order/root',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OrderConfirmationTotalsComponent',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'OrderFacade',
        importPath: '@spartacus/order/root',
      },
    ],
    removeParams: [
      {
        className: 'OrderFacade',
        importPath: '@spartacus/order/root',
      },
    ],
  },
  {
    class: 'OrderConnector',
    importPath: '@spartacus/order/core',
    deprecatedParams: [
      {
        className: 'OrderAdapter',
        importPath: '@spartacus/order/core',
      },
    ],
    removeParams: [
      {
        className: 'OrderAdapter',
        importPath: '@spartacus/order/core',
      },
    ],
  },
  {
    class: 'OrderDetailActionsComponent',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'OrderDetailsService',
        importPath: '@spartacus/order/components',
      },
    ],
    removeParams: [
      {
        className: 'OrderDetailsService',
        importPath: '@spartacus/order/components',
      },
    ],
  },
  {
    class: 'OrderDetailBillingComponent',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'OrderDetailsService',
        importPath: '@spartacus/order/components',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'OrderDetailsService',
        importPath: '@spartacus/order/components',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OrderDetailItemsComponent',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'OrderDetailsService',
        importPath: '@spartacus/order/components',
      },
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'OrderDetailsService',
        importPath: '@spartacus/order/components',
      },
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'OrderDetailPermissionResultsComponent',
    importPath: '@spartacus/organization/order-approval',
    deprecatedParams: [
      {
        className: 'OrderDetailsService',
        importPath: '@spartacus/order/components',
      },
    ],
    removeParams: [
      {
        className: 'OrderDetailsService',
        importPath: '@spartacus/order/components',
      },
    ],
  },
  {
    class: 'OrderDetailReorderComponent',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'OrderDetailsService',
        importPath: '@spartacus/order/components',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'OrderDetailsService',
        importPath: '@spartacus/order/components',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'OrderDetailsOrderEntriesContext',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'OrderHistoryFacade',
        importPath: '@spartacus/order/root',
      },
    ],
    removeParams: [
      {
        className: 'OrderHistoryFacade',
        importPath: '@spartacus/order/root',
      },
    ],
  },
  {
    class: 'OrderDetailsService',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'OrderHistoryFacade',
        importPath: '@spartacus/order/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'OrderHistoryFacade',
        importPath: '@spartacus/order/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OrderDetailTotalsComponent',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'OrderDetailsService',
        importPath: '@spartacus/order/components',
      },
    ],
    removeParams: [
      {
        className: 'OrderDetailsService',
        importPath: '@spartacus/order/components',
      },
    ],
  },
  {
    class: 'OrderGuestRegisterFormComponent',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'UserRegisterFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UntypedFormBuilder',
        importPath: '@angular/forms',
      },
    ],
    removeParams: [
      {
        className: 'UserRegisterFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UntypedFormBuilder',
        importPath: '@angular/forms',
      },
    ],
  },
  {
    class: 'OrderHistoryComponent',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OrderHistoryFacade',
        importPath: '@spartacus/order/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ReplenishmentOrderHistoryFacade',
        importPath: '@spartacus/order/root',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OrderHistoryFacade',
        importPath: '@spartacus/order/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ReplenishmentOrderHistoryFacade',
        importPath: '@spartacus/order/root',
      },
    ],
  },
  {
    class: 'OrderHistoryConnector',
    importPath: '@spartacus/order/core',
    deprecatedParams: [
      {
        className: 'OrderHistoryAdapter',
        importPath: '@spartacus/order/core',
      },
    ],
    removeParams: [
      {
        className: 'OrderHistoryAdapter',
        importPath: '@spartacus/order/core',
      },
    ],
  },
  {
    class: 'OrderHistoryService',
    importPath: '@spartacus/order/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OrderOverviewComponent',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OrderDetailsService',
        importPath: '@spartacus/order/components',
      },
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OrderDetailsService',
        importPath: '@spartacus/order/components',
      },
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'OrderOverviewDeliveryDateComponent',
    importPath: '@spartacus/requested-delivery-date/root',
    deprecatedParams: [
      {
        className: 'DateValidationService',
        importPath: '',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OutletContextData',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'DateValidationService',
        importPath: '',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OutletContextData',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'OrderReturnGuard',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'OrderReturnService',
        importPath: '@spartacus/order/components',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
    ],
    removeParams: [
      {
        className: 'OrderReturnService',
        importPath: '@spartacus/order/components',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
    ],
  },
  {
    class: 'OrderReturnRequestListComponent',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'OrderReturnRequestFacade',
        importPath: '@spartacus/order/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'OrderReturnRequestFacade',
        importPath: '@spartacus/order/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OrderReturnRequestService',
    importPath: '@spartacus/order/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OrderReturnService',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'OrderDetailsService',
        importPath: '@spartacus/order/components',
      },
      {
        className: 'OrderReturnRequestFacade',
        importPath: '@spartacus/order/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'OrderDetailsService',
        importPath: '@spartacus/order/components',
      },
      {
        className: 'OrderReturnRequestFacade',
        importPath: '@spartacus/order/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OrderService',
    importPath: '@spartacus/order/core',
    deprecatedParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OrderConnector',
        importPath: '@spartacus/order/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OrderConnector',
        importPath: '@spartacus/order/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OrderSummaryComponent',
    importPath: '@spartacus/cart/base/components',
    deprecatedParams: [
      {
        className: 'OutletContextData',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'OutletContextData',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'OrganizationPageMetaResolver',
    importPath: '@spartacus/organization/administration/core',
    deprecatedParams: [
      {
        className: 'ContentPageMetaResolver',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ContentPageMetaResolver',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OrgUnitConnector',
    importPath: '@spartacus/organization/administration/core',
    deprecatedParams: [
      {
        className: 'OrgUnitAdapter',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'OrgUnitAdapter',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'OrgUnitGuard',
    importPath: '@spartacus/organization/administration/core',
    deprecatedParams: [
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
    ],
    removeParams: [
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
    ],
  },
  {
    class: 'OrgUnitService',
    importPath: '@spartacus/organization/administration/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'OutletDirective',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'TemplateRef',
        importPath: '@angular/core',
      },
      {
        className: 'OutletService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'DeferLoaderService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'OutletRendererService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'TemplateRef',
        importPath: '@angular/core',
      },
      {
        className: 'OutletService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'DeferLoaderService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'OutletRendererService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'OutletRefDirective',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'TemplateRef',
        importPath: '@angular/core',
      },
      {
        className: 'OutletService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'TemplateRef',
        importPath: '@angular/core',
      },
      {
        className: 'OutletService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'OutletRenderStrategy',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'any',
        importPath: '',
      },
      {
        className: 'RendererFactory2',
        importPath: '',
      },
      {
        className: 'OutletService',
        importPath: '',
      },
      {
        className: 'OutletRendererService',
        importPath: '',
      },
    ],
    removeParams: [
      {
        className: 'any',
        importPath: '',
      },
      {
        className: 'RendererFactory2',
        importPath: '',
      },
      {
        className: 'OutletService',
        importPath: '',
      },
      {
        className: 'OutletRendererService',
        importPath: '',
      },
    ],
  },
  {
    class: 'PageLayoutComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'PageLayoutService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'PageLayoutService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'PageLayoutService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'LayoutConfig',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'BreakpointService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'UnifiedInjector',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'LayoutConfig',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'BreakpointService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'UnifiedInjector',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'PageLinkService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'PageMetaConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'PageMetaConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'PageMetaLinkService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'RendererFactory2',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'RendererFactory2',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'PageMetaService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UnifiedInjector',
        importPath: '@spartacus/core',
      },
      {
        className: 'PageMetaConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'string',
        importPath: '',
      },
    ],
    removeParams: [
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UnifiedInjector',
        importPath: '@spartacus/core',
      },
      {
        className: 'PageMetaConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'string',
        importPath: '',
      },
    ],
  },
  {
    class: 'PageSlotComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'DynamicAttributeService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Renderer2',
        importPath: '@angular/core',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
      {
        className: 'PageSlotService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'DynamicAttributeService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Renderer2',
        importPath: '@angular/core',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
      {
        className: 'PageSlotService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'PageSlotModule',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'PageSlotService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'PageSlotService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'PageSlotService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'CmsComponentsService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'any',
        importPath: '',
      },
      {
        className: 'Document',
        importPath: '',
      },
    ],
    removeParams: [
      {
        className: 'CmsComponentsService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'any',
        importPath: '',
      },
      {
        className: 'Document',
        importPath: '',
      },
    ],
  },
  {
    class: 'PageTemplateDirective',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'PageLayoutService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'TemplateRef',
        importPath: '@angular/core',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'PageLayoutService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'TemplateRef',
        importPath: '@angular/core',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'PageTitleComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'PageMetaService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'PageMetaService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'PaginationBuilder',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'PaginationConfig',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'PaginationConfig',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'PaginationComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'PaginationBuilder',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ActivatedRoute',
        importPath: '@angular/router',
      },
    ],
    removeParams: [
      {
        className: 'PaginationBuilder',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ActivatedRoute',
        importPath: '@angular/router',
      },
    ],
  },
  {
    class: 'ParagraphComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
    ],
    removeParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
    ],
  },
  {
    class: 'PasswordVisibilityToggleDirective',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'FormConfig',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'FormConfig',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'PaymentMethodsComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'UserPaymentService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'UserPaymentService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'PDFComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'MediaService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'MediaService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'PDFInvoicesConnector',
    importPath: '@spartacus/pdf-invoices/core',
    deprecatedParams: [
      {
        className: 'PDFInvoicesAdapter',
        importPath: '@spartacus/pdf-invoices/core',
      },
    ],
    removeParams: [
      {
        className: 'PDFInvoicesAdapter',
        importPath: '@spartacus/pdf-invoices/core',
      },
    ],
  },
  {
    class: 'PDFInvoicesService',
    importPath: '@spartacus/pdf-invoices/core',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'PDFInvoicesConnector',
        importPath: '@spartacus/pdf-invoices/core',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'PDFInvoicesConnector',
        importPath: '@spartacus/pdf-invoices/core',
      },
    ],
  },
  {
    class: 'PdpPickupOptionsContainerComponent',
    importPath: '@spartacus/pickup-in-store/components',
    deprecatedParams: [
      {
        className: 'CurrentProductService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'IntendedPickupLocationFacade',
        importPath: '@spartacus/pickup-in-store/root',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'PickupOptionFacade',
        importPath: '@spartacus/pickup-in-store/root',
      },
      {
        className: 'PreferredStoreFacade',
        importPath: '@spartacus/pickup-in-store/root',
      },
      {
        className: 'PickupLocationsSearchFacade',
        importPath: '@spartacus/pickup-in-store/root',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'CurrentProductService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'IntendedPickupLocationFacade',
        importPath: '@spartacus/pickup-in-store/root',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'PickupOptionFacade',
        importPath: '@spartacus/pickup-in-store/root',
      },
      {
        className: 'PreferredStoreFacade',
        importPath: '@spartacus/pickup-in-store/root',
      },
      {
        className: 'PickupLocationsSearchFacade',
        importPath: '@spartacus/pickup-in-store/root',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'PermissionConnector',
    importPath: '@spartacus/organization/administration/core',
    deprecatedParams: [
      {
        className: 'PermissionAdapter',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'PermissionAdapter',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'PermissionDetailsComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
    removeParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
  },
  {
    class: 'PermissionFormComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
      {
        className: 'CurrencyService',
        importPath: '@spartacus/core',
      },
      {
        className: 'PermissionService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
      {
        className: 'CurrencyService',
        importPath: '@spartacus/core',
      },
      {
        className: 'PermissionService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'PermissionItemService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'CurrentPermissionService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'PermissionFormService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'PermissionService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'CurrentPermissionService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'PermissionFormService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'PermissionService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'PermissionListService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'PermissionService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'PermissionService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'PermissionService',
    importPath: '@spartacus/organization/administration/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'PersonalizationContextService',
    importPath: '@spartacus/tracking/personalization/core',
    deprecatedParams: [
      {
        className: 'PersonalizationConfig',
        importPath: '@spartacus/tracking/personalization/root',
      },
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'PersonalizationConfig',
        importPath: '@spartacus/tracking/personalization/root',
      },
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'PickupInfoContainerComponent',
    importPath: '@spartacus/pickup-in-store/components',
    deprecatedParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'PickupLocationsSearchFacade',
        importPath: '@spartacus/pickup-in-store/root',
      },
    ],
    removeParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'PickupLocationsSearchFacade',
        importPath: '@spartacus/pickup-in-store/root',
      },
    ],
  },
  {
    class: 'PickupInStoreOrderConsignmentContainerComponent',
    importPath: '@spartacus/pickup-in-store/components',
    deprecatedParams: [
      {
        className: 'OutletContextData',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'OutletContextData',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'PickUpItemsDetailsComponent',
    importPath: '@spartacus/pickup-in-store/components',
    deprecatedParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'DeliveryPointsService',
        importPath: '',
      },
    ],
    removeParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'DeliveryPointsService',
        importPath: '',
      },
    ],
  },
  {
    class: 'PickupLocationConnector',
    importPath: '@spartacus/pickup-in-store/core',
    deprecatedParams: [
      {
        className: 'PickupLocationAdapter',
        importPath: '@spartacus/pickup-in-store/core',
      },
    ],
    removeParams: [
      {
        className: 'PickupLocationAdapter',
        importPath: '@spartacus/pickup-in-store/core',
      },
    ],
  },
  {
    class: 'PickupLocationEffect',
    importPath: '@spartacus/pickup-in-store/core',
    deprecatedParams: [
      {
        className: 'Actions',
        importPath: '@ngrx/effects',
      },
      {
        className: 'PickupLocationConnector',
        importPath: '@spartacus/pickup-in-store/core',
      },
    ],
    removeParams: [
      {
        className: 'Actions',
        importPath: '@ngrx/effects',
      },
      {
        className: 'PickupLocationConnector',
        importPath: '@spartacus/pickup-in-store/core',
      },
    ],
  },
  {
    class: 'PickupLocationsSearchService',
    importPath: '@spartacus/pickup-in-store/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
    ],
  },
  {
    class: 'PickupOptionDialogComponent',
    importPath: '@spartacus/pickup-in-store/components',
    deprecatedParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'IntendedPickupLocationFacade',
        importPath: '@spartacus/pickup-in-store/root',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'PickupLocationsSearchFacade',
        importPath: '@spartacus/pickup-in-store/root',
      },
      {
        className: 'PickupOptionFacade',
        importPath: '@spartacus/pickup-in-store/root',
      },
    ],
    removeParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'IntendedPickupLocationFacade',
        importPath: '@spartacus/pickup-in-store/root',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'PickupLocationsSearchFacade',
        importPath: '@spartacus/pickup-in-store/root',
      },
      {
        className: 'PickupOptionFacade',
        importPath: '@spartacus/pickup-in-store/root',
      },
    ],
  },
  {
    class: 'PickupOptionService',
    importPath: '@spartacus/pickup-in-store/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
    ],
  },
  {
    class: 'PopoverComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'PositioningService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
      {
        className: 'Renderer2',
        importPath: '@angular/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
    ],
    removeParams: [
      {
        className: 'PositioningService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
      {
        className: 'Renderer2',
        importPath: '@angular/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
    ],
  },
  {
    class: 'PopoverDirective',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'ElementRef',
        importPath: '',
      },
      {
        className: 'ViewContainerRef',
        importPath: '',
      },
      {
        className: 'Renderer2',
        importPath: '',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '',
      },
      {
        className: 'PopoverService',
        importPath: '',
      },
      {
        className: 'WindowRef',
        importPath: '',
      },
    ],
    removeParams: [
      {
        className: 'ElementRef',
        importPath: '',
      },
      {
        className: 'ViewContainerRef',
        importPath: '',
      },
      {
        className: 'Renderer2',
        importPath: '',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '',
      },
      {
        className: 'PopoverService',
        importPath: '',
      },
      {
        className: 'WindowRef',
        importPath: '',
      },
    ],
  },
  {
    class: 'PositioningService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'PreferredStoreService',
    importPath: '@spartacus/pickup-in-store/core',
    deprecatedParams: [
      {
        className: 'PickupInStoreConfig',
        importPath: '@spartacus/pickup-in-store/core',
      },
      {
        className: 'PickupLocationsSearchFacade',
        importPath: '@spartacus/pickup-in-store/root',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
    ],
    removeParams: [
      {
        className: 'PickupInStoreConfig',
        importPath: '@spartacus/pickup-in-store/core',
      },
      {
        className: 'PickupLocationsSearchFacade',
        importPath: '@spartacus/pickup-in-store/root',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
    ],
  },
  {
    class: 'ProductAttributesComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'CurrentProductService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'CurrentProductService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ProductAvailabilityConnector',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'ProductAvailabilityAdapter',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ProductAvailabilityAdapter',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ProductCarouselComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ProductCarouselItemComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'ProductListItemContextSource',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'ProductListItemContextSource',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ProductCarouselService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ProductConnector',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'ProductAdapter',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ProductAdapter',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ProductDetailsTabComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'CurrentProductService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'CurrentProductService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ProductEventBuilder',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProductSearchService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProductSearchService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ProductEventModule',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'ProductEventBuilder',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ProductEventBuilder',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ProductFacetNavigationComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'BreakpointService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'BreakpointService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ProductFacetService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProductListComponentService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProductListComponentService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ProductGridItemComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'ProductListItemContextSource',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'ProductListItemContextSource',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ProductImageNormalizer',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'OccConfig',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'OccConfig',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ProductImagesComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'CurrentProductService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'CurrentProductService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ProductImageZoomDialogComponent',
    importPath: '@spartacus/product/image-zoom/components',
    deprecatedParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'ProductImageZoomProductImagesComponent',
    importPath: '@spartacus/product/image-zoom/components',
    deprecatedParams: [
      {
        className: 'CurrentProductService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'CurrentProductService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ProductImageZoomTriggerComponent',
    importPath: '@spartacus/product/image-zoom/components',
    deprecatedParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'ProductImageZoomViewComponent',
    importPath: '@spartacus/product/image-zoom/components',
    deprecatedParams: [
      {
        className: 'CurrentProductService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'Renderer2',
        importPath: '@angular/core',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
      {
        className: 'BreakpointService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'CurrentProductService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'Renderer2',
        importPath: '@angular/core',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
      {
        className: 'BreakpointService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ProductImportInfoService',
    importPath: '@spartacus/cart/base/core',
    deprecatedParams: [
      {
        className: 'ActionsSubject',
        importPath: '@ngrx/store',
      },
    ],
    removeParams: [
      {
        className: 'ActionsSubject',
        importPath: '@ngrx/store',
      },
    ],
  },
  {
    class: 'ProductIntroComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'CurrentProductService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'CurrentProductService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ProductListComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'PageLayoutService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ProductListComponentService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ViewConfig',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'PageLayoutService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ProductListComponentService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ViewConfig',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ProductListComponentService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'ProductSearchService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActivatedRoute',
        importPath: '@angular/router',
      },
      {
        className: 'CurrencyService',
        importPath: '@spartacus/core',
      },
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
      {
        className: 'ViewConfig',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'ProductSearchService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActivatedRoute',
        importPath: '@angular/router',
      },
      {
        className: 'CurrencyService',
        importPath: '@spartacus/core',
      },
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
      {
        className: 'ViewConfig',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ProductListItemComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'ProductListItemContextSource',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'ProductListItemContextSource',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ProductLoadingService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'LoadingScopesService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Actions',
        importPath: '@ngrx/effects',
      },
      {
        className: 'any',
        importPath: '',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'LoadingScopesService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Actions',
        importPath: '@ngrx/effects',
      },
      {
        className: 'any',
        importPath: '',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ProductNameNormalizer',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'OccConfig',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'OccConfig',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ProductPageEventBuilder',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProductSearchService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProductSearchService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ProductPageEventModule',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'ProductPageEventBuilder',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'ProductPageEventBuilder',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ProductPageMetaResolver',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'BasePageMetaResolver',
        importPath: '@spartacus/core',
      },
      {
        className: 'PageLinkService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'BasePageMetaResolver',
        importPath: '@spartacus/core',
      },
      {
        className: 'PageLinkService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ProductReferencesComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'CurrentProductService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ProductReferenceService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'CurrentProductService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ProductReferenceService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ProductReferencesConnector',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'ProductReferencesAdapter',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ProductReferencesAdapter',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ProductReferenceService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
    ],
  },
  {
    class: 'ProductReviewsComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'ProductReviewService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CurrentProductService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'UntypedFormBuilder',
        importPath: '@angular/forms',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'ProductReviewService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CurrentProductService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'UntypedFormBuilder',
        importPath: '@angular/forms',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'ProductReviewsConnector',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'ProductReviewsAdapter',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ProductReviewsAdapter',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ProductReviewService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
    ],
  },
  {
    class: 'ProductSchemaBuilder',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'CurrentProductService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'JsonLdBuilder',
        importPath: '',
      },
    ],
    removeParams: [
      {
        className: 'CurrentProductService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'JsonLdBuilder',
        importPath: '',
      },
    ],
  },
  {
    class: 'ProductScrollComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'ProductListComponentService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'ProductListComponentService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'ProductSearchConnector',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'ProductSearchAdapter',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ProductSearchAdapter',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ProductSearchService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
    ],
  },
  {
    class: 'ProductService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'ProductLoadingService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'ProductLoadingService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ProductSummaryComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'CurrentProductService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'CurrentProductService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ProductURLPipe',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ProductVariantColorSelectorComponent',
    importPath: '@spartacus/product/variants/components',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ProductVariantsContainerComponent',
    importPath: '@spartacus/product/variants/components',
    deprecatedParams: [
      {
        className: 'CurrentProductService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'CurrentProductService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ProductVariantsGuard',
    importPath: '@spartacus/product/variants/components',
    deprecatedParams: [
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
    ],
    removeParams: [
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
    ],
  },
  {
    class: 'ProductVariantSizeSelectorComponent',
    importPath: '@spartacus/product/variants/components',
    deprecatedParams: [
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ProductVariantStyleIconsComponent',
    importPath: '@spartacus/product/variants/root',
    deprecatedParams: [
      {
        className: 'OccConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProductListItemContext',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'OccConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProductListItemContext',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ProductVariantStyleSelectorComponent',
    importPath: '@spartacus/product/variants/components',
    deprecatedParams: [
      {
        className: 'OccConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'OccConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProductService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ProfileTagComponent',
    importPath: '@spartacus/cds',
    deprecatedParams: [
      {
        className: 'ProfileTagInjectorService',
        importPath: '@spartacus/cds',
      },
    ],
    removeParams: [
      {
        className: 'ProfileTagInjectorService',
        importPath: '@spartacus/cds',
      },
    ],
  },
  {
    class: 'ProfileTagEventService',
    importPath: '@spartacus/cds',
    deprecatedParams: [
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'CdsConfig',
        importPath: '@spartacus/cds',
      },
      {
        className: 'BaseSiteService',
        importPath: '@spartacus/core',
      },
      {
        className: 'any',
        importPath: '',
      },
    ],
    removeParams: [
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'CdsConfig',
        importPath: '@spartacus/cds',
      },
      {
        className: 'BaseSiteService',
        importPath: '@spartacus/core',
      },
      {
        className: 'any',
        importPath: '',
      },
    ],
  },
  {
    class: 'ProfileTagInjectorService',
    importPath: '@spartacus/cds',
    deprecatedParams: [
      {
        className: 'ProfileTagEventService',
        importPath: '@spartacus/cds',
      },
      {
        className: 'CdsBackendConnector',
        importPath: '@spartacus/cds',
      },
      {
        className: 'ProfileTagLifecycleService',
        importPath: '@spartacus/cds',
      },
    ],
    removeParams: [
      {
        className: 'ProfileTagEventService',
        importPath: '@spartacus/cds',
      },
      {
        className: 'CdsBackendConnector',
        importPath: '@spartacus/cds',
      },
      {
        className: 'ProfileTagLifecycleService',
        importPath: '@spartacus/cds',
      },
    ],
  },
  {
    class: 'ProfileTagLifecycleService',
    importPath: '@spartacus/cds',
    deprecatedParams: [
      {
        className: 'ConsentService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CdsConfig',
        importPath: '@spartacus/cds',
      },
      {
        className: 'ActionsSubject',
        importPath: '@ngrx/store',
      },
    ],
    removeParams: [
      {
        className: 'ConsentService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CdsConfig',
        importPath: '@spartacus/cds',
      },
      {
        className: 'ActionsSubject',
        importPath: '@ngrx/store',
      },
    ],
  },
  {
    class: 'ProfileTagPushEventsService',
    importPath: '@spartacus/cds',
    deprecatedParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'PersonalizationContextService',
        importPath: '@spartacus/tracking/personalization/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
    removeParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'PersonalizationContextService',
        importPath: '@spartacus/tracking/personalization/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
  },
  {
    class: 'ProtectedRoutesGuard',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'ProtectedRoutesService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthGuard',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ProtectedRoutesService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthGuard',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ProtectedRoutesService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'RoutingConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'UrlParsingService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'RoutingConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'UrlParsingService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'PunchoutAuthHttpHeaderService',
    importPath: '@spartacus/punchout/root',
    deprecatedParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthStorageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OAuthLibWrapperService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthRedirectService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthStorageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OAuthLibWrapperService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthRedirectService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'QualtricsComponent',
    importPath: '@spartacus/qualtrics/components',
    deprecatedParams: [
      {
        className: 'QualtricsLoaderService',
        importPath: '@spartacus/qualtrics/components',
      },
      {
        className: 'QualtricsConfig',
        importPath: '@spartacus/qualtrics/components',
      },
    ],
    removeParams: [
      {
        className: 'QualtricsLoaderService',
        importPath: '@spartacus/qualtrics/components',
      },
      {
        className: 'QualtricsConfig',
        importPath: '@spartacus/qualtrics/components',
      },
    ],
  },
  {
    class: 'QualtricsLoaderService',
    importPath: '@spartacus/qualtrics/components',
    deprecatedParams: [
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'any',
        importPath: '',
      },
      {
        className: 'ScriptLoader',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'any',
        importPath: '',
      },
      {
        className: 'ScriptLoader',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'QueryService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'QuickOrderComponent',
    importPath: '@spartacus/cart/quick-order/components',
    deprecatedParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'QuickOrderFacade',
        importPath: '@spartacus/cart/quick-order/root',
      },
      {
        className: 'QuickOrderStatePersistenceService',
        importPath: '@spartacus/cart/quick-order/core',
      },
    ],
    removeParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'QuickOrderFacade',
        importPath: '@spartacus/cart/quick-order/root',
      },
      {
        className: 'QuickOrderStatePersistenceService',
        importPath: '@spartacus/cart/quick-order/core',
      },
    ],
  },
  {
    class: 'QuickOrderFormComponent',
    importPath: '@spartacus/cart/quick-order/components',
    deprecatedParams: [
      {
        className: 'Config',
        importPath: '@spartacus/core',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
      {
        className: 'QuickOrderFacade',
        importPath: '@spartacus/cart/quick-order/root',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Config',
        importPath: '@spartacus/core',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
      {
        className: 'QuickOrderFacade',
        importPath: '@spartacus/cart/quick-order/root',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'QuickOrderItemComponent',
    importPath: '@spartacus/cart/quick-order/components',
    deprecatedParams: [
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
      {
        className: 'QuickOrderFacade',
        importPath: '@spartacus/cart/quick-order/root',
      },
    ],
    removeParams: [
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
      {
        className: 'QuickOrderFacade',
        importPath: '@spartacus/cart/quick-order/root',
      },
    ],
  },
  {
    class: 'QuickOrderOrderEntriesContext',
    importPath: '@spartacus/cart/quick-order/components',
    deprecatedParams: [
      {
        className: 'QuickOrderFacade',
        importPath: '@spartacus/cart/quick-order/root',
      },
      {
        className: 'ProductConnector',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'QuickOrderFacade',
        importPath: '@spartacus/cart/quick-order/root',
      },
      {
        className: 'ProductConnector',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'QuickOrderService',
    importPath: '@spartacus/cart/quick-order/core',
    deprecatedParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'Config',
        importPath: '@spartacus/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProductSearchConnector',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'Config',
        importPath: '@spartacus/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProductSearchConnector',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'QuickOrderStatePersistenceService',
    importPath: '@spartacus/cart/quick-order/core',
    deprecatedParams: [
      {
        className: 'QuickOrderFacade',
        importPath: '@spartacus/cart/quick-order/root',
      },
      {
        className: 'SiteContextParamsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'StatePersistenceService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'QuickOrderFacade',
        importPath: '@spartacus/cart/quick-order/root',
      },
      {
        className: 'SiteContextParamsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'StatePersistenceService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'QuoteBadRequestHandler',
    importPath: '@spartacus/quote/root',
    deprecatedParams: [
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'QuoteCoreModule',
    importPath: '@spartacus/quote/core',
    deprecatedParams: [
      {
        className: 'QuoteCartEventListener',
        importPath: '@spartacus/quote/core',
      },
    ],
    removeParams: [
      {
        className: 'QuoteCartEventListener',
        importPath: '@spartacus/quote/core',
      },
    ],
  },
  {
    class: 'QuoteNotFoundHandler',
    importPath: '@spartacus/quote/root',
    deprecatedParams: [
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'RegisterComponent',
    importPath: '@spartacus/user/profile/components',
    deprecatedParams: [
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UntypedFormBuilder',
        importPath: '@angular/forms',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AnonymousConsentsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AnonymousConsentsConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthConfigService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RegisterComponentService',
        importPath: '@spartacus/user/profile/components',
      },
    ],
    removeParams: [
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UntypedFormBuilder',
        importPath: '@angular/forms',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AnonymousConsentsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AnonymousConsentsConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthConfigService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RegisterComponentService',
        importPath: '@spartacus/user/profile/components',
      },
    ],
  },
  {
    class: 'RegisterComponentService',
    importPath: '@spartacus/user/profile/components',
    deprecatedParams: [
      {
        className: 'UserRegisterFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UntypedFormBuilder',
        importPath: '@angular/forms',
      },
    ],
    removeParams: [
      {
        className: 'UserRegisterFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UntypedFormBuilder',
        importPath: '@angular/forms',
      },
    ],
  },
  {
    class: 'ReorderDialogComponent',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ReorderOrderFacade',
        importPath: '@spartacus/order/root',
      },
      {
        className: 'MultiCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
    removeParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ReorderOrderFacade',
        importPath: '@spartacus/order/root',
      },
      {
        className: 'MultiCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
  },
  {
    class: 'ReorderOrderConnector',
    importPath: '@spartacus/order/core',
    deprecatedParams: [
      {
        className: 'ReorderOrderAdapter',
        importPath: '@spartacus/order/core',
      },
    ],
    removeParams: [
      {
        className: 'ReorderOrderAdapter',
        importPath: '@spartacus/order/core',
      },
    ],
  },
  {
    class: 'ReorderOrderService',
    importPath: '@spartacus/order/core',
    deprecatedParams: [
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ReorderOrderConnector',
        importPath: '@spartacus/order/core',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'MultiCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
    removeParams: [
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ReorderOrderConnector',
        importPath: '@spartacus/order/core',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'MultiCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
  },
  {
    class: 'ReplenishmentOrderCancellationComponent',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'ReplenishmentOrderHistoryFacade',
        importPath: '@spartacus/order/root',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'ReplenishmentOrderHistoryFacade',
        importPath: '@spartacus/order/root',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ReplenishmentOrderCancellationDialogComponent',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'ReplenishmentOrderHistoryFacade',
        importPath: '@spartacus/order/root',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'ReplenishmentOrderHistoryFacade',
        importPath: '@spartacus/order/root',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'ReplenishmentOrderDetailsService',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ReplenishmentOrderHistoryFacade',
        importPath: '@spartacus/order/root',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ReplenishmentOrderHistoryFacade',
        importPath: '@spartacus/order/root',
      },
    ],
  },
  {
    class: 'ReplenishmentOrderHistoryComponent',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ReplenishmentOrderHistoryFacade',
        importPath: '@spartacus/order/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ReplenishmentOrderHistoryFacade',
        importPath: '@spartacus/order/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ReplenishmentOrderHistoryConnector',
    importPath: '@spartacus/order/core',
    deprecatedParams: [
      {
        className: 'ReplenishmentOrderHistoryAdapter',
        importPath: '@spartacus/order/core',
      },
    ],
    removeParams: [
      {
        className: 'ReplenishmentOrderHistoryAdapter',
        importPath: '@spartacus/order/core',
      },
    ],
  },
  {
    class: 'ReplenishmentOrderHistoryService',
    importPath: '@spartacus/order/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'RequestedDeliveryDateConnector',
    importPath: '@spartacus/requested-delivery-date/core',
    deprecatedParams: [
      {
        className: 'RequestedDeliveryDateAdapter',
        importPath: '@spartacus/requested-delivery-date/core',
      },
    ],
    removeParams: [
      {
        className: 'RequestedDeliveryDateAdapter',
        importPath: '@spartacus/requested-delivery-date/core',
      },
    ],
  },
  {
    class: 'RequestedDeliveryDateService',
    importPath: '@spartacus/requested-delivery-date/core',
    deprecatedParams: [
      {
        className: 'RequestedDeliveryDateConnector',
        importPath: '@spartacus/requested-delivery-date/core',
      },
    ],
    removeParams: [
      {
        className: 'RequestedDeliveryDateConnector',
        importPath: '@spartacus/requested-delivery-date/core',
      },
    ],
  },
  {
    class: 'ResetPasswordComponent',
    importPath: '@spartacus/user/profile/components',
    deprecatedParams: [
      {
        className: 'ResetPasswordComponentService',
        importPath: '@spartacus/user/profile/components',
      },
    ],
    removeParams: [
      {
        className: 'ResetPasswordComponentService',
        importPath: '@spartacus/user/profile/components',
      },
    ],
  },
  {
    class: 'ResetPasswordComponentService',
    importPath: '@spartacus/user/profile/components',
    deprecatedParams: [
      {
        className: 'UserPasswordFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'UserPasswordFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ReturnOrderComponent',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'OrderAmendService',
        importPath: '@spartacus/order/components',
      },
    ],
    removeParams: [
      {
        className: 'OrderAmendService',
        importPath: '@spartacus/order/components',
      },
    ],
  },
  {
    class: 'ReturnOrderConfirmationComponent',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'OrderAmendService',
        importPath: '@spartacus/order/components',
      },
    ],
    removeParams: [
      {
        className: 'OrderAmendService',
        importPath: '@spartacus/order/components',
      },
    ],
  },
  {
    class: 'ReturnRequestItemsComponent',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'ReturnRequestService',
        importPath: '',
      },
    ],
    removeParams: [
      {
        className: 'ReturnRequestService',
        importPath: '',
      },
    ],
  },
  {
    class: 'ReturnRequestOverviewComponent',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'ReturnRequestService',
        importPath: '',
      },
    ],
    removeParams: [
      {
        className: 'ReturnRequestService',
        importPath: '',
      },
    ],
  },
  {
    class: 'ReturnRequestTotalsComponent',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'ReturnRequestService',
        importPath: '',
      },
    ],
    removeParams: [
      {
        className: 'ReturnRequestService',
        importPath: '',
      },
    ],
  },
  {
    class: 'RoutingConfigService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'RoutingConfig',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'RoutingConfig',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'RoutingContextService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'ActivatedRoutesService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UnifiedInjector',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ActivatedRoutesService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UnifiedInjector',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'RoutingPageMetaResolver',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'ActivatedRoutesService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Injector',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'ActivatedRoutesService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Injector',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'RoutingParamsService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'Router',
        importPath: '@angular/router',
      },
      {
        className: 'ActivatedRoutesService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Router',
        importPath: '@angular/router',
      },
      {
        className: 'ActivatedRoutesService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'RoutingRenderStrategy',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'any',
        importPath: '',
      },
      {
        className: 'RendererFactory2',
        importPath: '@angular/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'any',
        importPath: '',
      },
      {
        className: 'RendererFactory2',
        importPath: '@angular/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'RoutingService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingParamsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
      {
        className: 'Location',
        importPath: '@angular/common',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingParamsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
      {
        className: 'Location',
        importPath: '@angular/common',
      },
    ],
  },
  {
    class: 'RulebasedConfiguratorConnector',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'RulebasedConfiguratorAdapter',
        importPath: '',
      },
      {
        className: 'CommonConfiguratorUtilsService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'ConfiguratorCoreConfig',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'RulebasedConfiguratorAdapter',
        importPath: '',
      },
      {
        className: 'CommonConfiguratorUtilsService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'ConfiguratorCoreConfig',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'RulebasedConfiguratorCoreModule',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'ConfiguratorLogoutEventListener',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorLanguageSetEventListener',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorLogoutEventListener',
        importPath: '@spartacus/product-configurator/rulebased',
      },
      {
        className: 'ConfiguratorLanguageSetEventListener',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'SavedCartConnector',
    importPath: '@spartacus/cart/saved-cart/core',
    deprecatedParams: [
      {
        className: 'SavedCartAdapter',
        importPath: '@spartacus/cart/saved-cart/core',
      },
    ],
    removeParams: [
      {
        className: 'SavedCartAdapter',
        importPath: '@spartacus/cart/saved-cart/core',
      },
    ],
  },
  {
    class: 'SavedCartDetailsActionComponent',
    importPath: '@spartacus/cart/saved-cart/components',
    deprecatedParams: [
      {
        className: 'SavedCartDetailsService',
        importPath: '@spartacus/cart/saved-cart/components',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'SavedCartDetailsService',
        importPath: '@spartacus/cart/saved-cart/components',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'SavedCartDetailsItemsComponent',
    importPath: '@spartacus/cart/saved-cart/components',
    deprecatedParams: [
      {
        className: 'SavedCartDetailsService',
        importPath: '@spartacus/cart/saved-cart/components',
      },
      {
        className: 'SavedCartFacade',
        importPath: '@spartacus/cart/saved-cart/root',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'SavedCartDetailsService',
        importPath: '@spartacus/cart/saved-cart/components',
      },
      {
        className: 'SavedCartFacade',
        importPath: '@spartacus/cart/saved-cart/root',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'SavedCartDetailsOverviewComponent',
    importPath: '@spartacus/cart/saved-cart/components',
    deprecatedParams: [
      {
        className: 'SavedCartDetailsService',
        importPath: '@spartacus/cart/saved-cart/components',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'SavedCartDetailsService',
        importPath: '@spartacus/cart/saved-cart/components',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'SavedCartDetailsService',
    importPath: '@spartacus/cart/saved-cart/components',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'SavedCartFacade',
        importPath: '@spartacus/cart/saved-cart/root',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'SavedCartFacade',
        importPath: '@spartacus/cart/saved-cart/root',
      },
    ],
  },
  {
    class: 'SavedCartEventBuilder',
    importPath: '@spartacus/cart/saved-cart/core',
    deprecatedParams: [
      {
        className: 'ActionsSubject',
        importPath: '@ngrx/store',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'StateEventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'MultiCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
    removeParams: [
      {
        className: 'ActionsSubject',
        importPath: '@ngrx/store',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'StateEventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'MultiCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
  },
  {
    class: 'SavedCartEventsModule',
    importPath: '@spartacus/cart/saved-cart/core',
    deprecatedParams: [
      {
        className: 'SavedCartEventBuilder',
        importPath: '@spartacus/cart/saved-cart/core',
      },
    ],
    removeParams: [
      {
        className: 'SavedCartEventBuilder',
        importPath: '@spartacus/cart/saved-cart/core',
      },
    ],
  },
  {
    class: 'SavedCartFormDialogComponent',
    importPath: '@spartacus/cart/saved-cart/components',
    deprecatedParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'SavedCartFacade',
        importPath: '@spartacus/cart/saved-cart/root',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'SavedCartFacade',
        importPath: '@spartacus/cart/saved-cart/root',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'SavedCartListComponent',
    importPath: '@spartacus/cart/saved-cart/components',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'SavedCartFacade',
        importPath: '@spartacus/cart/saved-cart/root',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'SavedCartFacade',
        importPath: '@spartacus/cart/saved-cart/root',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'SavedCartOrderEntriesContext',
    importPath: '@spartacus/cart/saved-cart/components',
    deprecatedParams: [
      {
        className: 'ProductImportInfoService',
        importPath: '@spartacus/cart/base/core',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'MultiCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'SavedCartFacade',
        importPath: '@spartacus/cart/saved-cart/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ProductImportInfoService',
        importPath: '@spartacus/cart/base/core',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'MultiCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'SavedCartFacade',
        importPath: '@spartacus/cart/saved-cart/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'SavedCartService',
    importPath: '@spartacus/cart/saved-cart/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserAccountFacade',
        importPath: '@spartacus/user/account/root',
      },
      {
        className: 'MultiCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserAccountFacade',
        importPath: '@spartacus/user/account/root',
      },
      {
        className: 'MultiCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'SaveForLaterComponent',
    importPath: '@spartacus/cart/base/components',
    deprecatedParams: [
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'SelectiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
    removeParams: [
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'SelectiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
    ],
  },
  {
    class: 'ScheduledReplenishmentOrderConnector',
    importPath: '@spartacus/order/core',
    deprecatedParams: [
      {
        className: 'ScheduledReplenishmentOrderAdapter',
        importPath: '@spartacus/order/core',
      },
    ],
    removeParams: [
      {
        className: 'ScheduledReplenishmentOrderAdapter',
        importPath: '@spartacus/order/core',
      },
    ],
  },
  {
    class: 'ScheduledReplenishmentOrderService',
    importPath: '@spartacus/order/core',
    deprecatedParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ScheduledReplenishmentOrderConnector',
        importPath: '@spartacus/order/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OrderFacade',
        importPath: '@spartacus/order/root',
      },
    ],
    removeParams: [
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ScheduledReplenishmentOrderConnector',
        importPath: '@spartacus/order/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OrderFacade',
        importPath: '@spartacus/order/root',
      },
    ],
  },
  {
    class: 'ScheduleLinesComponent',
    importPath: '@spartacus/s4om/root',
    deprecatedParams: [
      {
        className: 'CartItemContext',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CxDatePipe',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'CartItemContext',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CxDatePipe',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ScriptLoader',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'any',
        importPath: '',
      },
      {
        className: 'Object',
        importPath: '',
      },
    ],
    removeParams: [
      {
        className: 'any',
        importPath: '',
      },
      {
        className: 'Object',
        importPath: '',
      },
    ],
  },
  {
    class: 'ScrollToTopComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'SelectFocusUtility',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'SelectFocusUtility',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'SearchBoxComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'SearchBoxComponentService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'SearchBoxComponentService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'SearchBoxComponentService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'SearchboxService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'SearchboxService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'SearchPageMetaResolver',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProductSearchService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'BasePageMetaResolver',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ProductSearchService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'BasePageMetaResolver',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'SecurePortalConfigInitializer',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'BaseSiteService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfigInitializerService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'BaseSiteService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfigInitializerService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'SelectiveCartService',
    importPath: '@spartacus/cart/base/core',
    deprecatedParams: [
      {
        className: 'UserProfileFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'MultiCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'BaseSiteService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'UserProfileFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'MultiCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'BaseSiteService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'SemanticPathService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'RoutingConfigService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UrlParsingService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'RoutingConfigService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UrlParsingService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'SeoMetaService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'Title',
        importPath: '@angular/platform-browser',
      },
      {
        className: 'Meta',
        importPath: '@angular/platform-browser',
      },
      {
        className: 'PageMetaService',
        importPath: '@spartacus/core',
      },
      {
        className: 'PageMetaLinkService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'Title',
        importPath: '@angular/platform-browser',
      },
      {
        className: 'Meta',
        importPath: '@angular/platform-browser',
      },
      {
        className: 'PageMetaService',
        importPath: '@spartacus/core',
      },
      {
        className: 'PageMetaLinkService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'ServiceCheckoutReviewSubmitComponent',
    importPath: '@spartacus/s4-service/checkout',
    deprecatedParams: [
      {
        className: 'CheckoutDeliveryAddressFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'CheckoutPaymentFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutStepService',
        importPath: '@spartacus/checkout/base/components',
      },
      {
        className: 'CheckoutDeliveryModesFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'CheckoutPaymentTypeFacade',
        importPath: '@spartacus/checkout/b2b/root',
      },
      {
        className: 'CheckoutCostCenterFacade',
        importPath: '@spartacus/checkout/b2b/root',
      },
      {
        className: 'UserCostCenterService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'CheckoutDeliveryAddressFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'CheckoutPaymentFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'ActiveCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CheckoutStepService',
        importPath: '@spartacus/checkout/base/components',
      },
      {
        className: 'CheckoutDeliveryModesFacade',
        importPath: '@spartacus/checkout/base/root',
      },
      {
        className: 'CheckoutPaymentTypeFacade',
        importPath: '@spartacus/checkout/b2b/root',
      },
      {
        className: 'CheckoutCostCenterFacade',
        importPath: '@spartacus/checkout/b2b/root',
      },
      {
        className: 'UserCostCenterService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'SiteConnector',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'SiteAdapter',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'SiteAdapter',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'SiteContextComponentService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ContextServiceMap',
        importPath: '@spartacus/core',
      },
      {
        className: 'Injector',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ContextServiceMap',
        importPath: '@spartacus/core',
      },
      {
        className: 'Injector',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'SiteContextConfigInitializer',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'BaseSiteService',
        importPath: '@spartacus/core',
      },
      {
        className: 'JavaRegExpConverter',
        importPath: '@spartacus/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'BaseSiteService',
        importPath: '@spartacus/core',
      },
      {
        className: 'JavaRegExpConverter',
        importPath: '@spartacus/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'SiteContextEventBuilder',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'ActionsSubject',
        importPath: '@ngrx/store',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ActionsSubject',
        importPath: '@ngrx/store',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'SiteContextEventModule',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'SiteContextEventBuilder',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'SiteContextEventBuilder',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'SiteContextInterceptor',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CurrencyService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'SiteContextConfig',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'LanguageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CurrencyService',
        importPath: '@spartacus/core',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'SiteContextConfig',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'SiteContextParamsService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'SiteContextConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'Injector',
        importPath: '@angular/core',
      },
      {
        className: 'ContextServiceMap',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'SiteContextConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'Injector',
        importPath: '@angular/core',
      },
      {
        className: 'ContextServiceMap',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'SiteContextSelectorComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'SiteContextComponentService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'SiteContextComponentService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'SiteContextUrlSerializer',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'SiteContextParamsService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'SiteContextParamsService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'SkipLinkComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'SkipLinkService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'SkipLinkService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'SkipLinkDirective',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'SkipLinkService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'SkipLinkService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'SkipLinkService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'SkipLinkConfig',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'KeyboardFocusService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'SkipLinkConfig',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'KeyboardFocusService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'SmartEditCoreModule',
    importPath: '@spartacus/smartedit/core',
    deprecatedParams: [
      {
        className: 'SmartEditService',
        importPath: '@spartacus/smartedit/core',
      },
    ],
    removeParams: [
      {
        className: 'SmartEditService',
        importPath: '@spartacus/smartedit/core',
      },
    ],
  },
  {
    class: 'SmartEditLauncherService',
    importPath: '@spartacus/smartedit/root',
    deprecatedParams: [
      {
        className: 'SmartEditConfig',
        importPath: '@spartacus/smartedit/root',
      },
      {
        className: 'Location',
        importPath: '@angular/common',
      },
      {
        className: 'ScriptLoader',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'SmartEditConfig',
        importPath: '@spartacus/smartedit/root',
      },
      {
        className: 'Location',
        importPath: '@angular/common',
      },
      {
        className: 'ScriptLoader',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'SmartEditService',
    importPath: '@spartacus/smartedit/core',
    deprecatedParams: [
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'BaseSiteService',
        importPath: '@spartacus/core',
      },
      {
        className: 'NgZone',
        importPath: '@angular/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'RendererFactory2',
        importPath: '@angular/core',
      },
      {
        className: 'SmartEditConfig',
        importPath: '@spartacus/smartedit/root',
      },
    ],
    removeParams: [
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'BaseSiteService',
        importPath: '@spartacus/core',
      },
      {
        className: 'NgZone',
        importPath: '@angular/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'RendererFactory2',
        importPath: '@angular/core',
      },
      {
        className: 'SmartEditConfig',
        importPath: '@spartacus/smartedit/root',
      },
    ],
  },
  {
    class: 'SplitViewComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'SplitViewService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'BreakpointService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'SplitViewService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'BreakpointService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'StateEventService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'ActionsSubject',
        importPath: '@ngrx/store',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ActionsSubject',
        importPath: '@ngrx/store',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'StatePersistenceService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'StockConnector',
    importPath: '@spartacus/pickup-in-store/core',
    deprecatedParams: [
      {
        className: 'StockAdapter',
        importPath: '@spartacus/pickup-in-store/core',
      },
    ],
    removeParams: [
      {
        className: 'StockAdapter',
        importPath: '@spartacus/pickup-in-store/core',
      },
    ],
  },
  {
    class: 'StockEffect',
    importPath: '@spartacus/pickup-in-store/core',
    deprecatedParams: [
      {
        className: 'Actions',
        importPath: '@ngrx/effects',
      },
      {
        className: 'StockConnector',
        importPath: '@spartacus/pickup-in-store/core',
      },
    ],
    removeParams: [
      {
        className: 'Actions',
        importPath: '@ngrx/effects',
      },
      {
        className: 'StockConnector',
        importPath: '@spartacus/pickup-in-store/core',
      },
    ],
  },
  {
    class: 'StockNotificationComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'CurrentProductService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserInterestsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserNotificationPreferenceService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'CurrentProductService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserInterestsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserNotificationPreferenceService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ViewContainerRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'StockNotificationDialogComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'UserInterestsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'UserInterestsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'StoreFinderConnector',
    importPath: '@spartacus/storefinder/core',
    deprecatedParams: [
      {
        className: 'StoreFinderAdapter',
        importPath: '@spartacus/storefinder/core',
      },
    ],
    removeParams: [
      {
        className: 'StoreFinderAdapter',
        importPath: '@spartacus/storefinder/core',
      },
    ],
  },
  {
    class: 'StoreFinderGridComponent',
    importPath: '@spartacus/storefinder/components',
    deprecatedParams: [
      {
        className: 'StoreFinderService',
        importPath: '@spartacus/storefinder/core',
      },
      {
        className: 'ActivatedRoute',
        importPath: '@angular/router',
      },
    ],
    removeParams: [
      {
        className: 'StoreFinderService',
        importPath: '@spartacus/storefinder/core',
      },
      {
        className: 'ActivatedRoute',
        importPath: '@angular/router',
      },
    ],
  },
  {
    class: 'StoreFinderListComponent',
    importPath: '@spartacus/storefinder/components',
    deprecatedParams: [
      {
        className: 'StoreFinderService',
        importPath: '@spartacus/storefinder/core',
      },
      {
        className: 'any',
        importPath: '',
      },
    ],
    removeParams: [
      {
        className: 'StoreFinderService',
        importPath: '@spartacus/storefinder/core',
      },
      {
        className: 'any',
        importPath: '',
      },
    ],
  },
  {
    class: 'StoreFinderListItemComponent',
    importPath: '@spartacus/storefinder/components',
    deprecatedParams: [
      {
        className: 'StoreFinderService',
        importPath: '@spartacus/storefinder/core',
      },
    ],
    removeParams: [
      {
        className: 'StoreFinderService',
        importPath: '@spartacus/storefinder/core',
      },
    ],
  },
  {
    class: 'StoreFinderMapComponent',
    importPath: '@spartacus/storefinder/components',
    deprecatedParams: [
      {
        className: 'GoogleMapRendererService',
        importPath: '@spartacus/storefinder/core',
      },
    ],
    removeParams: [
      {
        className: 'GoogleMapRendererService',
        importPath: '@spartacus/storefinder/core',
      },
    ],
  },
  {
    class: 'StoreFinderSearchComponent',
    importPath: '@spartacus/storefinder/components',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'StoreFinderSearchResultComponent',
    importPath: '@spartacus/storefinder/components',
    deprecatedParams: [
      {
        className: 'StoreFinderService',
        importPath: '@spartacus/storefinder/core',
      },
      {
        className: 'ActivatedRoute',
        importPath: '@angular/router',
      },
      {
        className: 'StoreFinderConfig',
        importPath: '@spartacus/storefinder/core',
      },
    ],
    removeParams: [
      {
        className: 'StoreFinderService',
        importPath: '@spartacus/storefinder/core',
      },
      {
        className: 'ActivatedRoute',
        importPath: '@angular/router',
      },
      {
        className: 'StoreFinderConfig',
        importPath: '@spartacus/storefinder/core',
      },
    ],
  },
  {
    class: 'StoreFinderService',
    importPath: '@spartacus/storefinder/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'any',
        importPath: '',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'any',
        importPath: '',
      },
    ],
  },
  {
    class: 'StoreFinderStoreComponent',
    importPath: '@spartacus/storefinder/components',
    deprecatedParams: [
      {
        className: 'StoreFinderService',
        importPath: '@spartacus/storefinder/core',
      },
      {
        className: 'ActivatedRoute',
        importPath: '@angular/router',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'StoreFinderService',
        importPath: '@spartacus/storefinder/core',
      },
      {
        className: 'ActivatedRoute',
        importPath: '@angular/router',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'StoreFinderStoreDescriptionComponent',
    importPath: '@spartacus/storefinder/components',
    deprecatedParams: [
      {
        className: 'StoreFinderService',
        importPath: '@spartacus/storefinder/core',
      },
    ],
    removeParams: [
      {
        className: 'StoreFinderService',
        importPath: '@spartacus/storefinder/core',
      },
    ],
  },
  {
    class: 'StoreFinderStoresCountComponent',
    importPath: '@spartacus/storefinder/components',
    deprecatedParams: [
      {
        className: 'StoreFinderService',
        importPath: '@spartacus/storefinder/core',
      },
    ],
    removeParams: [
      {
        className: 'StoreFinderService',
        importPath: '@spartacus/storefinder/core',
      },
    ],
  },
  {
    class: 'StorefrontComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'HamburgerMenuService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'KeyboardFocusService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'HamburgerMenuService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'KeyboardFocusService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'StoreListComponent',
    importPath: '@spartacus/pickup-in-store/components',
    deprecatedParams: [
      {
        className: 'IntendedPickupLocationFacade',
        importPath: '@spartacus/pickup-in-store/root',
      },
      {
        className: 'PickupLocationsSearchFacade',
        importPath: '@spartacus/pickup-in-store/root',
      },
    ],
    removeParams: [
      {
        className: 'IntendedPickupLocationFacade',
        importPath: '@spartacus/pickup-in-store/root',
      },
      {
        className: 'PickupLocationsSearchFacade',
        importPath: '@spartacus/pickup-in-store/root',
      },
    ],
  },
  {
    class: 'StoreSearchComponent',
    importPath: '@spartacus/pickup-in-store/components',
    deprecatedParams: [
      {
        className: 'CurrentLocationService',
        importPath: '',
      },
    ],
    removeParams: [
      {
        className: 'CurrentLocationService',
        importPath: '',
      },
    ],
  },
  {
    class: 'SubscriptionBillingDetailsPageMetaResolver',
    importPath: '@spartacus/subscription-billing/core',
    deprecatedParams: [
      {
        className: 'BasePageMetaResolver',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'BasePageMetaResolver',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'SubscriptionBillingEventModule',
    importPath: '@spartacus/subscription-billing/root',
    deprecatedParams: [
      {
        className: 'SubscriptionBillingEventListener',
        importPath: '@spartacus/subscription-billing/root',
      },
    ],
    removeParams: [
      {
        className: 'SubscriptionBillingEventListener',
        importPath: '@spartacus/subscription-billing/root',
      },
    ],
  },
  {
    class: 'SubscriptionDetailsPageMetaResolver',
    importPath: '@spartacus/subscription-billing/core',
    deprecatedParams: [
      {
        className: 'BasePageMetaResolver',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'BasePageMetaResolver',
        importPath: '@spartacus/core',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'SuggestedAddressDialogComponent',
    importPath: '@spartacus/user/profile/components',
    deprecatedParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'SupplementHashAnchorsPipe',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'Renderer2',
        importPath: '@angular/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Renderer2',
        importPath: '@angular/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'TableComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'TableRendererService',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'TableRendererService',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'TableDataCellComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'OutletContextData',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'OutletContextData',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'TableHeaderCellComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'OutletContextData',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'OutletContextData',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'TableRendererService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'OutletService',
        importPath: '',
      },
      {
        className: 'TableConfig',
        importPath: '',
      },
    ],
    removeParams: [
      {
        className: 'OutletService',
        importPath: '',
      },
      {
        className: 'TableConfig',
        importPath: '',
      },
    ],
  },
  {
    class: 'TableService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'BreakpointService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'TableConfig',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'BreakpointService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'TableConfig',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'TabParagraphContainerComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'ThemeService',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'SiteContextConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'RendererFactory2',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'SiteContextConfig',
        importPath: '@spartacus/core',
      },
      {
        className: 'RendererFactory2',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'TmsService',
    importPath: '@spartacus/tracking/tms/core',
    deprecatedParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'TmsConfig',
        importPath: '@spartacus/tracking/tms/core',
      },
      {
        className: 'Injector',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'WindowRef',
        importPath: '@spartacus/core',
      },
      {
        className: 'TmsConfig',
        importPath: '@spartacus/tracking/tms/core',
      },
      {
        className: 'Injector',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'ToggleLinkCellComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'OutletContextData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'UnitTreeService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
    removeParams: [
      {
        className: 'OutletContextData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'UnitTreeService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
  },
  {
    class: 'ToggleStatusComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'MessageService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'DisableInfoService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
    removeParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'MessageService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'DisableInfoService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
  },
  {
    class: 'TokenRevocationInterceptor',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'AuthStorageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthConfigService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'AuthStorageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthConfigService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'TrackingEventsComponent',
    importPath: '@spartacus/order/components',
    deprecatedParams: [
      {
        className: 'OrderHistoryFacade',
        importPath: '@spartacus/order/root',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'OrderHistoryFacade',
        importPath: '@spartacus/order/root',
      },
      {
        className: 'LaunchDialogService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'TrackingService',
    importPath: '@spartacus/cds',
    deprecatedParams: [
      {
        className: 'ProfileTagLifecycleService',
        importPath: '@spartacus/cds',
      },
      {
        className: 'ProfileTagPushEventsService',
        importPath: '@spartacus/cds',
      },
      {
        className: 'ProfileTagEventService',
        importPath: '@spartacus/cds',
      },
    ],
    removeParams: [
      {
        className: 'ProfileTagLifecycleService',
        importPath: '@spartacus/cds',
      },
      {
        className: 'ProfileTagPushEventsService',
        importPath: '@spartacus/cds',
      },
      {
        className: 'ProfileTagEventService',
        importPath: '@spartacus/cds',
      },
    ],
  },
  {
    class: 'TranslatePipe',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'TranslationChunkService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'I18nConfig',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'I18nConfig',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'UnifiedInjector',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'Injector',
        importPath: '@angular/core',
      },
      {
        className: 'LazyModulesService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Injector',
        importPath: '@angular/core',
      },
      {
        className: 'LazyModulesService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'UnitAddressDetailsComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'CurrentUnitService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'UserAddressService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'CurrentUnitService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'UserAddressService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'UnitAddressFormComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'UnitAddressFormService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'CurrentUnitService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
    removeParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'UnitAddressFormService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'CurrentUnitService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
  },
  {
    class: 'UnitAddressFormService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'UserAddressService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserProfileFacade',
        importPath: '@spartacus/user/profile/root',
      },
    ],
    removeParams: [
      {
        className: 'UserAddressService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserProfileFacade',
        importPath: '@spartacus/user/profile/root',
      },
    ],
  },
  {
    class: 'UnitAddressItemService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'CurrentUnitAddressService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UnitAddressFormService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'CurrentUnitAddressService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UnitAddressFormService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'UnitAddressListService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'UnitApproverListService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'UnitChildCreateComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'CurrentUnitService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
    removeParams: [
      {
        className: 'CurrentUnitService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
  },
  {
    class: 'UnitChildItemService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'CurrentUnitChildService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UnitFormService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'CurrentUnitChildService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UnitFormService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'UnitChildrenComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'CurrentUnitService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
    removeParams: [
      {
        className: 'CurrentUnitService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
  },
  {
    class: 'UnitChildrenService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'UnitCostCenterCreateComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'CurrentUnitService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
    removeParams: [
      {
        className: 'CurrentUnitService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
  },
  {
    class: 'UnitCostCenterListComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'CurrentUnitService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
    removeParams: [
      {
        className: 'CurrentUnitService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
  },
  {
    class: 'UnitCostCenterListService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'UnitDetailsComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'UnitFormComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'UnitItemService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'CurrentUnitService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UnitFormService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'CurrentUnitService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UnitFormService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'UnitLevelOrderDetailService',
    importPath: '@spartacus/organization/unit-order/components',
    deprecatedParams: [
      {
        className: 'UnitOrderFacade',
        importPath: '@spartacus/organization/unit-order/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'UnitOrderFacade',
        importPath: '@spartacus/organization/unit-order/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'UnitLevelOrderHistoryComponent',
    importPath: '@spartacus/organization/unit-order/components',
    deprecatedParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UnitOrderFacade',
        importPath: '@spartacus/organization/unit-order/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UnitOrderFacade',
        importPath: '@spartacus/organization/unit-order/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'UnitLevelOrdersViewerGuard',
    importPath: '@spartacus/organization/unit-order/core',
    deprecatedParams: [
      {
        className: 'UserAccountFacade',
        importPath: '@spartacus/user/account/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'UserAccountFacade',
        importPath: '@spartacus/user/account/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'UnitListComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'UnitTreeService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'UnitTreeService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'UnitListService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
      {
        className: 'UnitItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'UnitTreeService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
    removeParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
      {
        className: 'UnitItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'UnitTreeService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
  },
  {
    class: 'UnitOrderConnector',
    importPath: '@spartacus/organization/unit-order/core',
    deprecatedParams: [
      {
        className: 'UnitOrderAdapter',
        importPath: '@spartacus/organization/unit-order/core',
      },
    ],
    removeParams: [
      {
        className: 'UnitOrderAdapter',
        importPath: '@spartacus/organization/unit-order/core',
      },
    ],
  },
  {
    class: 'UnitOrderDetailsOrderEntriesContext',
    importPath: '@spartacus/organization/unit-order/components',
    deprecatedParams: [
      {
        className: 'UnitLevelOrderDetailService',
        importPath: '@spartacus/organization/unit-order/components',
      },
    ],
    removeParams: [
      {
        className: 'UnitLevelOrderDetailService',
        importPath: '@spartacus/organization/unit-order/components',
      },
    ],
  },
  {
    class: 'UnitOrderService',
    importPath: '@spartacus/organization/unit-order/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'UnitUserCreateComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'CurrentUnitService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
    removeParams: [
      {
        className: 'CurrentUnitService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
  },
  {
    class: 'UnitUserListComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'CurrentUnitService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'CurrentUnitService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'UnitUserListService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'UnitUserRolesCellComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'OutletContextData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'OutletContextData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'UnitUserRolesFormComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'UnitUserRolesFormService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
      {
        className: 'UserItemService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
    removeParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'UnitUserRolesFormService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
      {
        className: 'UserItemService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
  },
  {
    class: 'UnitUserRolesFormService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'UnitUserRolesItemService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'CurrentUnitUserService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UnitUserRolesFormService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'CurrentUnitUserService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UnitUserRolesFormService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'UpdateEmailComponent',
    importPath: '@spartacus/user/profile/components',
    deprecatedParams: [
      {
        className: 'UpdateEmailComponentService',
        importPath: '@spartacus/user/profile/components',
      },
    ],
    removeParams: [
      {
        className: 'UpdateEmailComponentService',
        importPath: '@spartacus/user/profile/components',
      },
    ],
  },
  {
    class: 'UpdateEmailComponentService',
    importPath: '@spartacus/user/profile/components',
    deprecatedParams: [
      {
        className: 'UserEmailFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthRedirectService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'UserEmailFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthRedirectService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'UpdatePasswordComponent',
    importPath: '@spartacus/user/profile/components',
    deprecatedParams: [
      {
        className: 'UpdatePasswordComponentService',
        importPath: '@spartacus/user/profile/components',
      },
    ],
    removeParams: [
      {
        className: 'UpdatePasswordComponentService',
        importPath: '@spartacus/user/profile/components',
      },
    ],
  },
  {
    class: 'UpdatePasswordComponentService',
    importPath: '@spartacus/user/profile/components',
    deprecatedParams: [
      {
        className: 'UserPasswordFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthRedirectService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'UserPasswordFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthRedirectService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'UpdateProfileComponent',
    importPath: '@spartacus/user/profile/components',
    deprecatedParams: [
      {
        className: 'UpdateProfileComponentService',
        importPath: '@spartacus/user/profile/components',
      },
    ],
    removeParams: [
      {
        className: 'UpdateProfileComponentService',
        importPath: '@spartacus/user/profile/components',
      },
    ],
  },
  {
    class: 'UpdateProfileComponentService',
    importPath: '@spartacus/user/profile/components',
    deprecatedParams: [
      {
        className: 'UserProfileFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'UserProfileFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'UrlMatcherService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'GlobService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'GlobService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'UrlParsingService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'Router',
        importPath: '@angular/router',
      },
    ],
    removeParams: [
      {
        className: 'Router',
        importPath: '@angular/router',
      },
    ],
  },
  {
    class: 'UrlPipe',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'UserAccountConnector',
    importPath: '@spartacus/user/account/core',
    deprecatedParams: [
      {
        className: 'UserAccountAdapter',
        importPath: '@spartacus/user/account/core',
      },
    ],
    removeParams: [
      {
        className: 'UserAccountAdapter',
        importPath: '@spartacus/user/account/core',
      },
    ],
  },
  {
    class: 'UserAccountEventListener',
    importPath: '@spartacus/user/account/root',
    deprecatedParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'UserAccountEventModule',
    importPath: '@spartacus/user/account/root',
    deprecatedParams: [
      {
        className: 'UserAccountEventListener',
        importPath: '@spartacus/user/account/root',
      },
    ],
    removeParams: [
      {
        className: 'UserAccountEventListener',
        importPath: '@spartacus/user/account/root',
      },
    ],
  },
  {
    class: 'UserAccountService',
    importPath: '@spartacus/user/account/core',
    deprecatedParams: [
      {
        className: 'UserAccountConnector',
        importPath: '@spartacus/user/account/core',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'QueryService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'UserAccountConnector',
        importPath: '@spartacus/user/account/core',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'QueryService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'UserAddressConnector',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'UserAddressAdapter',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'UserAddressAdapter',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'UserAddressService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserAddressConnector',
        importPath: '@spartacus/core',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserAddressConnector',
        importPath: '@spartacus/core',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'UserApproverListService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'UserAuthEventBuilder',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'StateEventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'StateEventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'UserAuthEventModule',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'UserAuthEventBuilder',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'UserAuthEventBuilder',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'UserChangePasswordFormComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'UserItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'UserChangePasswordFormService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'MessageService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
    removeParams: [
      {
        className: 'UserItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'UserChangePasswordFormService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'MessageService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
  },
  {
    class: 'UserConsentConnector',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'UserConsentAdapter',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'UserConsentAdapter',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'UserConsentService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'UserCostCenterConnector',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'UserCostCenterAdapter',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'UserCostCenterAdapter',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'UserCostCenterService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'UserDetailsCellComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
      {
        className: 'OutletContextData',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
      {
        className: 'OutletContextData',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'UserDetailsComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'UserEmailService',
    importPath: '@spartacus/user/profile/core',
    deprecatedParams: [
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserProfileConnector',
        importPath: '@spartacus/user/profile/core',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserProfileConnector',
        importPath: '@spartacus/user/profile/core',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'UserEventBuilder',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'StateEventService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'StateEventService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'UserEventModule',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'UserEventBuilder',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'UserEventBuilder',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'UserFormComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
      {
        className: 'UserProfileFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
      {
        className: 'UserProfileFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'UserGroupConnector',
    importPath: '@spartacus/organization/administration/core',
    deprecatedParams: [
      {
        className: 'UserGroupAdapter',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'UserGroupAdapter',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'UserGroupDetailsComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
    removeParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
  },
  {
    class: 'UserGroupFormComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'ItemService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'OrgUnitService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'UserGroupItemService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'CurrentUserGroupService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserGroupFormService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'UserGroupService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'CurrentUserGroupService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserGroupFormService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'UserGroupService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'UserGroupListService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'UserGroupService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'UserGroupService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'UserGroupPermissionListService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'UserGroupService',
        importPath: '@spartacus/organization/administration/core',
      },
      {
        className: 'PermissionService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'UserGroupService',
        importPath: '@spartacus/organization/administration/core',
      },
      {
        className: 'PermissionService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'UserGroupService',
    importPath: '@spartacus/organization/administration/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'UserGroupUserListComponent',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'CurrentUserGroupService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'UserGroupUserListService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
    removeParams: [
      {
        className: 'CurrentUserGroupService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'UserGroupUserListService',
        importPath: '@spartacus/organization/administration/components',
      },
    ],
  },
  {
    class: 'UserGroupUserListService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'UserGroupService',
        importPath: '@spartacus/organization/administration/core',
      },
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'UserGroupService',
        importPath: '@spartacus/organization/administration/core',
      },
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'UserGuard',
    importPath: '@spartacus/organization/administration/core',
    deprecatedParams: [
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
    ],
    removeParams: [
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Router',
        importPath: '@angular/router',
      },
    ],
  },
  {
    class: 'UserInterestsConnector',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'UserInterestsAdapter',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'UserInterestsAdapter',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'UserInterestsService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'UserItemService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'CurrentUserService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserFormService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'CurrentUserService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserFormService',
        importPath: '@spartacus/organization/administration/components',
      },
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'UserListService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'UserNotificationPreferenceService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'UserPasswordService',
    importPath: '@spartacus/user/profile/core',
    deprecatedParams: [
      {
        className: 'UserProfileConnector',
        importPath: '@spartacus/user/profile/core',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'UserProfileConnector',
        importPath: '@spartacus/user/profile/core',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'UserPaymentConnector',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'UserPaymentAdapter',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'UserPaymentAdapter',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'UserPaymentService',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'UserPermissionListService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
      {
        className: 'PermissionService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
      {
        className: 'PermissionService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'UserProfileConnector',
    importPath: '@spartacus/user/profile/core',
    deprecatedParams: [
      {
        className: 'UserProfileAdapter',
        importPath: '@spartacus/user/profile/core',
      },
    ],
    removeParams: [
      {
        className: 'UserProfileAdapter',
        importPath: '@spartacus/user/profile/core',
      },
    ],
  },
  {
    class: 'UserProfileService',
    importPath: '@spartacus/user/profile/core',
    deprecatedParams: [
      {
        className: 'UserAccountFacade',
        importPath: '@spartacus/user/account/root',
      },
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserProfileConnector',
        importPath: '@spartacus/user/profile/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'QueryService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'UserAccountFacade',
        importPath: '@spartacus/user/account/root',
      },
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserProfileConnector',
        importPath: '@spartacus/user/profile/core',
      },
      {
        className: 'EventService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
      {
        className: 'QueryService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'UserRegisterService',
    importPath: '@spartacus/user/profile/core',
    deprecatedParams: [
      {
        className: 'UserProfileService',
        importPath: '@spartacus/user/profile/core',
      },
      {
        className: 'UserProfileConnector',
        importPath: '@spartacus/user/profile/core',
      },
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
    ],
    removeParams: [
      {
        className: 'UserProfileService',
        importPath: '@spartacus/user/profile/core',
      },
      {
        className: 'UserProfileConnector',
        importPath: '@spartacus/user/profile/core',
      },
      {
        className: 'AuthService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CommandService',
        importPath: '@spartacus/core',
      },
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
    ],
  },
  {
    class: 'UserRegistrationConnector',
    importPath: '@spartacus/organization/user-registration/core',
    deprecatedParams: [
      {
        className: 'UserRegistrationAdapter',
        importPath: '@spartacus/organization/user-registration/core',
      },
    ],
    removeParams: [
      {
        className: 'UserRegistrationAdapter',
        importPath: '@spartacus/organization/user-registration/core',
      },
    ],
  },
  {
    class: 'UserRegistrationFormComponent',
    importPath: '@spartacus/organization/user-registration/components',
    deprecatedParams: [
      {
        className: 'UserRegistrationFormService',
        importPath: '@spartacus/organization/user-registration/components',
      },
    ],
    removeParams: [
      {
        className: 'UserRegistrationFormService',
        importPath: '@spartacus/organization/user-registration/components',
      },
    ],
  },
  {
    class: 'UserRegistrationFormService',
    importPath: '@spartacus/organization/user-registration/components',
    deprecatedParams: [
      {
        className: 'UserRegisterFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'UserAddressService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserRegistrationFacade',
        importPath: '@spartacus/organization/user-registration/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthConfigService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'FormBuilder',
        importPath: '@angular/forms',
      },
    ],
    removeParams: [
      {
        className: 'UserRegisterFacade',
        importPath: '@spartacus/user/profile/root',
      },
      {
        className: 'UserAddressService',
        importPath: '@spartacus/core',
      },
      {
        className: 'UserRegistrationFacade',
        importPath: '@spartacus/organization/user-registration/root',
      },
      {
        className: 'TranslationService',
        importPath: '@spartacus/core',
      },
      {
        className: 'GlobalMessageService',
        importPath: '@spartacus/core',
      },
      {
        className: 'AuthConfigService',
        importPath: '@spartacus/core',
      },
      {
        className: 'RoutingService',
        importPath: '@spartacus/core',
      },
      {
        className: 'FormBuilder',
        importPath: '@angular/forms',
      },
    ],
  },
  {
    class: 'UserUserGroupListService',
    importPath: '@spartacus/organization/administration/components',
    deprecatedParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
      {
        className: 'UserGroupService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
    removeParams: [
      {
        className: 'TableService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'B2BUserService',
        importPath: '@spartacus/organization/administration/core',
      },
      {
        className: 'UserGroupService',
        importPath: '@spartacus/organization/administration/core',
      },
    ],
  },
  {
    class: 'VariantConfiguratorOccAdapter',
    importPath: '@spartacus/product-configurator/rulebased',
    deprecatedParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfiguratorExpertModeService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
    removeParams: [
      {
        className: 'HttpClient',
        importPath: '@angular/common/http',
      },
      {
        className: 'OccEndpointsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConverterService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ConfiguratorExpertModeService',
        importPath: '@spartacus/product-configurator/rulebased',
      },
    ],
  },
  {
    class: 'VariantConfiguratorPageLayoutHandler',
    importPath: '@spartacus/product-configurator/rulebased/root',
    deprecatedParams: [
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'BreakpointService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'LayoutConfig',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'CommonConfiguratorUtilsService',
        importPath: '@spartacus/product-configurator/common',
      },
    ],
    removeParams: [
      {
        className: 'ConfiguratorRouterExtractorService',
        importPath: '@spartacus/product-configurator/common',
      },
      {
        className: 'BreakpointService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'LayoutConfig',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'CommonConfiguratorUtilsService',
        importPath: '@spartacus/product-configurator/common',
      },
    ],
  },
  {
    class: 'VideoComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'MediaService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'CmsComponentData',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'MediaService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'SemanticPathService',
        importPath: '@spartacus/core',
      },
      {
        className: 'CmsService',
        importPath: '@spartacus/core',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'ViewComponent',
    importPath: '@spartacus/storefront',
    deprecatedParams: [
      {
        className: 'SplitViewService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
    ],
    removeParams: [
      {
        className: 'SplitViewService',
        importPath: '@spartacus/storefront',
      },
      {
        className: 'ElementRef',
        importPath: '@angular/core',
      },
      {
        className: 'ChangeDetectorRef',
        importPath: '@angular/core',
      },
    ],
  },
  {
    class: 'WindowRef',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'any',
        importPath: '',
      },
      {
        className: 'Object',
        importPath: '',
      },
      {
        className: 'string',
        importPath: '',
      },
      {
        className: 'string',
        importPath: '',
      },
    ],
    removeParams: [
      {
        className: 'any',
        importPath: '',
      },
      {
        className: 'Object',
        importPath: '',
      },
      {
        className: 'string',
        importPath: '',
      },
      {
        className: 'string',
        importPath: '',
      },
    ],
  },
  {
    class: 'WishListComponent',
    importPath: '@spartacus/cart/wish-list/components',
    deprecatedParams: [
      {
        className: 'WishListFacade',
        importPath: '@spartacus/cart/wish-list/root',
      },
    ],
    removeParams: [
      {
        className: 'WishListFacade',
        importPath: '@spartacus/cart/wish-list/root',
      },
    ],
  },
  {
    class: 'WishListItemComponent',
    importPath: '@spartacus/cart/wish-list/components',
    deprecatedParams: [
      {
        className: 'ProductListItemContextSource',
        importPath: '@spartacus/storefront',
      },
    ],
    removeParams: [
      {
        className: 'ProductListItemContextSource',
        importPath: '@spartacus/storefront',
      },
    ],
  },
  {
    class: 'WishListService',
    importPath: '@spartacus/cart/wish-list/core',
    deprecatedParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserAccountFacade',
        importPath: '@spartacus/user/account/root',
      },
      {
        className: 'MultiCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'Store',
        importPath: '@ngrx/store',
      },
      {
        className: 'UserAccountFacade',
        importPath: '@spartacus/user/account/root',
      },
      {
        className: 'MultiCartFacade',
        importPath: '@spartacus/cart/base/root',
      },
      {
        className: 'UserIdService',
        importPath: '@spartacus/core',
      },
    ],
  },
  {
    class: 'WithCredentialsInterceptor',
    importPath: '@spartacus/core',
    deprecatedParams: [
      {
        className: 'OccConfig',
        importPath: '@spartacus/core',
      },
    ],
    removeParams: [
      {
        className: 'OccConfig',
        importPath: '@spartacus/core',
      },
    ],
  },
];
