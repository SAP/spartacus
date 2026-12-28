/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

export interface OpfMetadataModel {
  termsAndConditionsChecked: boolean;
  selectedPaymentOptionId: number | undefined;
  defaultSelectedPaymentOptionId?: number;
  isPaymentInProgress: boolean;
  opfPaymentSessionId: string | undefined;
  opfPaymentSessionConfigurationId?: string;
  isTermsAndConditionsAlertClosed: boolean;
  is3DSRedirect?: boolean;
  opf3DSRedirectReturnPath?: string;
  /**
   * Cart ID bound to an in-flight payment at the moment a 3DS redirect starts.
   * Used on 3DS return to complete the payment against the original cart
   * instead of whatever cart happens to be active after the round-trip.
   */
  opfPaymentCartId?: string;
}
