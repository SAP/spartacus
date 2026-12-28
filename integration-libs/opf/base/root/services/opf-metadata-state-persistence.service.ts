/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { Injectable, OnDestroy, inject } from '@angular/core';
import {
  LANGUAGE_CONTEXT_ID,
  StatePersistenceService,
  StorageSyncType,
} from '@spartacus/core';
import { Observable, Subscription } from 'rxjs';
import { map } from 'rxjs/operators';
import { OpfMetadataModel } from '../model/opf-metadata-store.model';
import { OpfMetadataStoreService } from './opf-metadata-store.service';

/**
 * OPF state synced to browser storage.
 */
export interface SyncedOpfState {
  metadata?: OpfMetadataModel;
}

/**
 * Responsible for storing OPF state in the browser storage.
 * Uses `StatePersistenceService` mechanism.
 *
 * Tab-specific payment state (`isPaymentInProgress`, `is3DSRedirect`, and the
 * associated session ID / return path) is kept in sessionStorage so that
 * concurrent payments in separate browser tabs cannot overwrite each other's
 * state.  The remaining metadata (user preferences, selected payment option,
 * etc.) continues to live in localStorage.
 */
@Injectable({ providedIn: 'root' })
export class OpfMetadataStatePersistanceService implements OnDestroy {
  protected statePersistenceService = inject(StatePersistenceService);
  protected opfMetadataStoreService = inject(OpfMetadataStoreService);

  protected subscription = new Subscription();

  protected key = 'opf';
  protected sessionKey = 'opf-session';

  public initSync() {
    this.subscription.add(
      this.statePersistenceService.syncWithStorage({
        key: this.key,
        state$: this.getOpfState(),
        onRead: (state) => this.onRead(state),
      })
    );
    this.subscription.add(
      this.statePersistenceService.syncWithStorage({
        key: this.sessionKey,
        state$: this.getOpfSessionState(),
        onRead: (state) => this.onRead(state),
        storageType: StorageSyncType.SESSION_STORAGE,
      })
    );
  }

  public getActiveLanguage(): string {
    return this.statePersistenceService.readStateFromStorage({
      key: LANGUAGE_CONTEXT_ID,
    }) as string;
  }

  /**
   * State persisted to localStorage: shared preferences only.
   * Payment-session and 3DS-redirect fields are intentionally excluded — they
   * belong in sessionStorage (see `getOpfSessionState`).
   */
  protected getOpfState(): Observable<SyncedOpfState> {
    return this.opfMetadataStoreService.getOpfMetadataState().pipe(
      map((metadata: OpfMetadataModel) => {
        const {
          opfPaymentSessionId,
          opfPaymentSessionConfigurationId,
          isPaymentInProgress,
          is3DSRedirect,
          opf3DSRedirectReturnPath,
          opfPaymentCartId,
          ...persistedMetadata
        } = metadata;
        return { metadata: persistedMetadata as OpfMetadataModel };
      })
    );
  }

  /**
   * State persisted to sessionStorage: tab-specific payment state.
   * sessionStorage survives page reloads within the same tab (required for the
   * 3DS redirect round-trip) but is isolated per tab, preventing cross-tab
   * state corruption.
   */
  protected getOpfSessionState(): Observable<SyncedOpfState> {
    return this.opfMetadataStoreService.getOpfMetadataState().pipe(
      map((metadata: OpfMetadataModel) => {
        const {
          opfPaymentSessionId,
          opfPaymentSessionConfigurationId,
          isPaymentInProgress,
          is3DSRedirect,
          opf3DSRedirectReturnPath,
          opfPaymentCartId,
        } = metadata;
        return {
          metadata: {
            isPaymentInProgress,
            is3DSRedirect,
            opf3DSRedirectReturnPath,
            // Persist session ID and bound cart only for 3DS redirect — they
            // must survive the PSP page reload.
            ...(is3DSRedirect && {
              opfPaymentSessionId,
              opfPaymentSessionConfigurationId,
              opfPaymentCartId,
            }),
          } as OpfMetadataModel,
        };
      })
    );
  }

  protected onRead(state: SyncedOpfState | undefined) {
    if (state && state.metadata) {
      this.opfMetadataStoreService.updateOpfMetadata(state.metadata);
    }
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
