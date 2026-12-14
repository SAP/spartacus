import { Component, TemplateRef, viewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FocusDirective } from '../../../../layout/a11y/keyboard-focus/focus.directive';
import {
  KeyboardFocusTestingModule,
  MockKeyboardFocusDirective,
} from '../../../../layout/a11y/keyboard-focus/focus-testing.module';
import { Tab, TAB_MODE } from '../tab.model';
import { TabPanelComponent } from './tab-panel.component';

const mockTab: Tab | any = {
  id: 1,
};

@Component({
  template: `<ng-template #templateRef
    ><span id="tempRef">hello</span></ng-template
  >`,
  imports: [KeyboardFocusTestingModule],
})
class MockComponent {
  readonly templateRef = viewChild<TemplateRef<any>>('templateRef');
}

describe('TabPanelComponent', () => {
  let component: TabPanelComponent;
  let fixture: ComponentFixture<TabPanelComponent>;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [TabPanelComponent, MockComponent],
    })
      .overrideComponent(TabPanelComponent, {
        remove: { imports: [FocusDirective] },
        add: { imports: [MockKeyboardFocusDirective] },
      })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TabPanelComponent);
    component = fixture.componentInstance;
    component.tab = mockTab;
  });

  it('should create an instance', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should have correct attribues when is open in TAB mode', () => {
    fixture.detectChanges();
    const tabPanel = document.querySelector('div[role="tabpanel"]');
    expect(tabPanel?.getAttribute('id')).toEqual('section-1');
    expect(tabPanel?.getAttribute('tabindex')).toEqual('0');
    expect(tabPanel?.getAttribute('role')).toEqual('tabpanel');
    expect(tabPanel?.getAttribute('class')).toEqual('active');
    expect(tabPanel?.getAttribute('aria-labelledby')).toEqual('1');
  });

  it('should have correct attribues when is open in ACCORDIAN mode', () => {
    fixture.componentRef.setInput('mode', TAB_MODE.ACCORDIAN);
    fixture.detectChanges();

    const tabPanel = document.querySelector('div[role="region"]');
    expect(tabPanel?.getAttribute('id')).toEqual('section-1');
    expect(tabPanel?.getAttribute('tabindex')).toEqual('0');
    expect(tabPanel?.getAttribute('role')).toEqual('region');
    expect(tabPanel?.getAttribute('class')).toEqual('active');
    expect(tabPanel?.getAttribute('aria-labelledby')).toEqual('1');
  });

  it('should have correct attribues when disableBorderFocus is active', () => {
    component.tab = {
      ...mockTab,
      disableBorderFocus: true,
    };
    fixture.detectChanges();

    const tabPanel = document.querySelector('div[role="tabpanel"]');
    expect(tabPanel?.getAttribute('tabindex')).toEqual('-1');
  });

  it('should display template ref', () => {
    const mockFixture = TestBed.createComponent(MockComponent);
    mockFixture.detectChanges();
    const templateRef = mockFixture.componentInstance.templateRef();

    fixture = TestBed.createComponent(TabPanelComponent);
    component = fixture.componentInstance;
    component.tab = {
      ...mockTab,
      content: templateRef,
    };
    fixture.detectChanges();

    const el = document.querySelector('span[id="tempRef"]');
    expect(el?.innerHTML).toEqual('hello');
  });
});
