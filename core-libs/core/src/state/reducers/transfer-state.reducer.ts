/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { isPlatformBrowser, isPlatformServer } from '@angular/common';
import {
  ApplicationRef,
  inject,
  makeStateKey,
  StateKey,
  TransferState,
} from '@angular/core';
import { Store, INIT } from '@ngrx/store';
import { filter, switchMap, take } from 'rxjs/operators';
import { AuthStatePersistenceService } from '../../auth/user-auth/services/auth-state-persistence.service';
import { deepMerge } from '../../config/utils/deep-merge';
import { StateConfig, StateTransferType } from '../config/state-config';
import { filterKeysByType, getStateSlice } from '../utils/get-state-slice';

export const CX_KEY: StateKey<string> = makeStateKey<string>('cx-state');

export function getTransferStateReducer(
  platformId: Object,
  transferState?: TransferState,
  config?: StateConfig,
  authStatePersistenceService?: AuthStatePersistenceService,
  featureToggles?: { ssrTransferStateLazyWrite?: boolean }
) {
  if (transferState && config?.state?.ssrTransfer?.keys) {
    if (isPlatformBrowser(platformId)) {
      return getBrowserTransferStateReducer(
        transferState,
        config.state.ssrTransfer.keys,
        Boolean(authStatePersistenceService?.isUserLoggedIn())
      );
    } else if (isPlatformServer(platformId)) {
      return getServerTransferStateReducer(
        transferState,
        config.state.ssrTransfer.keys,
        !!featureToggles?.ssrTransferStateLazyWrite
      );
    }
  }

  return (reducer: any) => reducer;
}

export function getServerTransferStateReducer(
  transferState: TransferState,
  keys: { [key: string]: StateTransferType | undefined },
  lazyWrite = false
) {
  if (lazyWrite) {
    const store = inject(Store);
    const appRef = inject(ApplicationRef);

    appRef.isStable
      .pipe(
        filter((stable) => stable),
        take(1),
        switchMap(() => store.pipe(take(1)))
      )
      .subscribe((state) => {
        const transferStateKeys = filterKeysByType(
          keys,
          StateTransferType.TRANSFER_STATE
        );
        const t0 = performance.now();
        const stateSlice = getStateSlice(transferStateKeys, [], state);
        transferState.set(CX_KEY, stateSlice);
        console.log(
          `[SSR] lazyWrite=true — wrote TransferState once after stable (${(performance.now() - t0).toFixed(2)}ms)`
        );
      });

    return (reducer: any) => reducer;
  }

  const transferStateKeys = filterKeysByType(
    keys,
    StateTransferType.TRANSFER_STATE
  );

  let callCount = 0;
  let totalMs = 0;

  return function (reducer: any) {
    return function (state: any, action: any) {
      const newState = reducer(state, action);
      if (newState) {
        callCount++;
        const t0 = performance.now();
        const stateSlice = getStateSlice(transferStateKeys, [], newState);
        transferState.set(CX_KEY, stateSlice);
        totalMs += performance.now() - t0;
        console.log(
          `[SSR] lazyWrite=false — calls=${callCount} cumulative=${totalMs.toFixed(2)}ms action=${action.type}`
        );
      }
      return newState;
    };
  };
}

export function getBrowserTransferStateReducer(
  transferState: TransferState,
  keys: { [key: string]: StateTransferType | undefined },
  isLoggedIn: boolean
) {
  const transferStateKeys = filterKeysByType(
    keys,
    StateTransferType.TRANSFER_STATE
  );

  return function (reducer: any) {
    return function (state: any, action: any) {
      if (action.type === INIT) {
        if (!state) {
          state = reducer(state, action);
        }

        if (!isLoggedIn && transferState.hasKey(CX_KEY)) {
          const cxKey = transferState.get<Object>(CX_KEY, {});
          const transferredStateSlice = getStateSlice(
            transferStateKeys,
            [],
            cxKey
          );

          state = deepMerge({}, state, transferredStateSlice);
        }
        return state;
      }
      return reducer(state, action);
    };
  };
}
