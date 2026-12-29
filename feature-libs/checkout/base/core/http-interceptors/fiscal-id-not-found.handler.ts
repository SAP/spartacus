/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { HttpResponseStatus } from '@spartacus/core';
import { FiscalIdRequestHandler } from './fiscal-id-request.handler';

@Injectable({ providedIn: 'root' })
export class FiscalIdNotFoundHandler extends FiscalIdRequestHandler {
  responseStatus = HttpResponseStatus.NOT_FOUND;

  hasMatch(response: HttpErrorResponse): boolean {
    return (
      super.hasMatch(response) &&
      Boolean(response.url?.split('?')[0].endsWith('/fiscalIds'))
    );
  }
}
