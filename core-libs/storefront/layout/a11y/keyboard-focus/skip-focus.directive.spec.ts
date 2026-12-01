/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WindowRef } from '@spartacus/core';
import { SkipFocusConfig, SkipFocusDirective } from './skip-focus.directive';

@Component({
  template: `
    <div [cxSkipFocus]="config">
      <button id="btn1">Button 1</button>
      <button id="btn2" class="keep-me">Button 2</button>
      <div id="div1" tabindex="0">Tabbable div</div>
      <a id="link1" href="#">Link 1</a>
    </div>
  `,
  imports: [SkipFocusDirective],
})
class TestHostComponent {
  config: SkipFocusConfig = { isEnabled: false };
}

const mockComputedStyle = {
  visibility: 'visible',
  display: 'block',
} as CSSStyleDeclaration;

class MockWindowRef implements Partial<WindowRef> {
  isBrowser = vi.fn().mockReturnValue(true);
  nativeWindow = {
    getComputedStyle: vi.fn().mockReturnValue(mockComputedStyle),
  } as unknown as Window;
}

describe('SkipFocusDirective', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let host: TestHostComponent;
  let winRef: MockWindowRef;

  function getElement(selector: string): HTMLElement | null {
    return (fixture.nativeElement as HTMLElement).querySelector(selector);
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [{ provide: WindowRef, useClass: MockWindowRef }],
    }).compileComponents();

    winRef = TestBed.inject(WindowRef) as unknown as MockWindowRef;
    fixture = TestBed.createComponent(TestHostComponent);
    host = fixture.componentInstance;

    // jsdom always returns 0 for offsetWidth/offsetHeight; stub them so
    // isElementVisible() treats all test elements as visible.
    vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(10);
    vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(10);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(host).toBeTruthy();
  });

  describe('when isEnabled is false', () => {
    it('should make tabbable elements focusable with tabindex="0"', () => {
      host.config = { isEnabled: false };
      fixture.detectChanges();

      expect(getElement('#btn1')?.getAttribute('tabindex')).toBe('0');
      expect(getElement('#btn2')?.getAttribute('tabindex')).toBe('0');
      expect(getElement('#link1')?.getAttribute('tabindex')).toBe('0');
      expect(getElement('#div1')?.getAttribute('tabindex')).toBe('0');
    });
  });

  describe('when isEnabled is true', () => {
    it('should make tabbable elements unfocusable with tabindex="-1"', () => {
      host.config = { isEnabled: true };
      fixture.detectChanges();

      expect(getElement('#btn1')?.getAttribute('tabindex')).toBe('-1');
      expect(getElement('#btn2')?.getAttribute('tabindex')).toBe('-1');
      expect(getElement('#link1')?.getAttribute('tabindex')).toBe('-1');
      expect(getElement('#div1')?.getAttribute('tabindex')).toBe('-1');
    });

    it('should not set tabindex="-1" on elements matching activeElementSelectors', () => {
      host.config = {
        isEnabled: true,
        activeElementSelectors: ['button.keep-me'],
      };
      fixture.detectChanges();

      expect(getElement('#btn1')?.getAttribute('tabindex')).toBe('-1');
      expect(getElement('#btn2')?.getAttribute('tabindex')).not.toBe('-1');
      expect(getElement('#link1')?.getAttribute('tabindex')).toBe('-1');
      expect(getElement('#div1')?.getAttribute('tabindex')).toBe('-1');
    });
  });

  describe('when not in browser', () => {
    it('should not modify tabindex on any element', () => {
      winRef.isBrowser.mockReturnValue(false);
      host.config = { isEnabled: true };
      fixture.detectChanges();

      expect(getElement('#btn1')?.getAttribute('tabindex')).toBeNull();
      expect(getElement('#link1')?.getAttribute('tabindex')).toBeNull();
    });
  });
});
