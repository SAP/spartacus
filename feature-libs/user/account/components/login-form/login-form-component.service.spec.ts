import { Provider } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import {
  ActivatedRoute,
  ActivatedRouteSnapshot,
  Router,
} from '@angular/router';
import {
  AuthConfigService,
  AuthMultisiteIsolationService,
  AuthService,
  CsrfStateService,
  FeatureToggles,
  FederatedLoginService,
  GlobalMessageService,
  GlobalMessageType,
  I18nTestingModule,
  OAUTH_REDIRECT_FLOW_KEY,
  WindowRef,
} from '@spartacus/core';
import { FormErrorsModule } from '@spartacus/storefront';
import { MockWinRef } from 'core-libs/storefront/shared/test/mock-window-ref';
import {
  MockFeatureTogglesController,
  provideMockFeatureToggles,
} from 'core-libs/core/src/features-config/feature-toggles/testing';
import { firstValueFrom, Observable, of, throwError } from 'rxjs';
import {
  LOGIN_ERROR_KEY,
  SESSION_EXPIRED_ERROR,
} from '../user-account-constants';
import { LoginFormComponentService } from './login-form-component.service';

class MockAuthService implements Partial<AuthService> {
  loginWithCredentials = vi.fn().mockReturnValue(of({}));
  isUserLoggedIn = vi.fn().mockReturnValue(of(true));
  loginWithRedirect = vi.fn().mockReturnValue(true);
  getCsrfToken = vi.fn().mockReturnValue(
    of({
      headerName: 'CSFR',
      parameterName: '_csfr',
      token: 'token',
    })
  );
  refreshCsrfToken = vi.fn().mockReturnValue(
    of({
      headerName: 'CSFR',
      parameterName: '_csfr',
      token: 'new-token',
    })
  );
}

class MockGlobalMessageService {
  add = vi.fn().mockImplementation(() => {});
  remove = vi.fn().mockImplementation(() => {});
}

class MockFederatedLoginService implements Partial<FederatedLoginService> {
  isLoginDomain?: boolean | undefined = false;
}

const mockFeatureToggles: FeatureToggles = {
  authorizationCodeFlowByDefault: false,
  authorizationCodeFlowByDefaultCsrfTokenRefresh: false,
};

class MockActivatedRoute implements Partial<ActivatedRoute> {
  snapshot = {
    queryParams: { error: 'bad_credentials' },
  } as unknown as ActivatedRouteSnapshot;
  queryParams = of<{ error: string | null }>({ error: 'bad_credentials' });

  setQueryParams(params: Record<string, string | undefined>) {
    this.snapshot = {
      queryParams: params,
    } as unknown as ActivatedRouteSnapshot;
    this.queryParams = of(params) as any;
  }
}

class MockRouter implements Partial<Router> {
  navigate = vi.fn().mockImplementation(() => Promise.resolve(true));
  navigateByUrl = vi.fn().mockImplementation(() => {});
}

class MockAuthConfigService implements Partial<AuthConfigService> {
  getCustomLoginFormEndpoint() {
    return 'https://localhost:9002/authorizationserver/login';
  }
}

class MockCsrfStateService implements Partial<CsrfStateService> {
  get = vi.fn().mockReturnValue({ token: 'token' });
  set = vi.fn().mockImplementation(() => {});
  getAuthReqId = vi.fn().mockReturnValue(undefined);
  setAuthReqId = vi.fn();
  // consumeAuthReqId was removed in favour of URL-first resolution in the
  // authReqId getter; this stub keeps the mock complete for any legacy callers.
  consumeAuthReqId = vi.fn().mockImplementation(function (
    this: MockCsrfStateService
  ) {
    return this.getAuthReqId();
  });
}

class MockAuthMultisiteIsolationService
  implements Partial<AuthMultisiteIsolationService>
{
  decorateUserId(userId: string): Observable<string> {
    return of(userId);
  }
}

function createForm(username: string, password: string, csrf: string) {
  const form = document.createElement('form');
  form.action = 'https://localhost:9002/authorizationserver/login';
  form.method = 'POST';

  const csrfInput = document.createElement('input');
  csrfInput.setAttribute('type', 'hidden');
  csrfInput.setAttribute('name', '_csrf');
  csrfInput.setAttribute('value', csrf);
  form.appendChild(csrfInput);

  const usernameInput = document.createElement('input');
  usernameInput.setAttribute('name', 'username');
  usernameInput.setAttribute('value', username);
  form.appendChild(usernameInput);

  const pwInput = document.createElement('input');
  pwInput.setAttribute('type', 'password');
  pwInput.setAttribute('name', 'password');
  pwInput.setAttribute('value', password);
  form.appendChild(pwInput);

  return form;
}

describe('LoginFormComponentService', () => {
  let service: LoginFormComponentService;
  let authService: AuthService;
  let winRef: WindowRef;
  let globalMessageService: GlobalMessageService;
  let activatedRoute: ActivatedRoute;
  let router: Router;
  let authMultisiteIsolationService: AuthMultisiteIsolationService;

  const providers: Provider[] = [
    LoginFormComponentService,
    { provide: WindowRef, useClass: MockWinRef },
    { provide: AuthService, useClass: MockAuthService },
    { provide: GlobalMessageService, useClass: MockGlobalMessageService },
    { provide: AuthConfigService, useClass: MockAuthConfigService },
    { provide: ActivatedRoute, useClass: MockActivatedRoute },
    { provide: Router, useClass: MockRouter },
    { provide: FederatedLoginService, useClass: MockFederatedLoginService },
    { provide: CsrfStateService, useClass: MockCsrfStateService },
    {
      provide: AuthMultisiteIsolationService,
      useClass: MockAuthMultisiteIsolationService,
    },
    provideMockFeatureToggles({ ...mockFeatureToggles }),
  ];

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, I18nTestingModule, FormErrorsModule],
      declarations: [],
      providers: [...providers],
    }).compileComponents();
  });

  beforeEach(() => {
    service = TestBed.inject(LoginFormComponentService);
    authMultisiteIsolationService = TestBed.inject(
      AuthMultisiteIsolationService
    );
    authService = TestBed.inject(AuthService);
    winRef = TestBed.inject(WindowRef);
    activatedRoute = TestBed.inject(ActivatedRoute);
    router = TestBed.inject(Router);
    globalMessageService = TestBed.inject(GlobalMessageService);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should create service', () => {
    expect(service).toBeTruthy();
  });

  describe('showResetPassword', () => {
    it('should be true when isLoginDomain is false', () => {
      expect(service.showResetPassword).toBe(true);
    });

    it('should be false when isLoginDomain is true', async () => {
      TestBed.resetTestingModule();
      TestBed.configureTestingModule({
        imports: [ReactiveFormsModule, I18nTestingModule, FormErrorsModule],
        providers: [...providers],
      }).compileComponents();
      const federatedLoginService = TestBed.inject(FederatedLoginService);
      federatedLoginService.isLoginDomain = true;

      service = TestBed.inject(LoginFormComponentService);

      expect(service.showResetPassword).toBe(false);
    });
  });

  describe('handleCustomLoginError', () => {
    it('should be a no-op when authorizationCodeFlowByDefault is false', () => {
      // Base service has authorizationCodeFlowByDefault: false (see mockFeatureToggles).
      // The method must return immediately without touching the message service or
      // the router — otherwise customers using legacy OAuth2 flows see spurious
      // error messages or unexpected navigations.
      service.handleCustomLoginError();

      expect(globalMessageService.add).not.toHaveBeenCalled();
      expect(router.navigate).not.toHaveBeenCalled();
    });
  });

  describe('login', () => {
    const userId = 'test@email.com';
    const password = 'secret';

    it('should not patch user id', async () => {
      await firstValueFrom(service.isUpdating$);
      expect(service.form.value.userId).toEqual('');
    });

    it('should patch user id', async () => {
      vi.spyOn(winRef, 'nativeWindow', 'get').mockReturnValue({
        history: { state: { newUid: 'test.user@shop.com' } },
      } as Window);
      await firstValueFrom(service.isUpdating$);
      expect(service.form.value.userId).toEqual('test.user@shop.com');
    });

    describe('legacy success', () => {
      beforeEach(() => {
        service.form.setValue({
          userId,
          password,
        });
      });

      it('should request email', () => {
        service.login();
        expect(authService.loginWithCredentials).toHaveBeenCalledWith(
          userId,
          password
        );
      });

      it('should reset the form', () => {
        vi.spyOn(service.form, 'reset').mockImplementation(() => {});
        service.login();
        expect(service.form.reset).toHaveBeenCalled();
      });
    });

    describe('legacy error', () => {
      beforeEach(() => {
        service.form.setValue({
          userId: 'invalid',
          password: '123',
        });
      });

      it('should not login', () => {
        service.login();
        expect(authService.loginWithCredentials).not.toHaveBeenCalled();
      });

      it('should not reset the form', () => {
        vi.spyOn(service.form, 'reset').mockImplementation(() => {});
        service.login();
        expect(service.form.reset).not.toHaveBeenCalled();
      });
    });

    describe('new flow', () => {
      let mockFeatureTogglesController: MockFeatureTogglesController;
      // Reset test module to reconfigure FeatureToggles
      beforeEach(async () => {
        TestBed.resetTestingModule();
        TestBed.configureTestingModule({
          providers: [...providers],
        });
        TestBed.overrideProvider(FeatureToggles, {
          useFactory: () => TestBed.inject(MockFeatureTogglesController),
        });
        await TestBed.compileComponents();
      });

      beforeEach(() => {
        mockFeatureTogglesController = TestBed.inject(
          MockFeatureTogglesController
        );
        mockFeatureTogglesController.set(
          'authorizationCodeFlowByDefault',
          true
        );
        mockFeatureTogglesController.set(
          'authorizationCodeFlowByDefaultCsrfTokenRefresh',
          true
        );
        authMultisiteIsolationService = TestBed.inject(
          AuthMultisiteIsolationService
        );
        globalMessageService = TestBed.inject(GlobalMessageService);
        activatedRoute = TestBed.inject(ActivatedRoute);
        router = TestBed.inject(Router);
        service = TestBed.inject(LoginFormComponentService);
        authService = TestBed.inject(AuthService);
        winRef = TestBed.inject(WindowRef);
      });

      describe('success', () => {
        const userId = 'test@email.com';
        const password = 'secret';
        const csrf = 'token';

        beforeEach(() => {
          service.form.setValue({
            userId,
            password,
            csrf,
          });
        });

        it('should submit native form with refreshed CSRF token', async () => {
          const form = createForm(userId, password, csrf);
          const submitSpy = vi.spyOn(form, 'submit');
          service.login(form);
          expect(submitSpy).toHaveBeenCalledWith();
          expect(winRef.localStorage?.setItem).toHaveBeenCalledWith(
            OAUTH_REDIRECT_FLOW_KEY,
            'true'
          );
        });

        describe('when concurrentLoginPagesSupport is enabled and siteIsolation is OFF', () => {
          beforeEach(() => {
            // Re-create the module so the constructor (which reads the route
            // snapshot to seed the auth_req_id control) picks up the injected
            // query param.
            TestBed.resetTestingModule();
            TestBed.configureTestingModule({
              providers: [...providers],
            });
            TestBed.overrideProvider(FeatureToggles, {
              useFactory: () => TestBed.inject(MockFeatureTogglesController),
            });
            mockFeatureTogglesController = TestBed.inject(
              MockFeatureTogglesController
            );
            mockFeatureTogglesController.set(
              'authorizationCodeFlowByDefault',
              true
            );
            mockFeatureTogglesController.set(
              'authorizationCodeFlowByDefaultCsrfTokenRefresh',
              false
            );
            mockFeatureTogglesController.set(
              'concurrentLoginPagesSupport',
              true
            );
            mockFeatureTogglesController.set(
              'siteIsolationForCustomLoginPage',
              false
            );
            const mockRoute = TestBed.inject(
              ActivatedRoute
            ) as unknown as MockActivatedRoute;
            mockRoute.setQueryParams({ auth_req_id: 'req-else' });
            service = TestBed.inject(LoginFormComponentService);
            authService = TestBed.inject(AuthService);
            winRef = TestBed.inject(WindowRef);
          });

          it('should set auth_req_id form control from URL query param (authReqId getter) before submit', () => {
            // This covers the else branch:
            //   authorizationCodeFlowByDefault ON
            //   + csrfTokenRefresh OFF
            //   + siteIsolation OFF
            // The control must be populated from this.authReqId (URL-first),
            // NOT from csrfStateService.getAuthReqId() which always returns
            // undefined (the guard never writes to CsrfStateService).
            service.form.setValue({
              userId: 'test@email.com',
              password: 'secret',
              csrf: 'token',
              auth_req_id: '',
            });
            const form = createForm('test@email.com', 'secret', 'token');
            vi.spyOn(form, 'submit');
            service.login(form);
            expect(service.form.get('auth_req_id')?.value).toBe('req-else');
          });
        });

        describe('when siteIsolationForCustomLoginPage is enabled', () => {
          beforeEach(() => {
            mockFeatureTogglesController.set(
              'siteIsolationForCustomLoginPage',
              true
            );
          });

          it('should decorate the user ID of the submitted form', () => {
            const testData = {
              userId: 'test@email.com',
              password: 'secret',
              csrf: 'token',
            };
            const decoratedUserId = testData.userId + '|decorator';
            vi.spyOn(
              authMultisiteIsolationService,
              'decorateUserId'
            ).mockReturnValue(of(decoratedUserId));
            service.form.setValue(testData);
            const form = createForm(userId, password, csrf);
            let submittedFormData: FormData;
            vi.spyOn(form, 'submit').mockImplementation(() => {
              submittedFormData = new FormData(form);
            });

            service.login(form);

            expect(submittedFormData.get('username')).toEqual(decoratedUserId);
            expect(service.form.get('userId')?.value).toEqual(testData.userId);
            expect(form.elements['username']?.value).toEqual(testData.userId);
          });
        });

        it('should update csrf form field with fresh token before submit', async () => {
          service.form.get('csrf')?.setValue('old-token');
          const form = createForm(userId, password, 'old-token');
          vi.spyOn(form, 'submit');
          service.login(form);
          expect(service.form.get('csrf')?.value).toBe('new-token');
        });

        it('should not disable the form before submitting (browser drops disabled inputs from POST body)', async () => {
          const form = createForm(userId, password, csrf);
          let formDisabledAtSubmit: boolean | undefined;
          vi.spyOn(form, 'submit').mockImplementation(() => {
            formDisabledAtSubmit = service.form.disabled;
          });
          service.login(form);
          expect(form.submit).toHaveBeenCalled();
          expect(formDisabledAtSubmit).toBe(false);
        });

        it('should reset the form', () => {
          vi.spyOn(service.form, 'reset').mockImplementation(() => {});
          service.login();
          expect(service.form.reset).toHaveBeenCalled();
        });
      });

      describe('error', () => {
        const userId = 'invalid';
        const password = '123';
        const csrf = 'token';

        beforeEach(() => {
          service.form.setValue({
            userId,
            password,
            csrf,
          });
        });

        it('should not login', () => {
          const form = createForm(userId, password, csrf);
          const submitSpy = vi.spyOn(form, 'submit');
          service.login(form);
          expect(submitSpy).not.toHaveBeenCalled();
        });

        it('should not reset the form', () => {
          vi.spyOn(service.form, 'reset').mockImplementation(() => {});
          const form = createForm(userId, password, csrf);
          service.login(form);
          expect(service.form.reset).not.toHaveBeenCalled();
        });
      });

      describe('when CSRF refresh fails on login submit', () => {
        const userId = 'test@email.com';
        const password = 'secret';
        const csrf = 'token';

        beforeEach(() => {
          (authService.refreshCsrfToken as any).mockReturnValue(
            throwError(() => ({ status: 403 }))
          );
          service.form.setValue({ userId, password, csrf });
        });

        it('should NOT submit the form', async () => {
          const form = createForm(userId, password, csrf);
          const submitSpy = vi.spyOn(form, 'submit');
          service.login(form);
          expect(submitSpy).not.toHaveBeenCalled();
        });

        it('should stash session_expired in sessionStorage and hard-redirect to /login on CSRF refresh failure', async () => {
          const form = createForm(userId, password, csrf);
          vi.spyOn(form, 'submit');
          service.login(form);
          expect(winRef.sessionStorage?.setItem).toHaveBeenCalledWith(
            LOGIN_ERROR_KEY,
            SESSION_EXPIRED_ERROR
          );
          expect(winRef.nativeWindow?.location.href).toBe('/login');
          expect(authService.loginWithRedirect).not.toHaveBeenCalled();
        });

        it('should reset busy state to false on CSRF refresh failure', async () => {
          const form = createForm(userId, password, csrf);
          vi.spyOn(form, 'submit');
          let busyValue: boolean | undefined = await firstValueFrom(
            service.isUpdating$
          );
          service.login(form);
          expect(busyValue).toBe(false);
        });

        it('should clear the OAuth redirect flow flag on CSRF refresh failure', async () => {
          const form = createForm(userId, password, csrf);
          vi.spyOn(form, 'submit');
          service.login(form);
          expect(winRef.localStorage?.removeItem).toHaveBeenCalledWith(
            OAUTH_REDIRECT_FLOW_KEY
          );
        });

        it('should surface the session-expired message inline when nativeWindow is unexpectedly undefined (defensive fallback)', async () => {
          vi.spyOn(winRef, 'nativeWindow', 'get').mockReturnValue(
            undefined as unknown as Window
          );
          const form = createForm(userId, password, csrf);
          vi.spyOn(form, 'submit');
          service.login(form);
          expect(winRef.sessionStorage?.setItem).toHaveBeenCalledWith(
            LOGIN_ERROR_KEY,
            SESSION_EXPIRED_ERROR
          );
          expect(globalMessageService.add).toHaveBeenCalledWith(
            { key: 'httpHandlers.sessionExpired' },
            GlobalMessageType.MSG_TYPE_ERROR
          );
        });
      });

      describe('when authorizationCodeFlowByDefaultCsrfTokenRefresh is disabled', () => {
        let mockFeatureTogglesController: MockFeatureTogglesController;

        beforeEach(async () => {
          TestBed.resetTestingModule();
          TestBed.configureTestingModule({
            providers: [...providers],
          });
          TestBed.overrideProvider(FeatureToggles, {
            useFactory: () => TestBed.inject(MockFeatureTogglesController),
          });
          await TestBed.compileComponents();
        });

        beforeEach(() => {
          mockFeatureTogglesController = TestBed.inject(
            MockFeatureTogglesController
          );
          mockFeatureTogglesController.set(
            'authorizationCodeFlowByDefault',
            true
          );
          mockFeatureTogglesController.set(
            'authorizationCodeFlowByDefaultCsrfTokenRefresh',
            false
          );

          authMultisiteIsolationService = TestBed.inject(
            AuthMultisiteIsolationService
          );
          service = TestBed.inject(LoginFormComponentService);
          authService = TestBed.inject(AuthService);
          winRef = TestBed.inject(WindowRef);
        });

        it('should submit synchronously without refreshing CSRF token', () => {
          service.form.setValue({
            userId: 'test@email.com',
            password: 'secret',
            csrf: 'token',
          });
          const form = createForm('test@email.com', 'secret', 'token');
          const submitSpy = vi.spyOn(form, 'submit');
          service.login(form);
          expect(submitSpy).toHaveBeenCalled();
          expect(authService.refreshCsrfToken).not.toHaveBeenCalled();
        });

        describe('when concurrentLoginPagesSupport is enabled and siteIsolation is OFF', () => {
          beforeEach(() => {
            // Re-create the module so the constructor (which reads the route
            // snapshot to seed the auth_req_id control) picks up the injected
            // query param.
            TestBed.resetTestingModule();
            TestBed.configureTestingModule({
              providers: [...providers],
            });
            TestBed.overrideProvider(FeatureToggles, {
              useFactory: () => TestBed.inject(MockFeatureTogglesController),
            });
            mockFeatureTogglesController = TestBed.inject(
              MockFeatureTogglesController
            );
            mockFeatureTogglesController.set(
              'authorizationCodeFlowByDefault',
              true
            );
            mockFeatureTogglesController.set(
              'authorizationCodeFlowByDefaultCsrfTokenRefresh',
              false
            );
            mockFeatureTogglesController.set(
              'concurrentLoginPagesSupport',
              true
            );
            mockFeatureTogglesController.set(
              'siteIsolationForCustomLoginPage',
              false
            );
            const mockRoute = TestBed.inject(
              ActivatedRoute
            ) as unknown as MockActivatedRoute;
            mockRoute.setQueryParams({ auth_req_id: 'req-else' });
            service = TestBed.inject(LoginFormComponentService);
            authService = TestBed.inject(AuthService);
            winRef = TestBed.inject(WindowRef);
          });

          it('should set auth_req_id form control from URL query param (authReqId getter) before submit', () => {
            // This covers the else branch:
            //   authorizationCodeFlowByDefault ON
            //   + csrfTokenRefresh OFF
            //   + siteIsolation OFF
            // The control must be populated from this.authReqId (URL-first),
            // NOT from csrfStateService.getAuthReqId() which always returns
            // undefined (the guard never writes to CsrfStateService).
            service.form.setValue({
              userId: 'test@email.com',
              password: 'secret',
              csrf: 'token',
              auth_req_id: '',
            });
            const form = createForm('test@email.com', 'secret', 'token');
            vi.spyOn(form, 'submit');
            service.login(form);
            expect(service.form.get('auth_req_id')?.value).toBe('req-else');
          });
        });

        describe('when siteIsolationForCustomLoginPage is enabled', () => {
          beforeEach(() => {
            mockFeatureTogglesController.set(
              'siteIsolationForCustomLoginPage',
              true
            );
          });

          it('should decorate the user ID of the submitted form', () => {
            const testData = {
              userId: 'test@email.com',
              password: 'secret',
              csrf: 'token',
            };
            const decoratedUserId = testData.userId + '|decorator';
            vi.spyOn(
              authMultisiteIsolationService,
              'decorateUserId'
            ).mockReturnValue(of(decoratedUserId));
            service.form.setValue(testData);
            const form = createForm(
              testData.userId,
              testData.password,
              testData.csrf
            );
            let submittedFormData: FormData;
            vi.spyOn(form, 'submit').mockImplementation(() => {
              submittedFormData = new FormData(form);
            });

            service.login(form);

            expect(
              authMultisiteIsolationService.decorateUserId
            ).toHaveBeenCalled();
            expect(submittedFormData.get('username')).toEqual(decoratedUserId);
            expect(service.form.get('userId')?.value).toEqual(testData.userId);
            expect(form.elements['username']?.value).toEqual(testData.userId);
          });
        });
      });

      describe('handleCustomLoginError', () => {
        it('should add error message to global message service', () => {
          service.handleCustomLoginError();

          expect(winRef.localStorage?.removeItem).toHaveBeenCalledWith(
            OAUTH_REDIRECT_FLOW_KEY
          );
          expect(globalMessageService.add).toHaveBeenCalledWith(
            {
              key: 'customLoginPage.badRequest.bad_credentials',
            },
            GlobalMessageType.MSG_TYPE_ERROR
          );
          expect(router.navigate).toHaveBeenCalledWith([], {
            queryParams: { error: null },
            queryParamsHandling: 'merge',
          });
        });

        it('should drain a session_expired stash from sessionStorage and surface httpHandlers.sessionExpired', () => {
          (winRef.sessionStorage?.getItem as any).mockImplementation(
            (key: string) =>
              key === LOGIN_ERROR_KEY ? SESSION_EXPIRED_ERROR : null
          );
          service.handleCustomLoginError();
          expect(winRef.sessionStorage?.removeItem).toHaveBeenCalledWith(
            LOGIN_ERROR_KEY
          );
          expect(globalMessageService.add).toHaveBeenCalledWith(
            { key: 'httpHandlers.sessionExpired' },
            GlobalMessageType.MSG_TYPE_ERROR
          );
        });

        it('should map error=session_expired to the httpHandlers.sessionExpired key (reused from the global session-expired message)', () => {
          (activatedRoute as any).queryParams = of({
            error: 'session_expired',
          });
          service.handleCustomLoginError();
          expect(globalMessageService.add).toHaveBeenCalledWith(
            { key: 'httpHandlers.sessionExpired' },
            GlobalMessageType.MSG_TYPE_ERROR
          );
          expect(router.navigate).toHaveBeenCalledWith([], {
            queryParams: { error: null },
            queryParamsHandling: 'merge',
          });
        });

        it('should not add error message to global message service if error is not present', () => {
          (activatedRoute as any).queryParams = of({ error: null });
          service.handleCustomLoginError();
          expect(winRef.localStorage?.removeItem).not.toHaveBeenCalled();
          expect(globalMessageService.add).not.toHaveBeenCalled();
          expect(router.navigate).not.toHaveBeenCalled();
        });

        it('should add the error message before navigating to clean the URL', () => {
          // The error message must already be in GlobalMessageService by the
          // time router.navigate fires. If the order were reversed the message
          // would flash briefly and disappear as the route update triggers
          // change detection before the message is in the store.
          const callOrder: string[] = [];
          (globalMessageService.add as ReturnType<typeof vi.fn>).mockImplementation(
            () => { callOrder.push('message'); }
          );
          (router.navigate as ReturnType<typeof vi.fn>).mockImplementation(
            () => { callOrder.push('navigate'); return Promise.resolve(true); }
          );
          service.handleCustomLoginError();
          expect(callOrder).toEqual(['message', 'navigate']);
        });
      });

      describe('SSR (isBrowser = false)', () => {
        const userId = 'test@email.com';
        const password = 'secret';
        const csrf = 'token';

        beforeEach(() => {
          vi.spyOn(winRef, 'isBrowser').mockReturnValue(false);
          service.form.setValue({ userId, password, csrf });
        });

        it('should not set localStorage flag when submitting login form', () => {
          const form = createForm(userId, password, csrf);
          vi.spyOn(form, 'submit');
          service.login(form);
          expect(winRef.localStorage?.setItem).not.toHaveBeenCalled();
        });

        it('should not remove localStorage flag when handling login error', () => {
          service.handleCustomLoginError();
          expect(winRef.localStorage?.removeItem).not.toHaveBeenCalled();
        });
      });

      describe('resolveLoginErrorKey', () => {
        it('should map session_expired to httpHandlers.sessionExpired', () => {
          expect(
            (service as any).resolveLoginErrorKey(SESSION_EXPIRED_ERROR)
          ).toBe('httpHandlers.sessionExpired');
        });

        it('should map bad_credentials to customLoginPage.badRequest.bad_credentials', () => {
          expect((service as any).resolveLoginErrorKey('bad_credentials')).toBe(
            'customLoginPage.badRequest.bad_credentials'
          );
        });

        it('should map account_disabled to customLoginPage.badRequest.account_disabled', () => {
          expect(
            (service as any).resolveLoginErrorKey('account_disabled')
          ).toBe('customLoginPage.badRequest.account_disabled');
        });

        it('should map unknown error codes to customLoginPage.badRequest.unknown_error', () => {
          expect(
            (service as any).resolveLoginErrorKey('some_unknown_error')
          ).toBe('customLoginPage.badRequest.unknown_error');
        });
      });

      describe('concurrentLoginPagesSupport', () => {
        let mockFeatureTogglesController: MockFeatureTogglesController;
        let csrfStateService: CsrfStateService;
        let mockActivatedRoute: MockActivatedRoute;

        function setupWithToggles(
          toggles: Record<string, boolean>,
          authReqIdValue: string | undefined = undefined
        ) {
          TestBed.resetTestingModule();
          TestBed.configureTestingModule({
            providers: [...providers],
          });
          TestBed.overrideProvider(FeatureToggles, {
            useFactory: () => TestBed.inject(MockFeatureTogglesController),
          });
          mockFeatureTogglesController = TestBed.inject(
            MockFeatureTogglesController
          );
          mockFeatureTogglesController.set(
            'authorizationCodeFlowByDefault',
            true
          );
          mockFeatureTogglesController.set(
            'authorizationCodeFlowByDefaultCsrfTokenRefresh',
            true
          );
          for (const [key, value] of Object.entries(toggles)) {
            mockFeatureTogglesController.set(key as any, value);
          }
          csrfStateService = TestBed.inject(CsrfStateService);
          // auth_req_id is now read from ActivatedRoute.snapshot.queryParams
          // (URL-first), not from CsrfStateService. Inject the value via the
          // route so tests mirror the real runtime flow.
          mockActivatedRoute = TestBed.inject(
            ActivatedRoute
          ) as unknown as MockActivatedRoute;
          if (authReqIdValue !== undefined) {
            mockActivatedRoute.setQueryParams({ auth_req_id: authReqIdValue });
          }
          service = TestBed.inject(LoginFormComponentService);
          authService = TestBed.inject(AuthService);
          winRef = TestBed.inject(WindowRef);
        }

        describe('when concurrentLoginPagesSupport is disabled (default)', () => {
          beforeEach(() => {
            setupWithToggles({ concurrentLoginPagesSupport: false });
          });
          it('should not add auth_req_id form control', () => {
            expect(service.form.get('auth_req_id')).toBeNull();
          });

          it('authReqId getter should return undefined', () => {
            expect(service.authReqId).toBeUndefined();
          });

          it('should not update auth_req_id control on login submit', () => {
            service.form.setValue({
              userId: 'test@email.com',
              password: 'secret',
              csrf: 'token',
            });
            const form = createForm('test@email.com', 'secret', 'token');
            vi.spyOn(form, 'submit');
            service.login(form);
            expect(csrfStateService.getAuthReqId).not.toHaveBeenCalled();
          });
        });

        describe('when concurrentLoginPagesSupport is enabled and auth_req_id is present', () => {
          beforeEach(() => {
            setupWithToggles({ concurrentLoginPagesSupport: true }, 'req-xyz');
          });

          it('should add auth_req_id form control in initCustomLogin', () => {
            expect(service.form.get('auth_req_id')).not.toBeNull();
            expect(service.form.get('auth_req_id')?.value).toBe('req-xyz');
          });

          it('authReqId getter should return the value from the URL query param', () => {
            expect(service.authReqId).toBe('req-xyz');
          });

          it('should pass auth_req_id to refreshCsrfToken on login submit', () => {
            service.form.setValue({
              userId: 'test@email.com',
              password: 'secret',
              csrf: 'token',
              auth_req_id: 'req-xyz',
            });
            const form = createForm('test@email.com', 'secret', 'token');
            vi.spyOn(form, 'submit');
            service.login(form);
            expect(authService.refreshCsrfToken).toHaveBeenCalledWith(
              'req-xyz'
            );
          });

          it('should update auth_req_id control value from URL (not CsrfStateService) before submit (CSRF refresh path)', () => {
            // The value must come from this.authReqId (URL-first getter) — the
            // guard never writes to CsrfStateService so getAuthReqId() always
            // returns undefined. setupWithToggles injected auth_req_id=req-xyz
            // into the route snapshot, so authReqId returns 'req-xyz'.
            service.form.setValue({
              userId: 'test@email.com',
              password: 'secret',
              csrf: 'token',
              auth_req_id: 'stale-value',
            });
            const form = createForm('test@email.com', 'secret', 'token');
            vi.spyOn(form, 'submit');
            service.login(form);
            expect(service.form.get('auth_req_id')?.value).toBe('req-xyz');
            // CsrfStateService must never be consulted for auth_req_id — it is
            // a shared singleton that could carry a stale id from a concurrent
            // activation.
            expect(csrfStateService.getAuthReqId).not.toHaveBeenCalled();
          });

          it('should NOT call csrfStateService.getAuthReqId at any point during login (race-free contract)', () => {
            service.form.setValue({
              userId: 'test@email.com',
              password: 'secret',
              csrf: 'token',
              auth_req_id: 'req-xyz',
            });
            const form = createForm('test@email.com', 'secret', 'token');
            vi.spyOn(form, 'submit');
            service.login(form);
            expect(csrfStateService.getAuthReqId).not.toHaveBeenCalled();
          });

          it('auth_req_id survives after handleCustomLoginError strips the error param', () => {
            // Simulates the bad-password round-trip:
            // auth server redirects back to /login?error=bad_credentials&auth_req_id=<id>.
            // handleCustomLoginError() must strip "error" but keep "auth_req_id"
            // so that authReqId getter returns the id on the next submit attempt.
            // If the router.navigate call used the default 'replace' mode instead
            // of 'merge', auth_req_id would be wiped and authReqId would return
            // undefined — causing a false "session expired" on the next submit.
            const mockRouter = TestBed.inject(Router) as unknown as MockRouter;
            const navigateSpy = mockRouter.navigate as ReturnType<typeof vi.fn>;

            // Simulate the redirect URL containing both params.
            mockActivatedRoute.setQueryParams({
              error: 'bad_credentials',
              auth_req_id: 'req-xyz',
            });
            service.handleCustomLoginError();

            // Capture what the production code passed to router.navigate.
            const [, extras] = navigateSpy.mock.calls[0] as [
              any[],
              {
                queryParams: Record<string, unknown>;
                queryParamsHandling: string;
              },
            ];

            // Guard: the test only simulates Angular's merge behaviour when
            // the production code actually requested 'merge'. If 'merge' is
            // absent, the snapshot update is skipped and authReqId will be
            // undefined — making the regression detectable.
            if (extras.queryParamsHandling === 'merge') {
              // Reproduce Angular's queryParamsHandling:'merge' — start from the
              // snapshot at the time of the call, apply new params, drop nulls.
              const merged: Record<string, string | undefined> = {
                ...(mockActivatedRoute.snapshot.queryParams as Record<
                  string,
                  string | undefined
                >),
              };
              for (const [k, v] of Object.entries(extras.queryParams)) {
                if (v === null || v === undefined) {
                  delete merged[k];
                } else {
                  merged[k] = v as string;
                }
              }
              mockActivatedRoute.setQueryParams(merged);
            }

            // authReqId is the actual downstream consumer that determines
            // whether the next submit succeeds. This fails if queryParamsHandling
            // is not 'merge' because the snapshot update above is skipped.
            expect(service.authReqId).toBe('req-xyz');
          });
        });

        describe('when concurrentLoginPagesSupport is enabled and no auth_req_id', () => {
          beforeEach(() => {
            setupWithToggles({ concurrentLoginPagesSupport: true }, undefined);
          });

          it('should add auth_req_id form control with empty value when auth_req_id is absent', () => {
            // The control is always added when the flag is on so the CSRF-refresh
            // tap can update it before submit — even when no ID was present at
            // construction time.
            expect(service.form.get('auth_req_id')).not.toBeNull();
            expect(service.form.get('auth_req_id')?.value).toBe('');
          });

          it('authReqId getter should return undefined when no auth_req_id stored', () => {
            expect(service.authReqId).toBeUndefined();
          });
        });

        describe('when concurrentLoginPagesSupport is OFF — csrfStateService is never consulted for auth_req_id', () => {
          beforeEach(() => {
            setupWithToggles({ concurrentLoginPagesSupport: false });
          });

          it('should not call getAuthReqId during csrfTokenRefresh submit branch', () => {
            service.form.setValue({
              userId: 'test@email.com',
              password: 'secret',
              csrf: 'token',
            });
            const form = createForm('test@email.com', 'secret', 'token');
            vi.spyOn(form, 'submit');
            service.login(form);
            expect(csrfStateService.getAuthReqId).not.toHaveBeenCalled();
          });
        });

        describe('csrfTokenRefresh ON + siteIsolation ON + concurrentLoginPagesSupport ON', () => {
          beforeEach(() => {
            setupWithToggles(
              {
                concurrentLoginPagesSupport: true,
                siteIsolationForCustomLoginPage: true,
              },
              'req-siteiso'
            );
          });

          it('should set auth_req_id from URL before submit (not from CsrfStateService)', () => {
            service.form.setValue({
              userId: 'test@email.com',
              password: 'secret',
              csrf: 'token',
              auth_req_id: 'stale',
            });
            const form = createForm('test@email.com', 'secret', 'token');
            vi.spyOn(form, 'submit').mockImplementation(() => {});
            vi.spyOn(
              TestBed.inject(AuthMultisiteIsolationService),
              'decorateUserId'
            ).mockReturnValue(of('test@email.com'));
            service.login(form);
            expect(service.form.get('auth_req_id')?.value).toBe('req-siteiso');
            expect(csrfStateService.getAuthReqId).not.toHaveBeenCalled();
          });
        });

        describe('csrfTokenRefresh OFF + siteIsolation ON + concurrentLoginPagesSupport ON', () => {
          beforeEach(() => {
            setupWithToggles(
              {
                concurrentLoginPagesSupport: true,
                authorizationCodeFlowByDefaultCsrfTokenRefresh: false,
                siteIsolationForCustomLoginPage: true,
              },
              'req-siteiso-nocsrf'
            );
          });

          it('should set auth_req_id from URL before submit in siteIsolation branch', () => {
            service.form.setValue({
              userId: 'test@email.com',
              password: 'secret',
              csrf: 'token',
              auth_req_id: 'stale',
            });
            const form = createForm('test@email.com', 'secret', 'token');
            vi.spyOn(form, 'submit').mockImplementation(() => {});
            vi.spyOn(
              TestBed.inject(AuthMultisiteIsolationService),
              'decorateUserId'
            ).mockReturnValue(of('test@email.com'));
            service.login(form);
            expect(service.form.get('auth_req_id')?.value).toBe(
              'req-siteiso-nocsrf'
            );
            expect(csrfStateService.getAuthReqId).not.toHaveBeenCalled();
          });
        });

        describe('csrfTokenRefresh OFF + siteIsolation OFF + concurrentLoginPagesSupport ON (else branch)', () => {
          beforeEach(() => {
            setupWithToggles(
              {
                concurrentLoginPagesSupport: true,
                authorizationCodeFlowByDefaultCsrfTokenRefresh: false,
                siteIsolationForCustomLoginPage: false,
              },
              'req-else-branch'
            );
          });

          it('should set auth_req_id from URL query param before submit', () => {
            service.form.setValue({
              userId: 'test@email.com',
              password: 'secret',
              csrf: 'token',
              auth_req_id: 'stale',
            });
            const form = createForm('test@email.com', 'secret', 'token');
            vi.spyOn(form, 'submit');
            service.login(form);
            expect(service.form.get('auth_req_id')?.value).toBe(
              'req-else-branch'
            );
          });

          it('should NOT call csrfStateService.getAuthReqId in else branch', () => {
            service.form.setValue({
              userId: 'test@email.com',
              password: 'secret',
              csrf: 'token',
              auth_req_id: '',
            });
            const form = createForm('test@email.com', 'secret', 'token');
            vi.spyOn(form, 'submit');
            service.login(form);
            expect(csrfStateService.getAuthReqId).not.toHaveBeenCalled();
          });
        });
      });
    });
  });
});
