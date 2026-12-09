/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { isPlatformBrowser } from '@angular/common';
import { HttpErrorResponse, HttpRequest } from '@angular/common/http';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { Applicable, Priority } from '../../../util/applicable';
import { GlobalMessageService } from '../../facade/global-message.service';
@Injectable({
  providedIn: 'root',
})
export abstract class HttpErrorHandler implements Applicable {
  constructor(
    protected globalMessageService: GlobalMessageService,
    @Inject(PLATFORM_ID) protected platformId?: Object
  ) {}

  /**
   * The http response status number which is handled by this handler.
   * Implementations can set the response status number, i.e. 404, so that
   * the handler can be found by the error interceptor.
   */
  responseStatus?: number;

  /**
   * Handles the error response for the response status that is register for the handler
   * @param { HttpRequest<any> } request : http request
   * @param { HttpErrorResponse } errorResponse : Http error response
   */
  abstract handleError(
    request: HttpRequest<any>,
    errorResponse: HttpErrorResponse
  ): void;

  /**
   * Error handlers are matched by the error `responseStatus` (i.e. 404). On top of the matching status
   * a priority can be added to distinguish multiple handles for the same response status.
   */
  hasMatch(errorResponse: HttpErrorResponse): boolean {
    return errorResponse.status === this.responseStatus;
  }

  /**
   * Converts error description to translation key format.
   *
   * Example: 'User is disabled' will be transformed to 'user_is_disabled'.
   *
   * @important This approach of deriving translation keys by transforming free-text
   * `error_description` strings from the backend is fragile and hard to maintain:
   * any change in backend wording silently breaks the mapping, and new error strings
   * require corresponding translation keys to be added manually. The correct solution
   * is a contract-driven approach where the backend returns a stable, code-based error
   * identifier (e.g. `error_code: "user_disabled"`) that Spartacus maps directly to a
   * translation key — decoupling UI translations from backend message wording.
   * The SAP Commerce Cloud OCC OAuth endpoint should be updated to include such a
   * structured error code alongside the human-readable `error_description`.
   */
  getErrorTranslationKey(reason: string): string {
    const translationPrefix = `httpHandlers.badRequest`;

    if (!reason) {
      return `${translationPrefix}PleaseLoginAgain`;
    }

    return `${translationPrefix}.${reason.toLowerCase().replace(/ /g, '_')}`;
  }

  abstract getPriority?(): Priority;

  /**
   * Returns true when invoked on the server (SSR).
   *
   * Added in 3.2, depends on the injected `platformId`.
   */
  protected isSsr(): boolean {
    if (this.platformId) {
      return !isPlatformBrowser(this.platformId);
    }
    return false;
  }
}
