import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import {
  FeatureToggles,
  FeaturesConfig,
  FeaturesConfigModule,
  provideFeatureToggles,
} from '@spartacus/core';

@Component({
  selector: 'cx-test-cmp',
  template: '',
  imports: [FeaturesConfigModule],
})
class TestComponent {}

function createTestComponent(
  template: string
): ComponentFixture<TestComponent> {
  return TestBed.overrideComponent(TestComponent, {
    set: { template: template },
  }).createComponent(TestComponent);
}

describe('cxFeature directive', () => {
  let fixture: ComponentFixture<any>;

  afterEach(() => {
    fixture = null as any;
  });

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [FeaturesConfigModule, TestComponent],
      providers: [
        provideFeatureToggles({
          testFeature: true,
          disabledFeature: false,
        } as FeatureToggles),
      ],
    });
  });

  it('should show components for enabled feature toggle', () => {
    const template = `<span *cxFeature="'testFeature'">hello</span>`;
    fixture = createTestComponent(template);
    fixture.detectChanges();
    expect(fixture.debugElement.queryAll(By.css('span')).length).toEqual(1);
    expect(fixture.nativeElement.textContent).toEqual('hello');
  });

  it('should hide components for not enabled feature toggle', () => {
    const template = `<span *cxFeature="'disabledFeature'">hello</span>`;
    fixture = createTestComponent(template);
    fixture.detectChanges();
    expect(fixture.debugElement.queryAll(By.css('span')).length).toEqual(0);
    expect(fixture.nativeElement.textContent).toEqual('');
  });

  it('should show components when a negated feature toggle is disabled', () => {
    const template = `<span *cxFeature="'!disabledFeature'">hello</span>`;
    fixture = createTestComponent(template);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toEqual('hello');
  });

  it('should hide components when a negated feature toggle is enabled', () => {
    const template = `<span *cxFeature="'!testFeature'">hello</span>`;
    fixture = createTestComponent(template);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toEqual('');
  });
});

describe('cxFeature directive for keys outside FeatureToggles', () => {
  function render(template: string, features?: FeaturesConfig['features']) {
    TestBed.configureTestingModule({
      imports: [FeaturesConfigModule, TestComponent],
      providers: [{ provide: FeaturesConfig, useValue: { features } }],
    });
    const fixture = createTestComponent(template);
    fixture.detectChanges();
    return fixture.nativeElement.textContent;
  }

  it('should read the value from FeaturesConfig', () => {
    expect(
      render(`<span *cxFeature="'consignmentTracking'">hello</span>`, {
        consignmentTracking: true,
      })
    ).toEqual('hello');
  });

  it('should treat a missing value as disabled, also without a features object', () => {
    expect(
      render(`<span *cxFeature="'consignmentTracking'">hello</span>`)
    ).toEqual('');
    TestBed.resetTestingModule();
    expect(
      render(`<span *cxFeature="'!consignmentTracking'">hello</span>`)
    ).toEqual('hello');
  });
});
