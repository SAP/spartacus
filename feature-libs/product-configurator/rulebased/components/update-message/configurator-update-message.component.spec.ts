import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterState } from '@angular/router';
import { NgSelectModule } from '@ng-select/ng-select';
import {
  CxDatePipe,
  I18nTestingModule,
  RoutingService,
  TranslatePipe,
} from '@spartacus/core';
import {
  MockFeatureTogglesController,
  provideMockFeatureToggles,
} from 'core-libs/core/src/features-config/feature-toggles/testing';
import {
  CommonConfigurator,
  CommonConfiguratorUtilsService,
} from '@spartacus/product-configurator/common';
import { SpinnerComponent } from '@spartacus/storefront';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { ConfiguratorCommonsService } from '../../core/facade/configurator-commons.service';
import * as ConfigurationTestData from '../../testing/configurator-test-data';
import { ConfiguratorMessageConfig } from '../config/configurator-message.config';
import { ConfiguratorUpdateMessageComponent } from './configurator-update-message.component';

let routerStateObservable: any = null;
class MockRoutingService {
  getRouterState(): Observable<RouterState> {
    return routerStateObservable;
  }
}

const owner: CommonConfigurator.Owner =
  ConfigurationTestData.productConfiguration.owner;

const hasPendingChangesSubject = new BehaviorSubject<boolean>(false);
let waitingTime: number | undefined = 1000;
let hideWaitingTime: number | undefined;

class MockConfiguratorCommonsService {
  hasPendingChanges(): Observable<boolean> {
    return hasPendingChangesSubject.asObservable();
  }
}

class MockMessageConfig {
  get productConfigurator() {
    return {
      updateConfigurationMessage: {
        waitingTime: waitingTime,
        hideWaitingTime: hideWaitingTime,
      },
    };
  }
}
@Component({
  selector: 'cx-spinner',
  template: '',
  imports: [I18nTestingModule, ReactiveFormsModule, NgSelectModule],
})
class MockCxSpinnerComponent {}

let intersectionCallback: IntersectionObserverCallback | undefined;
let intersectionObserverDisconnectSpy = vi.fn();

class MockIntersectionObserver implements IntersectionObserver {
  readonly root: Element | Document | null = null;
  readonly rootMargin = '';
  readonly thresholds: ReadonlyArray<number> = [0];

  constructor(callback: IntersectionObserverCallback) {
    intersectionCallback = callback;
  }

  observe(): void {}
  unobserve(): void {}
  disconnect(): void {
    intersectionObserverDisconnectSpy();
  }
  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
}

describe('ConfiguratorUpdateMessageComponent', () => {
  let component: ConfiguratorUpdateMessageComponent;
  let configuratorUtils: CommonConfiguratorUtilsService;
  let fixture: ComponentFixture<ConfiguratorUpdateMessageComponent>;
  let htmlElem: HTMLElement;
  let featureToggles: MockFeatureTogglesController;

  beforeEach(async () => {
    routerStateObservable = of(ConfigurationTestData.mockRouterState);
    TestBed.configureTestingModule({
      imports: [
        ReactiveFormsModule,
        NgSelectModule,
        ConfiguratorUpdateMessageComponent,
      ],
      providers: [
        {
          provide: RoutingService,
          useClass: MockRoutingService,
        },
        {
          provide: ConfiguratorMessageConfig,
          useClass: MockMessageConfig,
        },
        {
          provide: ConfiguratorCommonsService,
          useClass: MockConfiguratorCommonsService,
        },
        provideMockFeatureToggles({ productConfiguratorUpdateMsg: true }),
      ],
    }).overrideComponent(ConfiguratorUpdateMessageComponent, {
      remove: {
        imports: [TranslatePipe, CxDatePipe, SpinnerComponent],
      },
      add: {
        imports: [I18nTestingModule, MockCxSpinnerComponent],
      },
    });
  });
  beforeEach(() => {
    featureToggles = TestBed.inject(MockFeatureTogglesController);
    featureToggles.set('productConfiguratorUpdateMsg', true);
    intersectionCallback = undefined;
    intersectionObserverDisconnectSpy = vi.fn();
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
    const header = document.createElement('header');
    header.id = 'cx-header';
    document.body.appendChild(header);

    hasPendingChangesSubject.next(false);
    waitingTime = 1000;
    hideWaitingTime = undefined;
    fixture = TestBed.createComponent(ConfiguratorUpdateMessageComponent);
    htmlElem = fixture.nativeElement;
    component = fixture.componentInstance;
    configuratorUtils = TestBed.inject(CommonConfiguratorUtilsService);
    configuratorUtils.setOwnerKey(owner);
  });

  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
    document.getElementById('cx-header')?.remove();
    vi.unstubAllGlobals();
  });

  it('should create component', () => {
    expect(component).toBeDefined();
  });

  it('should not show update banner if pending changes is false', async () => {
    fixture.detectChanges();
    await vi.advanceTimersByTimeAsync(2000);
    fixture.detectChanges();

    expect(htmlElem.querySelectorAll('div.cx-update-msg.visible').length).toBe(
      0
    );
  });

  it('should show update banner after delay time if pending changes is true', async () => {
    expect(htmlElem.querySelectorAll('div.cx-update-msg.visible').length).toBe(
      0
    );
    hasPendingChangesSubject.next(true);
    fixture.detectChanges();

    await vi.advanceTimersByTimeAsync(2000);

    fixture.detectChanges();
    expect(htmlElem.querySelectorAll('div.cx-update-msg.visible').length).toBe(
      1
    );
    expect(htmlElem.querySelectorAll('div').length).toBe(2);
  });

  it('should show update banner after default delay time if pending changes is true and no delay time configured', async () => {
    waitingTime = undefined;
    expect(htmlElem.querySelectorAll('div.cx-update-msg.visible').length).toBe(
      0
    );
    hasPendingChangesSubject.next(true);
    fixture.detectChanges();

    await vi.advanceTimersByTimeAsync(2000);

    fixture.detectChanges();
    expect(htmlElem.querySelectorAll('div.cx-update-msg.visible').length).toBe(
      1
    );
  });

  it('should not show update banner if pending changes is true but delay time not reached', async () => {
    expect(htmlElem.querySelectorAll('div.cx-update-msg.visible').length).toBe(
      0
    );
    hasPendingChangesSubject.next(true);
    fixture.detectChanges();

    await vi.advanceTimersByTimeAsync(500);

    fixture.detectChanges();
    expect(htmlElem.querySelectorAll('div.cx-update-msg.visible').length).toBe(
      0
    );
    await vi.advanceTimersByTimeAsync(1000);
  });

  it('should hide update banner after hide delay when pending changes become false', async () => {
    hasPendingChangesSubject.next(true);
    fixture.detectChanges();
    await vi.advanceTimersByTimeAsync(1000);
    fixture.detectChanges();
    expect(htmlElem.querySelectorAll('div.cx-update-msg.visible').length).toBe(
      1
    );

    hasPendingChangesSubject.next(false);
    fixture.detectChanges();
    expect(htmlElem.querySelectorAll('div.cx-update-msg.visible').length).toBe(
      1
    );

    await vi.advanceTimersByTimeAsync(999);
    fixture.detectChanges();
    expect(htmlElem.querySelectorAll('div.cx-update-msg.visible').length).toBe(
      1
    );

    await vi.advanceTimersByTimeAsync(1);
    fixture.detectChanges();
    expect(htmlElem.querySelectorAll('div.cx-update-msg.visible').length).toBe(
      0
    );
  });

  it('should not observe the header when productConfiguratorUpdateMsg is disabled', () => {
    featureToggles.set('productConfiguratorUpdateMsg', false);
    fixture.detectChanges();
    expect(intersectionCallback).toBeUndefined();
  });

  it('should not observe the header when it is missing from the document', () => {
    document.getElementById('cx-header')?.remove();
    fixture.detectChanges();
    expect(intersectionCallback).toBeUndefined();
  });

  it('should not observe the header when IntersectionObserver is unavailable', () => {
    vi.stubGlobal('IntersectionObserver', undefined);
    fixture.detectChanges();
    expect(intersectionCallback).toBeUndefined();
  });

  it('should disconnect the header observer on destroy', () => {
    fixture.detectChanges();
    component.ngOnDestroy();
    expect(intersectionObserverDisconnectSpy).toHaveBeenCalledTimes(1);
  });

  it('should pin update banner when storefront header leaves the viewport', () => {
    fixture.detectChanges();
    expect(intersectionCallback).toBeDefined();

    intersectionCallback?.(
      [{ isIntersecting: true } as IntersectionObserverEntry],
      {} as IntersectionObserver
    );
    fixture.detectChanges();
    expect(
      htmlElem.querySelectorAll('div.cx-update-msg.cx-pin-to-viewport').length
    ).toBe(0);

    intersectionCallback?.(
      [{ isIntersecting: false } as IntersectionObserverEntry],
      {} as IntersectionObserver
    );
    fixture.detectChanges();
    expect(
      htmlElem.querySelectorAll('div.cx-update-msg.cx-pin-to-viewport').length
    ).toBe(1);
  });

  it('should use hideWaitingTime when configured', async () => {
    hideWaitingTime = 500;
    hasPendingChangesSubject.next(true);
    fixture.detectChanges();
    await vi.advanceTimersByTimeAsync(1000);
    fixture.detectChanges();

    hasPendingChangesSubject.next(false);
    fixture.detectChanges();

    await vi.advanceTimersByTimeAsync(499);
    fixture.detectChanges();
    expect(htmlElem.querySelectorAll('div.cx-update-msg.visible').length).toBe(
      1
    );

    await vi.advanceTimersByTimeAsync(1);
    fixture.detectChanges();
    expect(htmlElem.querySelectorAll('div.cx-update-msg.visible').length).toBe(
      0
    );
  });
});
