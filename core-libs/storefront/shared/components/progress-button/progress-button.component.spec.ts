import { Component, DebugElement } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { I18nTestingModule } from '@spartacus/core/testing/i18n';
import { ProgressButtonComponent } from './progress-button.component';
import { TranslationService } from '@spartacus/core';
import { of } from 'rxjs';

class MockTranslationService {
  translate() {
    return of('');
  }
}

@Component({
  template: `<cx-progress-button>Test</cx-progress-button>`,
  imports: [I18nTestingModule, ProgressButtonComponent],
})
class TestHostComponent {}

describe('ProgressButtonComponent', () => {
  let component: ProgressButtonComponent;
  let fixture: ComponentFixture<ProgressButtonComponent>;
  let el: DebugElement;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [I18nTestingModule, ProgressButtonComponent, TestHostComponent],
      providers: [
        { provide: TranslationService, useClass: MockTranslationService },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProgressButtonComponent);
    component = fixture.componentInstance;
    el = fixture.debugElement;
  });

  it('should be created', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should display empty button', () => {
    fixture.detectChanges();
    expect(
      el.query(By.css('.cx-progress-button-container .loader-container'))
    ).toBeNull();
  });

  it('should display spinner inside the button', () => {
    fixture.componentRef.setInput('loading', true);
    fixture.detectChanges();

    expect(
      el.query(By.css('.cx-progress-button-container .loader-container'))
    ).toBeTruthy();
  });

  it('should not display spinner inside the disabled button', () => {
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();

    const button = el.query(By.css('.btn-primary')).nativeElement;

    expect(
      el.query(By.css('.cx-progress-button-container .loader-container'))
    ).toBeFalsy();
    expect(button.disabled).toBeTruthy();
  });

  it('should trigger clickEvent on button click', () => {
    fixture.detectChanges();
    vi.spyOn(component.clickEvent, 'emit');

    const button = el.query(By.css('.btn-primary')).nativeElement;
    button.click();

    expect(component.clickEvent.emit).toHaveBeenCalled();
  });

  it('should show <ng-content> content', () => {
    const testFixture = TestBed.createComponent(TestHostComponent);
    testFixture.detectChanges();
    const element = testFixture.debugElement.query(By.css('div')).nativeElement;

    expect(element.textContent).toEqual('Test');
  });

  it('should add additional class', () => {
    fixture.componentRef.setInput('class', 'testClass');
    fixture.detectChanges();

    const button = el.query(By.css('.btn-primary')).nativeElement;
    expect(button.className).toContain('testClass');
  });

  it('should add aria label attribute', () => {
    fixture.componentRef.setInput('ariaLabel', 'testAriaLabel');
    fixture.detectChanges();

    const button = el.query(By.css('.btn-primary')).nativeElement;
    expect(button.ariaLabel).toContain('testAriaLabel');
  });

  describe('should not trigger clickEvent on button click when ', () => {
    beforeEach(() => {
      vi.spyOn(component.clickEvent, 'emit');
    });

    it('button is disabled', () => {
      fixture.componentRef.setInput('disabled', true);
      fixture.detectChanges();

      const button = el.query(By.css('.btn-primary')).nativeElement;
      button.click();

      expect(component.clickEvent.emit).not.toHaveBeenCalled();
    });

    it('component is loading', () => {
      fixture.componentRef.setInput('loading', true);
      fixture.detectChanges();

      const button = el.query(By.css('.btn-primary')).nativeElement;
      button.click();

      expect(component.clickEvent.emit).not.toHaveBeenCalled();
    });
  });
});
