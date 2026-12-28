/*
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { TestBed } from '@angular/core/testing';
import { OpfMetadataModel } from '../model';
import { OpfMetadataStoreService } from './opf-metadata-store.service';

const initialState: OpfMetadataModel = {
  termsAndConditionsChecked: false,
  selectedPaymentOptionId: undefined,
  isPaymentInProgress: false,
  opfPaymentSessionId: undefined,
  isTermsAndConditionsAlertClosed: false,
  is3DSRedirect: false,
  opf3DSRedirectReturnPath: undefined,
};

const state: OpfMetadataModel = {
  isPaymentInProgress: true,
  selectedPaymentOptionId: 111,
  termsAndConditionsChecked: true,
  opfPaymentSessionId: '111111',
  isTermsAndConditionsAlertClosed: false,
};

describe('OpfMetadataStoreService', () => {
  let service: OpfMetadataStoreService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [OpfMetadataStoreService],
    });

    service = TestBed.inject(OpfMetadataStoreService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should initialize with the initial state', () => {
    expect(service.opfMetadataState.value).toEqual(initialState);
  });

  it('should return the current OpfMetadataStoreService as an observable', (done) => {
    service.opfMetadataState.next(state);

    service.getOpfMetadataState().subscribe((state) => {
      expect(state).toEqual(state);
      done();
    });
  });

  it('should update OpfMetadataStoreService with the given payload', () => {
    const mockedState: OpfMetadataModel = {
      ...state,
      isPaymentInProgress: false,
    };

    service.opfMetadataState.next(mockedState);

    const updatedPayload = {
      isPaymentInProgress: true,
      termsAndConditionsChecked: false,
    };

    service.updateOpfMetadata(updatedPayload);

    expect(service.opfMetadataState.value).toEqual({
      ...mockedState,
      ...updatedPayload,
    });
  });

  it('should clear OpfMetadataStoreService and set it back to the initial state', () => {
    const state: OpfMetadataModel = {
      isPaymentInProgress: true,
      termsAndConditionsChecked: true,
      selectedPaymentOptionId: 111,
      opfPaymentSessionId: '111111',
      isTermsAndConditionsAlertClosed: false,
    };

    service.opfMetadataState.next(state);

    service.clearOpfMetadata();

    expect(service.opfMetadataState.value).toEqual(initialState);
  });

  describe('resetOpfMetadata', () => {
    it('should preserve the 3DS payment continuation context when a 3DS redirect is active', () => {
      const activeState: OpfMetadataModel = {
        termsAndConditionsChecked: true,
        selectedPaymentOptionId: 111,
        isPaymentInProgress: true,
        opfPaymentSessionId: 'session-A',
        opfPaymentSessionConfigurationId: 'config-A',
        isTermsAndConditionsAlertClosed: true,
        is3DSRedirect: true,
        opf3DSRedirectReturnPath: '/checkout/review',
        opfPaymentCartId: 'cart-A',
      };

      service.opfMetadataState.next(activeState);

      service.resetOpfMetadata();

      expect(service.opfMetadataState.value).toEqual({
        ...initialState,
        isPaymentInProgress: true,
        is3DSRedirect: true,
        opfPaymentSessionId: 'session-A',
        opfPaymentSessionConfigurationId: 'config-A',
        opf3DSRedirectReturnPath: '/checkout/review',
        opfPaymentCartId: 'cart-A',
      });
    });

    it('should reset UI/preference fields even while preserving the 3DS continuation', () => {
      service.opfMetadataState.next({
        termsAndConditionsChecked: true,
        selectedPaymentOptionId: 111,
        isPaymentInProgress: true,
        opfPaymentSessionId: 'session-A',
        isTermsAndConditionsAlertClosed: true,
        is3DSRedirect: true,
      });

      service.resetOpfMetadata();

      expect(service.opfMetadataState.value.termsAndConditionsChecked).toBe(
        false
      );
      expect(service.opfMetadataState.value.selectedPaymentOptionId).toBe(
        undefined
      );
      expect(
        service.opfMetadataState.value.isTermsAndConditionsAlertClosed
      ).toBe(false);
    });

    it('should perform a full clear when no 3DS redirect is active', () => {
      service.opfMetadataState.next({
        ...state,
        is3DSRedirect: false,
      });

      service.resetOpfMetadata();

      expect(service.opfMetadataState.value).toEqual(initialState);
    });
  });
});
