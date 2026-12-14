import { ComponentFixture, TestBed } from '@angular/core/testing';
import { I18nTestingModule } from '@spartacus/core';
import { of } from 'rxjs';
import { TabComponent } from './tab.component';
import { TAB_MODE } from './tab.model';

describe('TabComponent', () => {
  let component: TabComponent;
  let fixture: ComponentFixture<TabComponent>;

  const mockTabs = [
    {
      headerKey: 'tab0',
      id: 0,
    },
    {
      header: 'tab 1',
      id: 1,
    },
    {
      headerKey: 'tab2',
      header: 'tab 2',
      id: 2,
    },
    {
      headerKey: 'tab3',
      header: 'tab 3',
      id: 3,
    },
  ];

  const mockTabs$ = of(mockTabs);

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [I18nTestingModule, TabComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TabComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('tabs', mockTabs);
  });

  describe('Tab Mode', () => {
    beforeEach(() => {
      fixture.componentRef.setInput('config', {
        label: 'test',
        mode: TAB_MODE.TAB,
        openTabs: [0],
      });
      fixture.detectChanges();
    });

    it('should display menu buttons for tabs', () => {
      const tabEl = document.querySelector('div[class="tab"]');
      expect(tabEl?.role).toEqual('tablist');

      const buttonEls = document.querySelectorAll('button[role="tab"]');
      expect(buttonEls.length).toEqual(4);

      const firstButton = buttonEls[0];
      expect(firstButton.getAttribute('id')).toEqual('0');
      expect(firstButton.getAttribute('class')).toEqual('tab-btn active');
      expect(firstButton.getAttribute('aria-selected')).toEqual('true');
      expect(firstButton.getAttribute('aria-expanded')).toEqual(null);
      expect(firstButton.getAttribute('aria-controls')).toEqual('section-0');
      expect(firstButton.getAttribute('tabindex')).toEqual('0');

      const secondButton = buttonEls[1];
      expect(secondButton.getAttribute('id')).toEqual('1');
      expect(secondButton.getAttribute('class')).toEqual('tab-btn');
      expect(secondButton.getAttribute('aria-selected')).toEqual('false');
      expect(secondButton.getAttribute('aria-expanded')).toEqual(null);
      expect(secondButton.getAttribute('tabindex')).toEqual('-1');
    });

    it('should display menu buttons for tabs$', () => {
      fixture.componentRef.setInput('tabs', []);
      fixture.componentRef.setInput('tabs$', mockTabs$);
      component.ngAfterViewInit();
      fixture.detectChanges();

      const tabEl = document.querySelector('div[class="tab"]');
      expect(tabEl?.role).toEqual('tablist');

      const buttonEls = document.querySelectorAll('button[role="tab"]');
      expect(buttonEls.length).toEqual(4);

      const firstButton = buttonEls[0];
      expect(firstButton.getAttribute('id')).toEqual('0');
      expect(firstButton.getAttribute('class')).toEqual('tab-btn active');
      expect(firstButton.getAttribute('aria-selected')).toEqual('true');
      expect(firstButton.getAttribute('aria-expanded')).toEqual(null);
      expect(firstButton.getAttribute('aria-controls')).toEqual('section-0');
      expect(firstButton.getAttribute('tabindex')).toEqual('0');

      const secondButton = buttonEls[1];
      expect(secondButton.getAttribute('id')).toEqual('1');
      expect(secondButton.getAttribute('class')).toEqual('tab-btn');
      expect(secondButton.getAttribute('aria-selected')).toEqual('false');
      expect(secondButton.getAttribute('aria-expanded')).toEqual(null);
      expect(secondButton.getAttribute('tabindex')).toEqual('-1');
    });

    it('should navigate menu buttons with arrow keys', () => {
      const focusSpy = vi.spyOn(component, 'focus');

      component.handleKeydownEvent(
        0,
        component.tabs(),
        component.config().mode,
        new KeyboardEvent('keydown', { key: 'ArrowRight' })
      );
      expect(focusSpy).toHaveBeenCalledWith(1);

      component.handleKeydownEvent(
        1,
        component.tabs(),
        component.config().mode,
        new KeyboardEvent('keydown', { key: 'ArrowDown' })
      );
      expect(focusSpy).toHaveBeenCalledWith(2);

      component.handleKeydownEvent(
        2,
        component.tabs(),
        component.config().mode,
        new KeyboardEvent('keydown', { key: 'ArrowLeft' })
      );
      expect(focusSpy).toHaveBeenCalledWith(1);

      component.handleKeydownEvent(
        1,
        component.tabs(),
        component.config().mode,
        new KeyboardEvent('keydown', { key: 'ArrowUp' })
      );
      expect(focusSpy).toHaveBeenCalledWith(0);
    });

    it('should wrap navigation on menu buttons with arrow keys', () => {
      const focusSpy = vi.spyOn(component, 'focus');

      component.handleKeydownEvent(
        0,
        component.tabs(),
        component.config().mode,
        new KeyboardEvent('keydown', { key: 'ArrowUp' })
      );
      expect(focusSpy).toHaveBeenCalledWith(3);

      component.handleKeydownEvent(
        3,
        component.tabs(),
        component.config().mode,
        new KeyboardEvent('keydown', { key: 'ArrowDown' })
      );
      expect(focusSpy).toHaveBeenCalledWith(0);

      component.handleKeydownEvent(
        0,
        component.tabs(),
        component.config().mode,
        new KeyboardEvent('keydown', { key: 'ArrowLeft' })
      );
      expect(focusSpy).toHaveBeenCalledWith(3);

      component.handleKeydownEvent(
        3,
        component.tabs(),
        component.config().mode,
        new KeyboardEvent('keydown', { key: 'ArrowRight' })
      );
      expect(focusSpy).toHaveBeenCalledWith(0);
    });

    it('should NOT navigate menu buttons with restricted arrow keys', () => {
      fixture.componentRef.setInput('config', {
        label: 'test',
        mode: TAB_MODE.TAB,
        openTabs: [0],
        restrictDirectionKeys: true,
      });
      fixture.detectChanges();

      const focusSpy = vi.spyOn(component, 'focus');

      component.handleKeydownEvent(
        0,
        component.tabs(),
        component.config().mode,
        new KeyboardEvent('keydown', { key: 'ArrowRight' })
      );
      expect(focusSpy).toHaveBeenCalledWith(1);

      component.handleKeydownEvent(
        1,
        component.tabs(),
        component.config().mode,
        new KeyboardEvent('keydown', { key: 'ArrowDown' })
      );
      expect(focusSpy).toHaveBeenCalledTimes(1);

      component.handleKeydownEvent(
        1,
        component.tabs(),
        component.config().mode,
        new KeyboardEvent('keydown', { key: 'ArrowLeft' })
      );
      expect(focusSpy).toHaveBeenCalledWith(0);

      component.handleKeydownEvent(
        0,
        component.tabs(),
        component.config().mode,
        new KeyboardEvent('keydown', { key: 'ArrowUp' })
      );
      expect(focusSpy).toHaveBeenCalledTimes(2);
    });

    it('should navigate to last tab with END key', () => {
      const focusSpy = vi.spyOn(component, 'focus');

      component.handleKeydownEvent(
        1,
        component.tabs(),
        component.config().mode,
        new KeyboardEvent('keydown', { key: 'End' })
      );

      expect(focusSpy).toHaveBeenCalledWith(3);
    });

    it('should navigate to first tab with HOME key', () => {
      const focusSpy = vi.spyOn(component, 'focus');

      component.handleKeydownEvent(
        2,
        component.tabs(),
        component.config().mode,
        new KeyboardEvent('keydown', { key: 'Home' })
      );

      expect(focusSpy).toHaveBeenCalledWith(0);
    });

    it('should not set aria-controls when the tab is closed', () => {
      fixture.componentRef.setInput('config', {
        label: 'test',
        mode: TAB_MODE.TAB,
        openTabs: [0],
      });
      fixture.detectChanges();

      expect(component.isOpen(0)).toEqual(true);
      expect(component.isOpen(1)).toEqual(false);

      const buttonEls = document.querySelectorAll('button[role="tab"]');

      const firstButton = buttonEls[0];
      expect(firstButton.getAttribute('aria-controls')).toEqual('section-0');
      const secondButton = buttonEls[1];
      expect(secondButton.getAttribute('aria-controls')).toBeNull();
    });
  });

  describe('Accordian Mode', () => {
    beforeEach(() => {
      fixture.componentRef.setInput('config', {
        label: 'test',
        mode: TAB_MODE.ACCORDIAN,
        openTabs: [0],
      });
      fixture.detectChanges();
    });

    it('should display menu buttons for tabs', () => {
      const accordianEl = document.querySelector('div[class="accordian"]');
      expect(accordianEl?.role).toBeFalsy();
      const buttonEls = document.querySelectorAll('button[role="button"]');
      expect(buttonEls.length).toEqual(4);

      const firstButton = buttonEls[0];
      expect(firstButton.getAttribute('id')).toEqual('0');
      expect(firstButton.getAttribute('class')).toEqual('tab-btn active');
      expect(firstButton.getAttribute('aria-selected')).toEqual(null);
      expect(firstButton.getAttribute('aria-expanded')).toEqual('true');
      expect(firstButton.getAttribute('aria-controls')).toEqual('section-0');
      expect(firstButton.getAttribute('tabindex')).toEqual('0');
      expect(firstButton.getAttribute('title')).toEqual('Collapse tab0');

      const secondButton = buttonEls[1];
      expect(secondButton.getAttribute('id')).toEqual('1');
      expect(secondButton.getAttribute('class')).toEqual('tab-btn');
      expect(secondButton.getAttribute('aria-selected')).toEqual(null);
      expect(secondButton.getAttribute('aria-expanded')).toEqual('false');
      expect(secondButton.getAttribute('tabindex')).toEqual('0');
      expect(secondButton.getAttribute('title')).toEqual('Expand tab 1');
    });

    it('should toggle tabs correctly in accordian mode', () => {
      expect(component.isOpen(0)).toEqual(true);
      expect(component.isOpen(1)).toEqual(false);
      expect(component.isOpen(2)).toEqual(false);
      component.toggleTab(1);

      expect(component.isOpen(0)).toEqual(true);
      expect(component.isOpen(1)).toEqual(true);
      expect(component.isOpen(2)).toEqual(false);
      component.toggleTab(2);

      expect(component.isOpen(0)).toEqual(true);
      expect(component.isOpen(1)).toEqual(true);
      expect(component.isOpen(2)).toEqual(true);
      component.toggleTab(1);

      expect(component.isOpen(0)).toEqual(true);
      expect(component.isOpen(1)).toEqual(false);
      expect(component.isOpen(2)).toEqual(true);

      component.toggleTab(0);
      expect(component.isOpen(0)).toEqual(false);
      expect(component.isOpen(1)).toEqual(false);
      expect(component.isOpen(2)).toEqual(true);
    });

    it('should NOT navigate menu buttons with restricted arrow keys', () => {
      const spy = vi.spyOn(component, 'selectOrFocus');
      fixture.componentRef.setInput('config', {
        label: 'test',
        mode: TAB_MODE.ACCORDIAN,
        openTabs: [0],
        restrictDirectionKeys: true,
      });
      fixture.detectChanges();

      component.handleKeydownEvent(
        0,
        component.tabs(),
        component.config().mode,
        new KeyboardEvent('keydown', { key: 'ArrowRight' })
      );

      expect(spy).toHaveBeenCalledTimes(0);

      component.handleKeydownEvent(
        0,
        component.tabs(),
        component.config().mode,
        new KeyboardEvent('keydown', { key: 'ArrowDown' })
      );

      expect(spy).toHaveBeenCalledTimes(1);

      component.handleKeydownEvent(
        1,
        component.tabs(),
        component.config().mode,
        new KeyboardEvent('keydown', { key: 'ArrowLeft' })
      );

      expect(spy).toHaveBeenCalledTimes(1);

      component.handleKeydownEvent(
        1,
        component.tabs(),
        component.config().mode,
        new KeyboardEvent('keydown', { key: 'ArrowUp' })
      );

      expect(spy).toHaveBeenCalledTimes(2);
    });
  });
});
