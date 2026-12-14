import { Component, DebugElement, Directive, input } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import {
  CxDatePipe,
  FeatureDirective,
  GlobalMessageType,
  MockDatePipe,
  MockTranslatePipe,
  TranslatePipe,
} from '@spartacus/core';
import {
  AtMessageDirective,
  ICON_TYPE,
  IconComponent,
} from '@spartacus/storefront';
import { MockFeatureDirective } from '@spartacus/storefront/testing/mock-feature-directive';
import { MessageComponent } from './message.component';

@Component({
  template: `<cx-message>Test</cx-message>`,
})
class TestHostComponent {}

const mockCssClassForMessage: Record<string, boolean> = {
  'cx-message-success': true,
  'cx-message-info': false,
  'cx-message-warning': false,
  'cx-message-danger': false,
};

@Component({
  selector: 'cx-icon',
  template: '',
})
class MockCxIconComponent {
  readonly type = input<ICON_TYPE>();
}

@Directive({ selector: '[cxAtMessage]' })
class MockAtMessageDirective {
  readonly cxAtMessage = input<string | string[]>();
}

describe('MessageComponent', () => {
  let component: MessageComponent;
  let fixture: ComponentFixture<MessageComponent>;
  let el: DebugElement;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [MessageComponent],
    })
      .overrideComponent(MessageComponent, {
        remove: {
          imports: [
            TranslatePipe,
            CxDatePipe,
            IconComponent,
            AtMessageDirective,
            FeatureDirective,
          ],
        },
        add: {
          imports: [
            MockTranslatePipe,
            MockDatePipe,
            MockCxIconComponent,
            MockAtMessageDirective,
            MockFeatureDirective,
          ],
        },
      })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MessageComponent);
    component = fixture.componentInstance;
    el = fixture.debugElement;
  });

  it('should create message component', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should return proper css class base on type from input', () => {
    fixture.componentRef.setInput(
      'type',
      GlobalMessageType.MSG_TYPE_CONFIRMATION
    );
    fixture.detectChanges();

    expect(component.getCssClassesForMessage).toEqual(mockCssClassForMessage);
  });

  it('should replace status classes while retaining the base message class', () => {
    fixture.componentRef.setInput(
      'type',
      GlobalMessageType.MSG_TYPE_CONFIRMATION
    );
    fixture.detectChanges();
    let classes = el.query(By.css('.cx-message')).nativeElement.classList;
    expect(classes).toContain('cx-message-success');
    expect(classes).not.toContain('cx-message-danger');

    fixture.componentRef.setInput('type', GlobalMessageType.MSG_TYPE_ERROR);
    fixture.detectChanges();
    classes = el.query(By.css('.cx-message')).nativeElement.classList;
    expect(classes).toContain('cx-message');
    expect(classes).toContain('cx-message-danger');
    expect(classes).not.toContain('cx-message-success');
  });

  it('should return proper icon type base on type from input', () => {
    fixture.componentRef.setInput(
      'type',
      GlobalMessageType.MSG_TYPE_CONFIRMATION
    );
    fixture.detectChanges();

    expect(component.getIconType).toEqual(ICON_TYPE.SUCCESS);
  });

  it('should show <ng-content> content', () => {
    const testFixture = TestBed.createComponent(TestHostComponent);
    testFixture.detectChanges();
    const element = testFixture.debugElement.query(
      By.css('cx-message')
    ).nativeElement;
    expect(element.textContent).toEqual('Test');
  });

  it('should show close button and trigger close action', () => {
    fixture.detectChanges();
    vi.spyOn(component.closeMessage, 'emit');

    const button = el.query(By.css('.cx-message .close')).nativeElement;
    button.click();

    expect(button).toBeTruthy();
    expect(component.closeMessage.emit).toHaveBeenCalled();
  });

  it('should show message component with text in header', () => {
    fixture.componentRef.setInput('text', 'Test');
    fixture.detectChanges();

    const text = el.query(
      By.css('.cx-message .cx-message-header .cx-message-text')
    ).nativeElement;

    expect(text.textContent).toEqual(' Test ');
  });

  it('should show action button and trigger button action', () => {
    vi.spyOn(component.buttonAction, 'emit');
    component.actionButtonText = 'Test';
    fixture.detectChanges();

    const button = el.query(
      By.css('.cx-message .cx-action-link')
    ).nativeElement;
    button.click();

    expect(button.textContent).toEqual(' Test ');
    expect(button).toBeTruthy();
    expect(component.buttonAction.emit).toHaveBeenCalled();
  });

  it('should focus on messageContainer after a message with an accordion renders', () => {
    fixture.detectChanges();
    const focusSpy = vi.spyOn(
      component.messageContainer().nativeElement,
      'focus'
    );
    component.accordionText = 'Test';

    component.ngAfterViewInit();

    expect(focusSpy).toHaveBeenCalled();
  });

  it('should focus on messageContainer after a message with a button renders', () => {
    fixture.detectChanges();
    const focusSpy = vi.spyOn(
      component.messageContainer().nativeElement,
      'focus'
    );
    component.actionButtonText = 'Test';

    component.ngAfterViewInit();

    expect(focusSpy).toHaveBeenCalled();
  });
});
