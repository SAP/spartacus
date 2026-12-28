/*
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { TestBed } from '@angular/core/testing';
import { LANGUAGE_CONTEXT_ID, StatePersistenceService } from '@spartacus/core';
import { BehaviorSubject, of, Subscription } from 'rxjs';
import { OpfMetadataModel } from '../model';
import {
  OpfMetadataStatePersistanceService,
  SyncedOpfState,
} from './opf-metadata-state-persistence.service';
import { OpfMetadataStoreService } from './opf-metadata-store.service';

const mockOpfMetadata: OpfMetadataModel = {
  isPaymentInProgress: true,
  selectedPaymentOptionId: 111,
  termsAndConditionsChecked: true,
  opfPaymentSessionId: '111111',
  isTermsAndConditionsAlertClosed: false,
};

describe('OpfMetadataStatePersistanceService', () => {
  let service: OpfMetadataStatePersistanceService;
  let statePersistenceServiceMock: jasmine.SpyObj<StatePersistenceService>;
  let opfMetadataStoreServiceMock: jasmine.SpyObj<OpfMetadataStoreService>;

  beforeEach(() => {
    statePersistenceServiceMock = jasmine.createSpyObj(
      'StatePersistenceService',
      ['syncWithStorage', 'readStateFromStorage']
    );
    opfMetadataStoreServiceMock = jasmine.createSpyObj(
      'OpMetadataStoreService',
      ['getOpfMetadataState', 'updateOpfMetadata']
    );

    TestBed.configureTestingModule({
      providers: [
        OpfMetadataStatePersistanceService,
        {
          provide: StatePersistenceService,
          useValue: statePersistenceServiceMock,
        },
        {
          provide: OpfMetadataStoreService,
          useValue: opfMetadataStoreServiceMock,
        },
      ],
    });

    service = TestBed.inject(OpfMetadataStatePersistanceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should initialize the synchronization with state and browser storage', () => {
    const mockSyncedOpfState: SyncedOpfState = {
      metadata: mockOpfMetadata,
    };

    const stateObservable = new BehaviorSubject<SyncedOpfState | undefined>(
      mockSyncedOpfState
    );

    opfMetadataStoreServiceMock.getOpfMetadataState.and.returnValue(
      of(stateObservable.value?.metadata)
    );

    service.initSync();

    expect(statePersistenceServiceMock.syncWithStorage).toHaveBeenCalled();
  });

  it('should get and transform Opf state', (done) => {
    const stateObservable = new BehaviorSubject<OpfMetadataModel>(
      mockOpfMetadata
    );
    opfMetadataStoreServiceMock.getOpfMetadataState.and.returnValue(
      stateObservable
    );

    // Payment/session/3DS fields are excluded from localStorage — they live in
    // sessionStorage (see getOpfSessionState).
    const {
      opfPaymentSessionId,
      opfPaymentSessionConfigurationId,
      isPaymentInProgress,
      is3DSRedirect,
      opf3DSRedirectReturnPath,
      opfPaymentCartId,
      ...expectedMetadata
    } = mockOpfMetadata;

    service['getOpfState']().subscribe((state: any) => {
      expect(state).toEqual({ metadata: expectedMetadata });
      done();
    });
  });

  it('should persist tab-specific payment state (incl. pinned cart) in sessionStorage under a 3DS redirect', (done) => {
    const sessionMetadata: OpfMetadataModel = {
      ...mockOpfMetadata,
      is3DSRedirect: true,
      opfPaymentSessionId: 'sess-1',
      opfPaymentSessionConfigurationId: 'config-1',
      opfPaymentCartId: 'cart-1',
      opf3DSRedirectReturnPath: '/return',
    };
    opfMetadataStoreServiceMock.getOpfMetadataState.and.returnValue(
      of(sessionMetadata)
    );

    service['getOpfSessionState']().subscribe((state: any) => {
      expect(state.metadata.opfPaymentCartId).toBe('cart-1');
      expect(state.metadata.opfPaymentSessionId).toBe('sess-1');
      expect(state.metadata.opfPaymentSessionConfigurationId).toBe('config-1');
      expect(state.metadata.is3DSRedirect).toBe(true);
      done();
    });
  });

  it('should NOT persist session/cart in sessionStorage when not a 3DS redirect', (done) => {
    const sessionMetadata: OpfMetadataModel = {
      ...mockOpfMetadata,
      is3DSRedirect: false,
      opfPaymentSessionId: 'sess-1',
      opfPaymentCartId: 'cart-1',
    };
    opfMetadataStoreServiceMock.getOpfMetadataState.and.returnValue(
      of(sessionMetadata)
    );

    service['getOpfSessionState']().subscribe((state: any) => {
      expect(state.metadata.opfPaymentCartId).toBeUndefined();
      expect(state.metadata.opfPaymentSessionId).toBeUndefined();
      done();
    });
  });

  it('should update OpfMetadataStoreService when onRead is called', () => {
    const mockSyncedOpfState: SyncedOpfState = {
      metadata: mockOpfMetadata,
    };

    service['onRead'](mockSyncedOpfState);

    expect(opfMetadataStoreServiceMock.updateOpfMetadata).toHaveBeenCalledWith(
      mockOpfMetadata
    );
  });

  it('should unsubscribe on ngOnDestroy', () => {
    spyOn(Subscription.prototype, 'unsubscribe');
    service.ngOnDestroy();
    expect(Subscription.prototype.unsubscribe).toHaveBeenCalled();
  });

  it('should `getActiveLanguage` method call `readStateFromStorage`', () => {
    service.getActiveLanguage();

    expect(
      statePersistenceServiceMock.readStateFromStorage
    ).toHaveBeenCalledWith({
      key: LANGUAGE_CONTEXT_ID,
    });
  });
});
