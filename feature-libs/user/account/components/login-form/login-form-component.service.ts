/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { inject, Injectable } from '@angular/core';
import {
  FormControl,
  UntypedFormControl,
  UntypedFormGroup,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import {
  AuthConfigService,
  AuthMultisiteIsolationService,
  AuthService,
  CsrfStateService,
  FeatureToggles,
  FederatedLoginService,
  GlobalMessageService,
  GlobalMessageType,
  OAUTH_REDIRECT_FLOW_KEY,
  WindowRef,
} from '@spartacus/core';
import { CustomFormValidators } from '@spartacus/storefront';
import {
  BehaviorSubject,
  combineLatest,
  EMPTY,
  from,
  Observable,
  of,
} from 'rxjs';
import { catchError, take, tap, withLatestFrom } from 'rxjs/operators';
import {
  LOGIN_ERROR_KEY,
  SESSION_EXPIRED_ERROR,
} from '../user-account-constants';

@Injectable()
export class LoginFormComponentService {
  protected authConfigService = inject(AuthConfigService);
  private featureToggles = inject(FeatureToggles);
  protected csrfStateService = inject(CsrfStateService);
  protected router = inject(Router);
  protected activatedRoute = inject(ActivatedRoute);
  protected federatedLoginService = inject(FederatedLoginService);
  protected authMultisiteIsolationService = inject(
    AuthMultisiteIsolationService
  );
  protected readonly customFormValidErrors = [
    'bad_credentials',
    'account_disabled',
  ];

  action?: string;
  method?: string;
  protected busy$ = new BehaviorSubject(false);
  get csrf() {
    return this.csrfStateService.get();
  }

  isUpdating$ = this.busy$.pipe(
    tap((state) => {
      const userId = this.winRef.nativeWindow?.history?.state?.['newUid'];
      if (userId) {
        this.form.patchValue({ userId });
      }
      state === true ? this.form.disable() : this.form.enable();
    })
  );

  showResetPassword = !this.federatedLoginService.isLoginDomain;

  form: UntypedFormGroup = new UntypedFormGroup({
    userId: new UntypedFormControl('', [
      Validators.required,
      CustomFormValidators.emailValidator,
    ]),
    password: new UntypedFormControl('', Validators.required),
  });

  constructor(
    protected auth: AuthService,
    protected globalMessage: GlobalMessageService,
    protected winRef: WindowRef
  ) {
    if (this.featureToggles.authorizationCodeFlowByDefault) {
      this.initCustomLogin();
    }
  }

  login(nativeForm?: HTMLFormElement) {
    if (!this.form.valid) {
      this.form.markAllAsTouched();
      return;
    }
    if (this.featureToggles.authorizationCodeFlowByDefault && nativeForm) {
      if (this.featureToggles.authorizationCodeFlowByDefaultCsrfTokenRefresh) {
        // CXSPA-13213: refresh the CSRF token immediately before the
        // native form submit. The auth server rotates per-request, so a
        // stale page-load token would 403. A 403 on this GET also
        // signals that the auth-server session no longer holds a
        // pending PKCE authorization request — handled in catchError
        // below by redirecting to /login?error=session_expired so the
        // existing handleCustomLoginError() pipeline shows the friendly
        // message.
        combineLatest([
          this.auth.refreshCsrfToken(this.authReqId),
          this.featureToggles.siteIsolationForCustomLoginPage
            ? this.getUserId()
            : of(undefined),
        ])
          .pipe(
            take(1),
            tap(([csrfToken, userId]) => {
              this.csrfStateService.set(csrfToken);
              this.form.get('csrf')?.setValue(csrfToken.token);
              if (this.featureToggles.concurrentLoginPagesSupport) {
                // Refresh the auth_req_id control immediately before submit.
                // The guard may have run a retry cycle and called setAuthReqId()
                // with a new ID after this component was constructed, so the
                // value in the form control may be stale. authReqId resolves
                // URL-first (ActivatedRoute.snapshot) then falls back to the
                // service, so this always picks up the most authoritative value
                // available at submit time.
                this.form.get('auth_req_id')?.setValue(this.authReqId);
              }
              this.setOauthRedirectFlowFlag();
              // Submit BEFORE flipping busy$ to true. busy$=true triggers
              // form.disable(), which sets disabled=true on every bound input,
              // and the browser excludes disabled inputs from native form
              // submissions — resulting in an empty POST body and a 403.
              if (this.featureToggles.siteIsolationForCustomLoginPage) {
                this.submitWithUsernameOverride(nativeForm, userId);
              } else {
                nativeForm.submit();
              }
              this.busy$.next(true);
            }),
            catchError(() => {
              this.busy$.next(false);
              this.clearOauthRedirectFlowFlag();
              // Use a hard browser navigation (window.location.href) instead
              // of router.navigate(['/login'], { queryParams: ... }). The
              // router-based in-app navigation reuses the current
              // LoginFormComponent and — by Angular's default route-reuse
              // strategy — does NOT re-run CustomLoginGuard.canActivate(),
              // which is the only place that fetches a fresh CSRF token
              // (authService.getCsrfToken()) and binds it to a fresh
              // auth-server session. Without that re-run, the next Sign In
              // click reuses the dead JSESSIONID and 403s again.
              // A real page load (which is what the user would do manually
              // by refreshing) re-bootstraps Angular and re-runs the guard,
              // producing a healthy CSRF token + session. window.location.href
              // is the smallest change that replicates that behavior on the
              // recovery path.
              //
              // Why sessionStorage instead of `?error=session_expired` on
              // the URL: CustomLoginGuard re-runs on the hard redirect and
              // can itself navigate (e.g. its own catchError calls
              // createRoute('login'), which strips query params via UrlTree).
              // A query param is therefore not guaranteed to survive the
              // re-bootstrap. sessionStorage survives any number of
              // intermediate redirects within the same browsing context
              // and is read once + cleared by handleCustomLoginError().
              if (this.winRef.isBrowser()) {
                this.winRef.sessionStorage?.setItem(
                  LOGIN_ERROR_KEY,
                  SESSION_EXPIRED_ERROR
                );
                const nativeWindow = this.winRef.nativeWindow;
                if (nativeWindow) {
                  nativeWindow.location.href = '/login';
                } else {
                  // Defensive fallback: WindowRef.isBrowser() returned true
                  // but nativeWindow is undefined. This shouldn't happen at
                  // runtime (the two are gated by the same check inside
                  // WindowRef), but the type allows it. Without a redirect,
                  // sessionStorage drain on the next page-load won't fire
                  // (no page load happens), so surface the message inline
                  // so the user is not silently stuck on a dead form.
                  this.globalMessage.add(
                    { key: this.resolveLoginErrorKey(SESSION_EXPIRED_ERROR) },
                    GlobalMessageType.MSG_TYPE_ERROR
                  );
                }
              }
              return EMPTY;
            })
          )
          .subscribe();
      } else if (this.featureToggles.siteIsolationForCustomLoginPage) {
        this.getUserId()
          .pipe(take(1))
          .subscribe((userId) => {
            if (this.featureToggles.concurrentLoginPagesSupport) {
              // authorizationCodeFlowByDefaultCsrfTokenRefresh is OFF in this
              // branch, so the CSRF-refresh tap above did not run. Refresh the
              // control using the URL-first authReqId getter so that the most
              // authoritative value (URL param > service fallback) is POSTed.
              this.form.get('auth_req_id')?.setValue(this.authReqId);
            }
            this.setOauthRedirectFlowFlag();
            this.submitWithUsernameOverride(nativeForm, userId);
            this.busy$.next(true);
          });
      } else {
        this.setOauthRedirectFlowFlag();
        if (this.featureToggles.concurrentLoginPagesSupport) {
          // authorizationCodeFlowByDefaultCsrfTokenRefresh is OFF and
          // siteIsolation is OFF in this branch. Use the URL-first authReqId
          // getter — the guard never writes auth_req_id to CsrfStateService
          // (that was the race-condition fix), so getAuthReqId() always
          // returns undefined. authReqId resolves from
          // ActivatedRoute.snapshot.queryParams and is immune to concurrent
          // activation writes.
          this.form.get('auth_req_id')?.setValue(this.authReqId);
        }
        nativeForm.submit();
        this.busy$.next(true);
      }
    } else {
      this.busy$.next(true);

      from(
        this.auth.loginWithCredentials(
          // TODO: consider dropping toLowerCase as this should not be part of the UI,
          // as it's too opinionated and doesn't work with other AUTH services
          this.form.value.userId.toLowerCase(),
          this.form.value.password
        )
      )
        .pipe(
          withLatestFrom(this.auth.isUserLoggedIn()),
          tap(([_, isLoggedIn]) => this.onSuccess(isLoggedIn))
        )
        .subscribe();
    }
  }

  handleCustomLoginError(): void {
    if (!this.featureToggles.authorizationCodeFlowByDefault) {
      return;
    }
    // First, drain any error stashed in sessionStorage by the catchError
    // hard-redirect path (see login()). sessionStorage survives the
    // re-bootstrap that the hard redirect causes, where a query param
    // would be lost to CustomLoginGuard's own internal redirects.
    if (this.winRef.isBrowser()) {
      const stashed = this.winRef.sessionStorage?.getItem(LOGIN_ERROR_KEY);
      if (stashed) {
        this.winRef.sessionStorage?.removeItem(LOGIN_ERROR_KEY);
        this.clearOauthRedirectFlowFlag();
        this.globalMessage.add(
          { key: this.resolveLoginErrorKey(stashed) },
          GlobalMessageType.MSG_TYPE_ERROR
        );
      }
    }
    // Then handle errors arriving via query param (e.g. bad_credentials
    // round-trip from the auth server). Subscribe to queryParams (not
    // snapshot) so this also fires on in-place navigations that don't
    // re-construct LoginFormComponent.
    this.activatedRoute.queryParams.subscribe((params) => {
      const error = params['error'];
      if (error) {
        this.clearOauthRedirectFlowFlag();
        this.globalMessage.add(
          { key: this.resolveLoginErrorKey(error) },
          GlobalMessageType.MSG_TYPE_ERROR
        );
        // 'merge' preserves all other query params (e.g. auth_req_id) while
        // removing only the error param. The default 'replace' mode would
        // wipe the entire query string, causing auth_req_id to be lost and
        // the next login attempt to fail with a false "session expired" error.
        // globalMessage.add() above fires synchronously before this navigation
        // completes, so the bad_credentials message is already in the store
        // and visible to the user by the time the URL changes.
        this.router.navigate([], {
          queryParams: { error: null },
          queryParamsHandling: 'merge',
        });
      }
    });
  }

  protected resolveLoginErrorKey(error: string): string {
    if (error === SESSION_EXPIRED_ERROR) {
      return 'httpHandlers.sessionExpired';
    }
    return this.customFormValidErrors.includes(error)
      ? `customLoginPage.badRequest.${error}`
      : 'customLoginPage.badRequest.unknown_error';
  }

  protected onSuccess(isLoggedIn: boolean): void {
    if (isLoggedIn) {
      // We want to remove error messages on successful login (primary the bad
      // username/password combination)
      this.globalMessage.remove(GlobalMessageType.MSG_TYPE_ERROR);
      this.form.reset();
    }

    this.busy$.next(false);
  }

  protected initCustomLogin() {
    this.method = 'POST';
    this.action = this.authConfigService?.getCustomLoginFormEndpoint();
    this.form.addControl('csrf', new FormControl('', Validators.required));
    this.form.get('csrf')?.setValue(this.csrf?.token);
    if (this.featureToggles.concurrentLoginPagesSupport) {
      // Always add the auth_req_id control when the flag is on, even when no
      // ID is present yet. The CSRF-refresh tap in login() updates the value
      // via form.get('auth_req_id')?.setValue(...) before the native form is
      // submitted. If the control does not exist at that point, the optional-
      // chain silently no-ops and the field is absent from the POST body —
      // causing the auth server to reject the request on a guard-retry cycle
      // where the ID was not available at component construction time.
      this.form.addControl(
        'auth_req_id',
        new FormControl(this.authReqId ?? '')
      );
    }
  }

  /**
   * Returns the `auth_req_id` for the current concurrent-login activation.
   *
   * The URL query param (`ActivatedRoute.snapshot.queryParams['auth_req_id']`)
   * is the sole authoritative source. It is set by `CustomLoginGuard` before
   * routing to `/login` and is per-activation — it cannot be clobbered by a
   * concurrent `canActivate()` call in another tab or a retry redirect.
   *
   * The guard deliberately does NOT write `auth_req_id` to `CsrfStateService`
   * because doing so would introduce a shared-mutable-state race between
   * concurrent activations (see `CsrfStateService` JSDoc). The retry redirect
   * path (`createRetryLoginRoute`) always appends `auth_req_id` back onto the
   * URL, so the param is present on every activation that needs it.
   *
   * Note: the current protocol assumes `auth_req_id` is immutable for the
   * duration of a single PKCE session. If the auth server ever rotates it
   * mid-flow, it should be read from the CSRF response body/headers here.
   */
  get authReqId(): string | undefined {
    if (!this.featureToggles.concurrentLoginPagesSupport) {
      return undefined;
    }
    return this.activatedRoute.snapshot.queryParams?.['auth_req_id'] as
      | string
      | undefined;
  }

  protected setOauthRedirectFlowFlag(): void {
    if (this.winRef.isBrowser()) {
      this.winRef.localStorage?.setItem(OAUTH_REDIRECT_FLOW_KEY, 'true');
    }
  }

  protected clearOauthRedirectFlowFlag(): void {
    if (this.winRef.isBrowser()) {
      this.winRef.localStorage?.removeItem(OAUTH_REDIRECT_FLOW_KEY);
    }
  }

  protected getUserId(): Observable<string> {
    return this.authMultisiteIsolationService.decorateUserId(
      this.form.get('userId')?.value
    );
  }

  /**
   * Submits the native form after overriding the value of username input
   * for the duration of the submit only. The DOM value is written, the
   * form is submitted (which snapshots form data synchronously), and the
   * original value is restored on the next microtask — before the browser
   * has a chance to paint. This is used to POST the decorated userId
   * without the decorated value becoming visible in the input.
   */
  protected submitWithUsernameOverride(
    nativeForm: HTMLFormElement,
    username: string | undefined
  ): void {
    const input = nativeForm.elements.namedItem('username');
    if (!(input instanceof HTMLInputElement) || !username) {
      nativeForm.submit();
      return;
    }
    const original = input.value;
    input.value = username;
    nativeForm.submit();
    // Restore synchronously — form.submit() snapshots the form data
    // before returning, so restoring immediately does not affect the POST
    // body but reverts the DOM before any repaint.
    input.value = original;
  }
}
