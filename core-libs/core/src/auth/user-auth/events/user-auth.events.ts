/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { CxEvent } from '../../../event/cx-event';

/**
 * Indicates that the user has logged out
 *
 * * The event is fired even for customer emulation
 * * The event is NOT fired for a ASM support agent authentication
 */
export class LogoutEvent extends CxEvent {
  /**
   * Event's type
   */
  static readonly type = 'LogoutEvent';
}

/**
 * Indicates that the user has logged in
 *
 * * The event is fired even for customer emulation
 * * The event is NOT fired for a ASM support agent authentication
 */
export class LoginEvent extends CxEvent {
  /**
   * Event's type
   */
  static readonly type = 'LoginEvent';
}

/**
 * Fired when a bfcache-restored page discovers the user is now authenticated.
 * Unlike LoginEvent, this event does not trigger anonymous consent side-effects.
 * It is used to reload user-specific data (e.g., user account) on pages that were
 * frozen in anonymous state before the user logged in.
 */
export class BfcacheUserRestoreEvent extends CxEvent {
  static readonly type = 'BfcacheUserRestoreEvent';
}
