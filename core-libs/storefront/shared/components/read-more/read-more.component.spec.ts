import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FeatureStylesService, I18nTestingModule } from '@spartacus/core';
import { ReadMoreComponent } from './read-more.component';
import { By } from '@angular/platform-browser';

describe('ReadMoreComponent', () => {
  let component: ReadMoreComponent;
  let fixture: ComponentFixture<ReadMoreComponent>;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [I18nTestingModule, ReadMoreComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ReadMoreComponent);
    component = fixture.componentInstance;
  });

  function getDisplayedText(): string {
    return Array.from<Node>(fixture.nativeElement.childNodes)
      .filter((node) => node.nodeType === Node.TEXT_NODE)
      .map((node) => node.textContent)
      .join('');
  }

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should display text truncated when collapsed by default', () => {
    const longText =
      'This is a long text that should be truncated by the ReadMoreComponent when collapsed.';
    fixture.componentRef.setInput('text', longText);
    fixture.componentRef.setInput('maxLength', 10);
    fixture.detectChanges();

    // exclude the Read More button label, rendered because the text exceeds maxLength
    const displayedText = getDisplayedText();

    expect(displayedText.trim()).toBe(
      longText.slice(0, component.maxLength()).trim()
    );
  });

  it('should display full text when expanded', () => {
    const longText =
      'This is a long text that should be truncated by the ReadMoreComponent when collapsed.';
    fixture.componentRef.setInput('text', longText);
    fixture.componentRef.setInput('maxLength', 10);
    component.isCollapsed = false; // Manually setting to test expanded state
    fixture.detectChanges();

    // exclude the Read More button label, rendered because the text exceeds maxLength
    const displayedText = getDisplayedText();

    expect(displayedText.trim()).toBe(longText.trim());
  });

  it('should toggle isCollapsed when button is clicked', () => {
    const longText =
      'This is a long text that exceeds the maximum length threshold.';
    fixture.componentRef.setInput('text', longText);
    fixture.componentRef.setInput('maxLength', 10);
    component.showReadMore = true;
    fixture.detectChanges();

    expect(component.isCollapsed).toBe(true);

    const button = fixture.debugElement.query(By.css('button.btn-link'));
    button.triggerEventHandler('click', null);
    fixture.detectChanges();

    expect(component.isCollapsed).toBe(false);

    button.triggerEventHandler('click', null);
    fixture.detectChanges();

    expect(component.isCollapsed).toBe(true);
  });

  it('should not show read more button if text is less than max length', () => {
    const shortText = 'Short text';
    fixture.componentRef.setInput('text', shortText);
    fixture.componentRef.setInput('maxLength', 10);
    fixture.detectChanges();

    const button = fixture.debugElement.query(By.css('button.btn-link'));
    expect(button).toBeNull();
  });

  it('should show read more button if text is greater than max length', () => {
    const longText =
      'This is a long text that exceeds the maximum length threshold.';
    fixture.componentRef.setInput('text', longText);
    fixture.componentRef.setInput('maxLength', 10);
    component.showReadMore = true;
    fixture.detectChanges();

    const button = fixture.debugElement.query(By.css('button.btn-link'));
    expect(button).not.toBeNull();
  });
});

class MockFeatureStylesService {
  registerUsage = vi.fn();
  unregisterUsage = vi.fn();
}

describe('ReadMoreComponent feature toggle registration', () => {
  let featureStylesService: FeatureStylesService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [I18nTestingModule, ReadMoreComponent],
      providers: [
        { provide: FeatureStylesService, useClass: MockFeatureStylesService },
      ],
    }).compileComponents();
    featureStylesService = TestBed.inject(FeatureStylesService);
    vi.spyOn(featureStylesService, 'registerUsage');
  });

  it('should register useFeatureStyles for a11yHighContrastFix', () => {
    TestBed.createComponent(ReadMoreComponent);
    expect(featureStylesService.registerUsage).toHaveBeenCalledWith(
      'a11yHighContrastFix'
    );
  });
});
