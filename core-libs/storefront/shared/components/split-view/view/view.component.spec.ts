import { ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GlobalMessageService, GlobalMessageType } from '@spartacus/core';
import { EMPTY, of } from 'rxjs';
import { SplitViewService } from '../split-view.service';
import { ViewComponent } from './view.component';

class MockSplitViewService {
  nextPosition = 0;

  getActiveView() {
    return of(0);
  }

  generateNextPosition() {
    return 0;
  }
  visibleViewCount() {
    return of(5);
  }
  add() {}
  remove() {}
  toggle() {}

  getViewState() {
    return EMPTY;
  }
}

class MockGlobalMessageService {
  add() {}
}

describe('ViewComponent', () => {
  let component: ViewComponent;
  let fixture: ComponentFixture<ViewComponent>;
  let service: SplitViewService;
  let globalMessageService: GlobalMessageService;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [ViewComponent],
      providers: [
        { provide: SplitViewService, useClass: MockSplitViewService },
        { provide: GlobalMessageService, useClass: MockGlobalMessageService },
      ],
    })
      .overrideComponent(ViewComponent, {
        set: {
          changeDetection: ChangeDetectionStrategy.Default,
        },
      })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewComponent);
    component = fixture.componentInstance;
    service = TestBed.inject(SplitViewService);
    globalMessageService = TestBed.inject(GlobalMessageService);

    vi.spyOn(service, 'add').mockImplementation(() => {});
    vi.spyOn(service, 'remove').mockImplementation(() => {});
    vi.spyOn(service, 'toggle').mockImplementation(() => {});
    vi.spyOn(globalMessageService, 'add').mockImplementation(() => {});
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('add()', () => {
    it('should add view with position 0', () => {
      component.ngOnInit();
      expect(service.add).toHaveBeenCalledWith(0, {});
    });

    it('should add view with position 3', () => {
      fixture.componentRef.setInput('position', '3');
      component.ngOnInit();
      expect(service.add).toHaveBeenCalledWith(3, {});
    });
  });

  describe('remove()', () => {
    it('should remove view with position 0', () => {
      component.ngOnDestroy();
      expect(service.remove).toHaveBeenCalledWith(0);
    });

    it('should remove view with position 0', () => {
      fixture.componentRef.setInput('position', '3');
      component.ngOnInit();
      component.ngOnDestroy();
      expect(service.remove).toHaveBeenCalledWith(3);
    });
  });

  describe('toggle()', () => {
    it('should delegate toggle the view', () => {
      component.toggle();
      expect(service.toggle).toHaveBeenCalledWith(0, undefined);
    });

    it('should toggle view based on hidden state', () => {
      fixture.componentRef.setInput('position', '5');
      component.hidden = true;
      expect(service.toggle).toHaveBeenCalledWith(5, true);
    });

    it('should force show', () => {
      fixture.componentRef.setInput('position', '0');
      component.toggle(false);
      expect(service.toggle).toHaveBeenCalledWith(0, false);
    });

    it('should force hide', () => {
      fixture.componentRef.setInput('position', '0');
      component.toggle(true);
      expect(service.toggle).toHaveBeenCalledWith(0, true);
    });
  });

  describe('position', () => {
    it('should set position attribute to 0', () => {
      component.ngOnInit();
      fixture.detectChanges();
      const el: HTMLElement = fixture.debugElement.nativeElement;
      expect(el.getAttribute('position')).toEqual('0');
    });

    it('should set position attribute to given position', () => {
      fixture.componentRef.setInput('position', '5');
      component.ngOnInit();
      fixture.detectChanges();
      const el: HTMLElement = fixture.debugElement.nativeElement;
      expect(el.getAttribute('position')).toEqual('5');
    });
  });

  describe('showAssistiveMessage', () => {
    it('should show assistive message on active view change', () => {
      fixture.componentRef.setInput('viewTitle', 'test title');
      fixture.componentRef.setInput('position', '0');
      component.ngOnInit();

      expect(globalMessageService.add).toHaveBeenCalledWith(
        component.viewTitle(),
        GlobalMessageType.MSG_TYPE_ASSISTIVE,
        500
      );
    });
  });
});
