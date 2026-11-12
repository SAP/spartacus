import { ApplicationRef } from '@angular/core';
import { inject } from '@angular/core';
import { INIT } from '@ngrx/store';
import { of, Subject } from 'rxjs';
import { StateConfig, StateTransferType } from '../config/state-config';
import {
  CX_KEY,
  getBrowserTransferStateReducer,
  getServerTransferStateReducer,
  getTransferStateReducer,
} from './transfer-state.reducer';

vi.mock('@angular/core', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@angular/core')>();
  return { ...actual, inject: vi.fn() };
});

describe('TransferStateReducer', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('getTransferStateReducer', () => {
    it('should return transparent reducer without proper configuration', () => {
      const reducer = getTransferStateReducer('browser', undefined, undefined);
      const subReducer = () => {};
      expect(reducer(subReducer)).toBe(subReducer);
    });

    it('should return reducer for proper configuration', () => {
      const reducer = getTransferStateReducer(
        'browser',
        {} as any,
        {
          state: {
            ssrTransfer: {
              keys: {},
            },
          },
        } as StateConfig
      );

      expect(reducer).toEqual(expect.any(Function));
    });
  });

  describe('getServerTransferStateReducer', () => {
    let transferStateMock: any;
    let subReducer: any;

    beforeEach(() => {
      transferStateMock = { set: vi.fn() };
      subReducer = (state: any, action: any) =>
        action.payload ? action.payload : state;
    });

    describe('when ssrTransferStateLazyWrite is enabled', () => {
      let isStable$: Subject<boolean>;

      beforeEach(() => {
        isStable$ = new Subject<boolean>();
        vi.mocked(inject).mockImplementation((token: any) => {
          if (token === ApplicationRef) {
            return { isStable: isStable$.asObservable() } as any;
          }
          // Store — return observable of state
          return of({ test: 'value', other: 'ignored' }) as any;
        });
      });

      it('should return a no-op meta-reducer', () => {
        const metaReducer = getServerTransferStateReducer(
          transferStateMock,
          { test: StateTransferType.TRANSFER_STATE },
          true
        );
        expect(metaReducer(subReducer)).toBe(subReducer);
      });

      it('should write state to TransferState once app is stable', () => {
        getServerTransferStateReducer(
          transferStateMock,
          { test: StateTransferType.TRANSFER_STATE },
          true
        );

        expect(transferStateMock.set).not.toHaveBeenCalled();

        isStable$.next(true);

        expect(transferStateMock.set).toHaveBeenCalledTimes(1);
        expect(transferStateMock.set).toHaveBeenCalledWith(CX_KEY, {
          test: 'value',
        });
      });

      it('should not write before app is stable', () => {
        getServerTransferStateReducer(
          transferStateMock,
          { test: StateTransferType.TRANSFER_STATE },
          true
        );

        isStable$.next(false);

        expect(transferStateMock.set).not.toHaveBeenCalled();
      });
    });

    describe('when ssrTransferStateLazyWrite is disabled', () => {
      it('should set transfer state on every action', () => {
        const reducer = getServerTransferStateReducer(transferStateMock, {
          test: StateTransferType.TRANSFER_STATE,
        })(subReducer);
        reducer({}, {});
        expect(transferStateMock.set).toHaveBeenCalled();
      });

      it('should extract only configured keys', () => {
        const reducer = getServerTransferStateReducer(transferStateMock, {
          test: StateTransferType.TRANSFER_STATE,
        })(subReducer);
        reducer({}, { payload: { test: 'test' } });
        expect(transferStateMock.set).toHaveBeenCalledWith(CX_KEY, {
          test: 'test',
        });
      });

      it('should not include unrelated state keys', () => {
        const reducer = getServerTransferStateReducer(transferStateMock, {
          test: StateTransferType.TRANSFER_STATE,
        })(subReducer);
        reducer({}, { payload: { test2: 'test' } });
        expect(transferStateMock.set).toHaveBeenCalledWith(CX_KEY, {});
      });

      it('should return state from the sub-reducer', () => {
        const reducer = getServerTransferStateReducer(transferStateMock, {
          test: StateTransferType.TRANSFER_STATE,
        })(subReducer);
        const state = reducer({}, { payload: { test: 'test' } });
        expect(state).toEqual({ test: 'test' });
      });
    });
  });

  describe('getBrowserTransferStateReducer', () => {
    let transferStateMock: any;
    let subReducer;
    let metaReducer;
    let reducer: any;
    let serverState: any;

    beforeEach(() => {
      serverState = { test: 'state' };
      transferStateMock = {
        get: vi.fn().mockReturnValue(serverState),
        hasKey: vi.fn().mockReturnValue(true),
      } as any;
      subReducer = (state: any, action: any) => (action.payload ? action.payload : state);
      metaReducer = getBrowserTransferStateReducer(
        transferStateMock,
        {
          test: StateTransferType.TRANSFER_STATE,
        },
        false
      );
      reducer = metaReducer(subReducer);
    });

    it('should get transfer state for initial action', () => {
      reducer({}, { type: INIT });
      expect(transferStateMock.get).toHaveBeenCalledWith(CX_KEY, {});
    });

    it('should not get transfer state for not initial action', () => {
      reducer({}, { type: 'some action' });
      reducer({}, {});
      expect(transferStateMock.get).not.toHaveBeenCalled();
    });

    it('should merge transfer state with the state', () => {
      const state = reducer({}, { type: INIT });
      expect(state).toEqual(serverState);
    });

    it('should call the sub reducer and returns proper state', () => {
      const samplePayload = { test: 'test' };
      const state = reducer({}, { payload: samplePayload });
      expect(state).toEqual(samplePayload);
    });
  });
});
