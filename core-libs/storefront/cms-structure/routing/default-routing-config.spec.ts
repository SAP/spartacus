/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { TestBed } from '@angular/core/testing';
import { FeatureToggles, RoutingConfig } from '@spartacus/core';
import { defaultRoutesConfigFactory } from './default-routing-config';

/** Legacy JDK17 (ROPC support) configuration */
const expectedLegacyRoutesConfig: RoutingConfig = {
  routing: {
    routes: {
      brand: {
        paths: ['Brands/:brandName/c/:brandCode'],
      },
      category: {
        paramsMapping: {
          categoryCode: 'code',
        },
        paths: ['category/:categoryCode'],
      },
      couponClaim: {
        paramsMapping: {
          couponCode: 'code',
        },
        paths: ['my-account/coupon/claim/:couponCode'],
      },
      coupons: {
        paths: ['my-account/coupons'],
      },
      forgotPassword: {
        authFlow: true,
        paths: ['login/forgot-password'],
        protected: false,
      },
      home: {
        paths: [''],
      },
      login: {
        authFlow: true,
        paths: ['login'],
        protected: false,
      },
      logout: {
        authFlow: true,
        paths: ['logout'],
        protected: false,
      },
      myInterests: {
        paths: ['my-account/my-interests'],
      },
      notFound: {
        paths: ['not-found'],
      },
      notificationPreference: {
        paths: ['my-account/notification-preference'],
      },
      product: {
        paramsMapping: {
          productCode: 'code',
        },
        paths: ['product/:productCode/:name', 'product/:productCode'],
      },
      register: {
        authFlow: true,
        paths: ['login/register'],
        protected: false,
      },
      resetPassword: {
        authFlow: true,
        paths: ['login/pw/change'],
        protected: false,
      },
      search: {
        paths: ['search/:query'],
      },
      termsAndConditions: {
        paths: ['terms-and-conditions'],
      },
      verifyToken: {
        authFlow: true,
        paths: ['login/verify-token'],
        protected: false,
      },
      verifyTokenForRegistration: {
        authFlow: true,
        paths: ['register/verify-token'],
        protected: false,
      },
    },
  },
};

/** Configuration supporting authorization code flow */
const expectedAuthorizationCodeDefaultRoutes: RoutingConfig = {
  routing: {
    routes: {
      ...expectedLegacyRoutesConfig.routing?.routes,

      login: {
        authFlow: true,
        paths: ['sign-in'],
        protected: false,
      },
      loginForm: {
        authFlow: true,
        paths: ['login'],
        protected: false,
      },
    },
  },
};

/** Complete configuration when all flags are enabled */
const expectedOauthCallbackPageRoutesConfig: RoutingConfig = {
  routing: {
    routes: {
      ...expectedAuthorizationCodeDefaultRoutes.routing?.routes,

      oAuthCallback: {
        authFlow: true,
        paths: ['oauth-callback'],
        protected: false,
      },
    },
  },
};

describe('defaultAuthConfigFactory', () => {
  let featureToggles: FeatureToggles;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: FeatureToggles,
          useValue: {
            authorizationCodeFlowByDefault: false,
            asyncAuthConfigInitializer: false,
            oauthCallbackPage: false,
          } satisfies FeatureToggles,
        },
      ],
    });

    featureToggles = TestBed.inject(FeatureToggles);
  });

  //////////////////////// 0 flags

  describe('with all feature flags disabled', () => {
    it('should provide the legacy routes config', () => {
      const actual = TestBed.runInInjectionContext(defaultRoutesConfigFactory);

      expect(actual).toEqual(expectedLegacyRoutesConfig);
    });
  });

  //////////////////////// 1 flags

  describe('with authorizationCodeFlowByDefault flag', () => {
    beforeEach(() => {
      featureToggles.authorizationCodeFlowByDefault = true;
    });

    it('should provide authorization code flow auth routes', () => {
      const actual = TestBed.runInInjectionContext(defaultRoutesConfigFactory);

      expect(actual).toEqual(expectedAuthorizationCodeDefaultRoutes);
    });
  });

  describe('with oauthCallbackPage flag enabled', () => {
    beforeEach(() => {
      featureToggles.oauthCallbackPage = true;
    });

    it('should provide the legacy routes config', () => {
      const actual = TestBed.runInInjectionContext(defaultRoutesConfigFactory);

      expect(actual).toEqual(expectedLegacyRoutesConfig);
    });
  });

  describe('with asyncAuthConfigInitializer flag enabled', () => {
    beforeEach(() => {
      featureToggles.asyncAuthConfigInitializer = true;
    });

    it('should provide the legacy routes config', () => {
      const actual = TestBed.runInInjectionContext(defaultRoutesConfigFactory);

      expect(actual).toEqual(expectedLegacyRoutesConfig);
    });
  });

  //////////////////////// 2 flags

  describe('with authorizationCodeFlowByDefault and oauthCallbackPage flag enabled', () => {
    beforeEach(() => {
      featureToggles.authorizationCodeFlowByDefault = true;
      featureToggles.oauthCallbackPage = true;
    });

    it('should provide authorization code flow auth routes', () => {
      const actual = TestBed.runInInjectionContext(defaultRoutesConfigFactory);

      expect(actual).toEqual(expectedAuthorizationCodeDefaultRoutes);
    });
  });

  describe('with authorizationCodeFlowByDefault and asyncAuthConfigInitializer flag enabled', () => {
    beforeEach(() => {
      featureToggles.authorizationCodeFlowByDefault = true;
      featureToggles.asyncAuthConfigInitializer = true;
    });

    it('should provide authorization code flow auth routes', () => {
      const actual = TestBed.runInInjectionContext(defaultRoutesConfigFactory);

      expect(actual).toEqual(expectedAuthorizationCodeDefaultRoutes);
    });
  });

  describe('with asyncAuthConfigInitializer and oauthCallbackPage flag enabled', () => {
    beforeEach(() => {
      featureToggles.asyncAuthConfigInitializer = true;
      featureToggles.oauthCallbackPage = true;
    });

    it('should provide the legacy routes config', () => {
      const actual = TestBed.runInInjectionContext(defaultRoutesConfigFactory);

      expect(actual).toEqual(expectedLegacyRoutesConfig);
    });
  });

  //////////////////////// 3 flags

  describe('with authorizationCodeFlowByDefault and asyncAuthConfigInitializer and oauthCallbackPage flag enabled', () => {
    beforeEach(() => {
      featureToggles.authorizationCodeFlowByDefault = true;
      featureToggles.asyncAuthConfigInitializer = true;
      featureToggles.oauthCallbackPage = true;
    });

    it('should provide authorization code routes and include the oauth callback page route', () => {
      const actual = TestBed.runInInjectionContext(defaultRoutesConfigFactory);

      expect(actual).toEqual(expectedOauthCallbackPageRoutesConfig);
    });
  });
});
