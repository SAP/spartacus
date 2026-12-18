/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { Injectable } from '@angular/core';
import { Observable, ReplaySubject } from 'rxjs';
import { map, take } from 'rxjs/operators';
import {
  OCC_USER_ID_ANONYMOUS,
  OCC_USER_ID_CURRENT,
} from '../../../occ/utils/occ-constants';

/**
 * This implementation is OCC specific.
 * Different backend might have completely different need regarding user id.
 * It might not need user id at all and work based on access_token.
 * To implement custom solution provide your own implementation and customize services that use UserIdService
 */
@Injectable({
  providedIn: 'root',
})
export class UserIdService {
  private _userId: Observable<string> = new ReplaySubject<string>(1);
  private _currentUserId: string | undefined;
  private _isBfcacheRestoring = false;

  /**
   * Sets current user id.
   *
   * @param userId
   */
  public setUserId(userId: string): void {
    this._currentUserId = userId;
    (this._userId as ReplaySubject<string>).next(userId);
  }

  /**
   * Returns the current userId synchronously, or undefined if never set.
   */
  public peekUserId(): string | undefined {
    return this._currentUserId;
  }

  /**
   * Marks the start of a bfcache restore and returns the userId that was
   * active when the page was frozen. Must be paired with endBfcacheRestore().
   */
  public beginBfcacheRestore(): string | undefined {
    const frozenUserId = this._currentUserId;
    this._isBfcacheRestoring = true;
    return frozenUserId;
  }

  /**
   * Marks the end of a bfcache restore. Must be called after beginBfcacheRestore().
   */
  public endBfcacheRestore(): void {
    this._isBfcacheRestoring = false;
  }

  public isBfcacheRestoreInProgress(): boolean {
    return this._isBfcacheRestoring;
  }

  /**
   * This function provides the userId the OCC calls should use, depending
   * on whether there is an active storefront session or not.
   *
   * It returns the userId of the current storefront user or 'anonymous'
   * in the case there are no signed in user in the storefront.
   *
   * The user id of a regular customer session is 'current'. In the case of an
   * asm customer emulation session, the userId will be the customerId.
   */
  public getUserId(): Observable<string> {
    return this._userId;
  }

  /**
   * Utility method if you need userId to perform single action (eg. dispatch call to API).
   *
   * @param loggedIn Set to true if you want the observable to emit id only for logged in user. Throws in case of anonymous user.
   *
   * @returns Observable that emits once and completes with the last userId value.
   */
  public takeUserId(loggedIn = false): Observable<string> {
    return this.getUserId().pipe(
      take(1),
      map((userId) => {
        if (loggedIn && userId === OCC_USER_ID_ANONYMOUS) {
          throw new Error(
            'Requested user id for logged user while user is not logged in.'
          );
        }
        return userId;
      })
    );
  }

  /**
   * Sets user id to the default value for logged out user.
   */
  public clearUserId(): void {
    this.setUserId(OCC_USER_ID_ANONYMOUS);
  }

  /**
   * Checks if the userId is of emulated user type.
   */
  public isEmulated(): Observable<boolean> {
    return this.getUserId().pipe(
      map(
        (userId) =>
          userId !== OCC_USER_ID_ANONYMOUS && userId !== OCC_USER_ID_CURRENT
      )
    );
  }
}
