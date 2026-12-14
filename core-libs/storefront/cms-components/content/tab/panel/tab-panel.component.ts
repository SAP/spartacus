/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { NgTemplateOutlet } from '@angular/common';
import { Component, Input, input } from '@angular/core';
import { FocusDirective } from '../../../../layout/a11y/keyboard-focus/focus.directive';
import { Tab, TAB_MODE } from '../tab.model';

@Component({
  selector: 'cx-tab-panel',
  templateUrl: './tab-panel.component.html',
  imports: [FocusDirective, NgTemplateOutlet],
})
export class TabPanelComponent {
  TAB_MODE = TAB_MODE;

  /**
   * Tab object to display content and set attributes to.
   */
  @Input() tab: Tab;

  /**
   * In which layout to set the component (ie. Tab or Accordian).
   * Defaults to "Tab" mode.
   */
  readonly mode = input<TAB_MODE>(TAB_MODE.TAB);
}
