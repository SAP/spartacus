/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { Injectable } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { I18nTestingModule } from '@spartacus/core';
import { BehaviorSubject, firstValueFrom } from 'rxjs';
import { HamburgerMenuComponent } from './hamburger-menu.component';
import { HamburgerMenuService } from './hamburger-menu.service';

@Injectable()
class MockHamburgerMenuService implements Partial<HamburgerMenuService> {
  isExpanded = new BehaviorSubject<boolean>(false);
  toggle() {}
}

describe('HamburgerMenuComponent', () => {
  let component: HamburgerMenuComponent;
  let fixture: ComponentFixture<HamburgerMenuComponent>;
  let service: MockHamburgerMenuService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [I18nTestingModule],
      providers: [
        { provide: HamburgerMenuService, useClass: MockHamburgerMenuService },
      ],
    }).compileComponents();

    service = TestBed.inject(HamburgerMenuService);
    vi.spyOn(service, 'toggle');

    fixture = TestBed.createComponent(HamburgerMenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('toggle()', () => {
    it('should delegate to HamburgerMenuService.toggle()', () => {
      component.toggle();
      expect(service.toggle).toHaveBeenCalled();
    });
  });

  describe('when expanded', () => {
    beforeEach(() => {
      service.isExpanded.next(true);
      fixture.detectChanges();
    });

    it('should return the service isExpanded observable', async () => {
      const value = await firstValueFrom(component.isExpanded);

      expect(value).toBe(true);
    });

    it('should have "expanded" dom state', () => {
      const button = (fixture.nativeElement as HTMLElement).querySelector(
        'button'
      );

      expect(button?.classList).toContain('is-active');
      expect(button?.hasAttribute('aria-expanded')).toBe(true);
    });
  });

  describe('when closed', () => {
    beforeEach(() => {
      service.isExpanded.next(false);
      fixture.detectChanges();
    });

    it('should reflect collapsed state from service', async () => {
      const value = await firstValueFrom(component.isExpanded);

      expect(value).toBe(false);
    });

    it('should have "closed" dom state', () => {
      const hostElement = fixture.nativeElement as HTMLElement;

      expect(hostElement.classList).not.toContain('is-active');
      expect(hostElement.hasAttribute('aria-expanded')).toBe(false);
    });
  });
});
