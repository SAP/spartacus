/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  FactoryProvider,
  Optional,
  PLATFORM_ID,
  TransferState,
} from '@angular/core';
import { BEFORE_APP_SERIALIZED } from '@angular/platform-server';
import { Store } from '@ngrx/store';
import {
  FeatureToggles,
  StateConfig,
  StateTransferType,
  serializeNgrxStateToTransferState,
} from '@spartacus/core';
import { of } from 'rxjs';
import { getBeforeAppSerializedTransferStateProvider } from './before-app-serialized-transfer-state.provider';

jest.mock('@spartacus/core', () => ({
  ...jest.requireActual('@spartacus/core'),
  serializeNgrxStateToTransferState: jest.fn(),
}));

describe('getBeforeAppSerializedTransferStateProvider', () => {
  let provider: FactoryProvider;
  const serializeMock = jest.mocked(serializeNgrxStateToTransferState);

  beforeEach(() => {
    serializeMock.mockReset();
    provider = getBeforeAppSerializedTransferStateProvider() as FactoryProvider;
  });

  it('should register a multi-provider with the dependencies in factory argument order', () => {
    expect(provider.provide).toBe(BEFORE_APP_SERIALIZED);
    expect(provider.multi).toBe(true);
    expect(provider.useFactory).toEqual(expect.any(Function));
    expect(provider.deps).toEqual([
      Store,
      TransferState,
      [expect.any(Optional), StateConfig],
      PLATFORM_ID,
      [expect.any(Optional), FeatureToggles],
    ]);
  });

  const config: StateConfig = {
    state: {
      ssrTransfer: { keys: { test: StateTransferType.TRANSFER_STATE } },
    },
  };
  const featureToggles: FeatureToggles = {
    ssrTransferStateBeforeAppSerialized: true,
  };

  it.each([
    { config, featureToggles },
    { config: null, featureToggles },
    { config, featureToggles: null },
  ])(
    'should defer serialization to the callback and forward all dependencies (%j)',
    async ({ config, featureToggles }) => {
      const store = of({ test: 'value' }) as unknown as Store;
      const transferState = new TransferState();
      let resolveSerialization!: () => void;
      const serialization = new Promise<void>((resolve) => {
        resolveSerialization = resolve;
      });
      serializeMock.mockReturnValue(serialization);

      const callback = provider.useFactory(
        store,
        transferState,
        config,
        'server',
        featureToggles
      );

      expect(callback).toEqual(expect.any(Function));
      expect(serializeMock).not.toHaveBeenCalled();

      const result = callback();

      expect(serializeMock).toHaveBeenCalledTimes(1);
      expect(serializeMock).toHaveBeenCalledWith(
        store,
        transferState,
        config,
        'server',
        featureToggles
      );
      expect(result).toBe(serialization);

      resolveSerialization();
      await result;
    }
  );

  it('should propagate serializer failures to the SSR pipeline', async () => {
    const error = new Error('Serialization failed');
    serializeMock.mockRejectedValue(error);
    const callback = provider.useFactory(
      of({ test: 'value' }) as unknown as Store,
      new TransferState(),
      config,
      'server',
      featureToggles
    );

    await expect(callback()).rejects.toBe(error);
  });
});
