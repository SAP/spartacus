import { AsyncPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject as inject_1,
  signal,
  provideCheckNoChangesConfig,
} from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { getLastValueSync } from '@spartacus/core';
import { BehaviorSubject, Observable, Subject, firstValueFrom, of } from 'rxjs';
import { DeferLoaderService } from '../../layout/loading/defer-loader.service';
import { OutletRefDirective } from './outlet-ref/outlet-ref.directive';
import { OutletDirective } from './outlet.directive';
import { OutletContextData, OutletPosition } from './outlet.model';
import { OutletService } from './outlet.service';

const keptOutlet = 'keptOutlet';
const replacedOutlet = 'replacedOutlet';
class MockDeferLoaderService {
  load(_element: HTMLElement, _options?: any) {
    return of(true);
  }
}

describe('OutletDirective', () => {
  describe('(Non-stacked)', () => {
    @Component({
      template: `
        <ng-template cxOutletRef="${replacedOutlet}">
          <div id="new">replaced</div>
        </ng-template>

        <div id="kept">
          <ng-container *cxOutlet="'${keptOutlet}'">
            <div id="original">whatever</div>
          </ng-container>
        </div>

        <div id="replace">
          <ng-container *cxOutlet="'${replacedOutlet}'">
            <div id="original">whatever</div>
          </ng-container>
        </div>
      `,
      imports: [OutletDirective, OutletRefDirective],
    })
    class MockTemplateComponent {}

    @Component({
      template: `
        <ng-template
          cxOutletRef="before"
          cxOutletPos="${OutletPosition.BEFORE}"
        >
          <div id="new">after</div>
        </ng-template>

        <div id="before">
          <ng-container *cxOutlet="'before'">
            <div id="original">whatever</div>
          </ng-container>
        </div>
      `,
      imports: [OutletDirective, OutletRefDirective],
    })
    class MockOutletBeforeComponent {}

    @Component({
      template: `
        <ng-template cxOutletRef="after" cxOutletPos="${OutletPosition.AFTER}">
          <div id="new">after</div>
        </ng-template>

        <div id="after">
          <ng-container *cxOutlet="'after'">
            <div id="original">whatever</div>
          </ng-container>
        </div>
      `,
      imports: [OutletDirective, OutletRefDirective],
    })
    class MockOutletAfterComponent {}

    beforeEach(async () => {
      TestBed.configureTestingModule({
        imports: [
          MockTemplateComponent,
          MockOutletBeforeComponent,
          MockOutletAfterComponent,
          OutletDirective,
          OutletRefDirective,
        ],
        providers: [
          {
            provide: DeferLoaderService,
            useClass: MockDeferLoaderService,
          },
        ],
      }).compileComponents();
    });

    it('should render the provided template ref', () => {
      const fixture = TestBed.createComponent(MockTemplateComponent);
      fixture.detectChanges();
      const compiled = fixture.debugElement.nativeElement;
      expect(compiled.querySelector('#kept #original')).toBeTruthy();
    });

    it('should replace the outlet', () => {
      const fixture = TestBed.createComponent(MockTemplateComponent);
      fixture.detectChanges();
      const compiled = fixture.debugElement.nativeElement;
      expect(compiled.querySelector('#replace #new')).toBeTruthy();
      expect(compiled.querySelector('#replace #original')).toBeFalsy();
    });

    it('should add before the outlet', () => {
      const fixture = TestBed.createComponent(MockOutletBeforeComponent);
      fixture.detectChanges();
      const compiled = fixture.debugElement.nativeElement;
      expect(compiled.querySelector('#before #original')).toBeTruthy();
      expect(compiled.querySelector('#before #new')).toBeTruthy();
    });

    it('should add after the outlet', () => {
      const fixture = TestBed.createComponent(MockOutletAfterComponent);
      fixture.detectChanges();
      const compiled = fixture.debugElement.nativeElement;
      expect(compiled.querySelector('#after #original')).toBeTruthy();
      expect(compiled.querySelector('#after #new')).toBeTruthy();
    });
  });

  describe('(stacked)', () => {
    @Component({
      template: `
        <ng-template cxOutletRef="replace">
          <div id="first">after</div>
        </ng-template>

        <ng-template cxOutletRef="replace">
          <div id="second">after</div>
        </ng-template>

        <div id="replace">
          <ng-container *cxOutlet="'replace'">
            <div id="original">whatever</div>
          </ng-container>
        </div>
      `,
      imports: [OutletDirective, OutletRefDirective],
    })
    class MockStackedReplaceOutletComponent {}

    @Component({
      template: `
        <ng-template
          cxOutletRef="before"
          cxOutletPos="${OutletPosition.BEFORE}"
        >
          <div id="first">after</div>
        </ng-template>

        <ng-template
          cxOutletRef="before"
          cxOutletPos="${OutletPosition.BEFORE}"
        >
          <div id="second">after</div>
        </ng-template>

        <div id="before">
          <ng-container *cxOutlet="'before'">
            <div id="original">whatever</div>
          </ng-container>
        </div>
      `,
      imports: [OutletDirective, OutletRefDirective],
    })
    class MockStackedBeforeOutletComponent {}

    let compiled: HTMLElement;

    beforeEach(async () => {
      TestBed.configureTestingModule({
        imports: [
          MockStackedReplaceOutletComponent,
          MockStackedBeforeOutletComponent,
          OutletDirective,
          OutletRefDirective,
        ],
        providers: [
          {
            provide: DeferLoaderService,
            useClass: MockDeferLoaderService,
          },
        ],
      }).compileComponents();
    });

    it('should add two templates in outlet', () => {
      const fixture = TestBed.createComponent(
        MockStackedReplaceOutletComponent
      );
      fixture.detectChanges();
      compiled = fixture.debugElement.nativeElement;
      expect(compiled.querySelector('#replace #first')).toBeTruthy();
      expect(compiled.querySelector('#replace #second')).toBeTruthy();
      expect(compiled.querySelector('#replace #original')).toBeFalsy();
    });

    it('should add two templates before the outlet', () => {
      const fixture = TestBed.createComponent(MockStackedBeforeOutletComponent);
      fixture.detectChanges();
      compiled = fixture.debugElement.nativeElement;
      expect(compiled.querySelector('#before #first')).toBeTruthy();
      expect(compiled.querySelector('#before #second')).toBeTruthy();
      expect(compiled.querySelector('#before #original')).toBeTruthy();
    });
  });

  describe('defer loading', () => {
    @Component({
      template: `
        <ng-template cxOutlet="instant">
          <div id="first">instant</div>
        </ng-template>
      `,
      imports: [OutletDirective],
    })
    class MockInstantOutletComponent {}

    @Component({
      template: `
        <ng-template
          cxOutlet="deferred"
          [cxOutletDefer]="{}"
          (loaded)="load($event)"
        >
          <div id="first">deferred</div>
        </ng-template>
      `,
      imports: [OutletDirective],
    })
    class MockDeferredOutletComponent {
      load(_eventValue: boolean) {}
    }

    @Component({
      template: `
        <span>{{ isLoaded }}</span>
        <ng-template
          cxOutlet="deferred"
          [cxOutletDefer]="{}"
          (loaded)="onLoaded($event)"
          >Deferred content</ng-template
        >
      `,
      imports: [OutletDirective],
      changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class BoundLoadingStateComponent {
      isLoaded = true;
      readonly events = new Subject<boolean>();
      onLoaded(value: boolean): void {
        this.isLoaded = value;
        this.events.next(value);
      }
    }

    let deferLoaderService: DeferLoaderService;

    beforeEach(async () => {
      TestBed.configureTestingModule({
        imports: [
          MockInstantOutletComponent,
          MockDeferredOutletComponent,
          BoundLoadingStateComponent,
          OutletDirective,
        ],
        providers: [
          provideCheckNoChangesConfig({ exhaustive: true }),
          {
            provide: DeferLoaderService,
            useClass: MockDeferLoaderService,
          },
        ],
      }).compileComponents();

      deferLoaderService = TestBed.inject(DeferLoaderService);
    });

    it('should use instant loading', () => {
      vi.spyOn(deferLoaderService, 'load');
      const fixture = TestBed.createComponent(MockInstantOutletComponent);
      fixture.detectChanges();
      expect(deferLoaderService.load).not.toHaveBeenCalled();
    });

    it('should use defer loading', () => {
      vi.spyOn(deferLoaderService, 'load');
      const fixture = TestBed.createComponent(MockDeferredOutletComponent);
      fixture.detectChanges();
      expect(deferLoaderService.load).toHaveBeenCalled();
    });

    it('delivers loading events asynchronously without changing checked bindings', async () => {
      const ready = new Subject<boolean>();
      vi.spyOn(deferLoaderService, 'load').mockReturnValue(ready);
      const fixture = TestBed.createComponent(BoundLoadingStateComponent);
      const loading = firstValueFrom(fixture.componentInstance.events);
      expect(() => fixture.detectChanges()).not.toThrow();
      expect(fixture.componentInstance.isLoaded).toBe(true);
      expect(await loading).toBe(false);
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector('span').textContent).toBe(
        'false'
      );
      const loaded = firstValueFrom(fixture.componentInstance.events);
      ready.next(true);
      expect(fixture.componentInstance.isLoaded).toBe(false);
      expect(await loaded).toBe(true);
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector('span').textContent).toBe(
        'true'
      );
    });
  });

  describe('on outlet name change', () => {
    @Component({
      template: `
        <ng-template cxOutletRef="A">A</ng-template>
        <ng-template cxOutletRef="B">B</ng-template>
        <ng-container *cxOutlet="outletName()" />
      `,
      imports: [OutletDirective, OutletRefDirective],
    })
    class HostComponent {
      outletName = signal('A');
    }

    let hostFixture: ComponentFixture<HostComponent>;

    beforeEach(async () => {
      TestBed.configureTestingModule({
        imports: [HostComponent, OutletDirective, OutletRefDirective],
        providers: [
          {
            provide: DeferLoaderService,
            useClass: MockDeferLoaderService,
          },
        ],
      }).compileComponents();

      hostFixture = TestBed.createComponent(HostComponent);
    });

    function getContent(fixture: ComponentFixture<any>): string {
      return fixture.debugElement.nativeElement.textContent;
    }

    it('should render template for new outlet name', () => {
      hostFixture.detectChanges();
      expect(getContent(hostFixture)).toContain('A');

      hostFixture.componentInstance.outletName.set('B');
      hostFixture.detectChanges(false);

      expect(getContent(hostFixture)).toContain('B');
    });
  });

  describe('Component in outlet', () => {
    let mockContextSubject$: BehaviorSubject<string>;

    @Component({
      template: `
        <div id="kept">
          <ng-template
            [cxOutlet]="'${keptOutlet}'"
            [cxOutletContext]="mockContext$ | async"
          >
            <div id="original">whatever</div>
          </ng-template>
        </div>
      `,
      imports: [OutletDirective, AsyncPipe],
    })
    class MockTemplateComponent {
      mockContext$ = inject_1<Observable<string>>('mockContext' as any);
    }

    @Component({
      template: ` <div id="component">TestData</div> `,
      selector: 'cx-test-component',
    })
    class MockOutletComponent {
      outlet = inject_1(OutletContextData);
    }

    beforeEach(async () => {
      mockContextSubject$ = new BehaviorSubject('fakeContext');

      TestBed.configureTestingModule({
        imports: [
          MockTemplateComponent,
          MockOutletComponent,
          OutletDirective,
          OutletRefDirective,
        ],
        providers: [
          {
            provide: DeferLoaderService,
            useClass: MockDeferLoaderService,
          },
          {
            provide: 'mockContext',
            useValue: mockContextSubject$,
          },
        ],
      }).compileComponents();
    });

    it('should render component', () => {
      const outletService = TestBed.inject(OutletService);
      outletService.add(keptOutlet, MockOutletComponent);
      const fixture = TestBed.createComponent(MockTemplateComponent);
      fixture.detectChanges();
      const compiled = fixture.debugElement.nativeElement;
      expect(compiled.querySelector('#kept #original')).toBeFalsy();
      expect(compiled.querySelector('#kept #component')).toBeTruthy();
    });

    it('should render component BEFORE', () => {
      const outletService = TestBed.inject(OutletService);
      outletService.add(keptOutlet, MockOutletComponent, OutletPosition.BEFORE);
      const fixture = TestBed.createComponent(MockTemplateComponent);
      fixture.detectChanges();
      const compiled = fixture.debugElement.nativeElement;
      expect(compiled.querySelector('#kept #original')).toBeTruthy();
      expect(compiled.querySelector('#kept #component')).toBeTruthy();
      expect(
        compiled.querySelector('cx-test-component ~ #original')
      ).toBeTruthy();
    });

    it('should render component AFTER', () => {
      const outletService = TestBed.inject(OutletService);
      outletService.add(keptOutlet, MockOutletComponent, OutletPosition.AFTER);
      const fixture = TestBed.createComponent(MockTemplateComponent);
      fixture.detectChanges();
      const compiled = fixture.debugElement.nativeElement;
      expect(compiled.querySelector('#kept #original')).toBeTruthy();
      expect(compiled.querySelector('#kept #component')).toBeTruthy();
      expect(
        compiled.querySelector('#original ~ cx-test-component')
      ).toBeTruthy();
    });

    it('should inject OutletContextData into component', () => {
      const outletService = TestBed.inject(OutletService);
      outletService.add(keptOutlet, MockOutletComponent);
      const fixture = TestBed.createComponent(MockTemplateComponent);
      fixture.detectChanges();
      const testComponent = fixture.debugElement.query(
        By.css('cx-test-component')
      );
      const outletData: OutletContextData =
        testComponent.componentInstance.outlet;

      expect(outletData.reference).toEqual(keptOutlet);
      expect(getLastValueSync(outletData.context$)).toEqual('fakeContext');
      expect(outletData.position).toEqual(OutletPosition.REPLACE);
    });

    it('should emit new context to OutletContextData.context$ observable', () => {
      const outletService = TestBed.inject(OutletService);
      outletService.add(keptOutlet, MockOutletComponent);
      const fixture = TestBed.createComponent(MockTemplateComponent);
      fixture.detectChanges();
      const testComponent = fixture.debugElement.query(
        By.css('cx-test-component')
      );
      const outletData: OutletContextData =
        testComponent.componentInstance.outlet;

      expect(getLastValueSync(outletData.context$)).toEqual('fakeContext');
      mockContextSubject$.next('newFakeContext');
      fixture.detectChanges();
      expect(getLastValueSync(outletData.context$)).toEqual('newFakeContext');
    });
  });

  describe('after component or view created', () => {
    @Component({
      template: `
        <ng-template
          [cxOutlet]="'${keptOutlet}'"
          [(cxComponentRef)]="innerCompRef"
        />
      `,
      imports: [OutletDirective],
      changeDetection: ChangeDetectionStrategy.OnPush,
    })
    class MockTestOutletComponent {
      innerCompRef: any;
    }

    @Component({
      template: ` <div id="component">TestData</div> `,
      selector: 'cx-test-component',
    })
    class MockOutletComponent {}

    beforeEach(async () => {
      TestBed.configureTestingModule({
        imports: [
          MockTestOutletComponent,
          OutletDirective,
          MockOutletComponent,
        ],
        providers: [
          {
            provide: DeferLoaderService,
            useClass: MockDeferLoaderService,
          },
        ],
      }).compileComponents();
    });

    describe('with angular component', () => {
      it('should be able to get componentRef or viewRef', () => {
        const outletService = TestBed.inject(OutletService);
        outletService.add(keptOutlet, MockOutletComponent);

        const fixture = TestBed.createComponent(MockTestOutletComponent);
        fixture.detectChanges();

        const component = fixture.componentInstance;
        expect(component.innerCompRef).not.toBeUndefined();
      });
    });
  });
});
