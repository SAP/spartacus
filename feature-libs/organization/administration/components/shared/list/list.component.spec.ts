import { CommonModule } from '@angular/common';
import { Component, DebugElement, output, input } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { NgSelectModule } from '@ng-select/ng-select';
import {
  EntitiesModel,
  FeatureDirective,
  I18nTestingModule,
  TranslatePipe,
  UrlPipe,
} from '@spartacus/core';
import { OrganizationTableType } from '@spartacus/organization/administration/components';
import {
  FocusDirective,
  IconComponent,
  PaginationComponent,
  PopoverModule,
  SplitViewComponent,
  Table,
  TableComponent,
} from '@spartacus/storefront';
import { UrlTestingModule } from 'core-libs/core/src/routing/configurable-routes/url-translation/testing/url-testing.module';
import { IconTestingModule } from 'core-libs/storefront/cms-components/misc/icon/testing/icon-testing.module';
import { KeyboardFocusTestingModule } from 'core-libs/storefront/layout/a11y/keyboard-focus/focus-testing.module';
import { PaginationTestingModule } from 'core-libs/storefront/shared/components/list-navigation/pagination/testing/pagination-testing.module';
import { SplitViewTestingModule } from 'core-libs/storefront/shared/components/split-view/testing/spit-view-testing.module';
import { MockFeatureDirective } from 'core-libs/storefront/shared/test/mock-feature-directive';
import { EMPTY, of } from 'rxjs';
import { ItemService } from '../item.service';
import { ListComponent } from './list.component';
import { ListService } from './list.service';

interface Mock {
  code: string;
}

const mockList: EntitiesModel<Mock> = {
  values: [
    {
      code: 'c1',
    },
    {
      code: 'c2',
    },
  ],
  pagination: {
    totalPages: 1,
    totalResults: 1,
    sort: 'byCode',
    currentPage: 0,
  },
  // structure: { type: 'MockTable' },
};

const mockEmptyList: EntitiesModel<Mock> = {
  values: [],
  pagination: { totalPages: 0 },
};

class MockBaseListService {
  view = vi.fn();
  sort = vi.fn();
  search = vi.fn();
  clearSearch = vi.fn();
  getData() {
    return EMPTY;
  }
  getStructure() {
    return of({});
  }
  key() {
    return 'code';
  }
  hasGhostData() {
    return false;
  }
  isSearchEnabled(): boolean {
    return false;
  }
  getMinSearchCharacters(): number {
    return 3;
  }
  getSearchPlaceholderKey(): string {
    return 'organization.search.placeholder';
  }
  onCreateButtonClick(): void {}
  getCreateButtonType = vi.fn();
  getCreateButtonLabel = vi.fn().mockReturnValue({ key: 'organization.add' });
}

class MockItemService {
  key$ = EMPTY;
  launchDetails = vi.fn();
}

class ActivatedRouteMock {
  constructor(public snapshot: any) {}
}

@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'cx-table',
  template: '',
})
class MockTableComponent {
  readonly data = input(undefined);
  readonly structure = input(undefined);
  readonly currentItem = input(undefined);
  readonly i18nRoot = input(undefined);
  readonly launch = output();
  readonly showHint = input(true);
}

@Component({
  templateUrl: './list.component.html',
  imports: [
    I18nTestingModule,
    UrlTestingModule,
    SplitViewTestingModule,
    PaginationTestingModule,
    IconTestingModule,
    NgSelectModule,
    FormsModule,
    KeyboardFocusTestingModule,
    CommonModule,
    PopoverModule,
  ],
})
class MockListComponent extends ListComponent<Mock> {
  constructor(
    protected baseListService: ListService<Mock>,
    protected organizationItemService: ItemService<Mock>
  ) {
    super();
  }
  viewType = OrganizationTableType.BUDGET;
}

describe('ListComponent', () => {
  let component: MockListComponent;
  let fixture: ComponentFixture<MockListComponent>;
  let service: ListService<Mock>;
  let itemService: ItemService<any>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [CommonModule, NgSelectModule, FormsModule, PopoverModule],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: new ActivatedRouteMock({}),
        },
        {
          provide: ListService,
          useClass: MockBaseListService,
        },
        {
          provide: ItemService,
          useClass: MockItemService,
        },
      ],
    })
      .overrideComponent(MockListComponent, {
        remove: {
          imports: [
            FocusDirective,
            UrlPipe,
            TranslatePipe,
            SplitViewComponent,
            PaginationComponent,
            IconComponent,
            TableComponent,
            FeatureDirective,
            ListComponent,
          ],
        },
        add: {
          imports: [
            KeyboardFocusTestingModule,
            I18nTestingModule,
            UrlTestingModule,
            SplitViewTestingModule,
            PaginationTestingModule,
            IconTestingModule,
            MockListComponent,
            MockTableComponent,
            MockFeatureDirective,
          ],
        },
      })
      .compileComponents();

    service = TestBed.inject(ListService);
    itemService = TestBed.inject(ItemService);
  });

  describe('with table data', () => {
    beforeEach(() => {
      vi.spyOn(service, 'getData').mockReturnValue(of(mockList));
      vi.spyOn(service, 'key');
      fixture = TestBed.createComponent(MockListComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
    });

    it('should create', () => {
      expect(component).toBeTruthy();
    });

    it('should resolve get property', () => {
      expect(service.key).toHaveBeenCalled();
      expect(component.key()).toEqual('code');
    });

    it('should return list count', () => {
      const count = component.getListCount({
        pagination: { totalResults: 5 },
      } as Table);
      expect(count).toEqual(5);
    });

    it('should delegate browsing to service.view', () => {
      component.browse({ currentPage: 3 }, 7);
      expect(service.view).toHaveBeenCalledWith({ currentPage: 3 }, 7);
    });

    it('should delegate launch to service.launch', () => {
      component.launchItem(mockList.values[0]);
      expect(itemService.launchDetails).toHaveBeenCalledWith(
        mockList.values[0]
      );
    });

    it('should delegate sorting to service.sort', () => {
      component.sortCode = 'sortCode';
      component.sort({ sort: 'previousSortCode', currentPage: 3 });
      expect(service.sort).toHaveBeenCalledWith({
        sort: 'sortCode',
        currentPage: 3,
      });
    });

    describe('UI', () => {
      it('should have cx-table element', () => {
        const el = fixture.debugElement.query(By.css('cx-table'));
        expect(el).toBeTruthy();
      });

      it('should have cx-pagination element', () => {
        const el = fixture.debugElement.query(By.css('cx-pagination'));
        expect(el).toBeTruthy();
      });

      it('should not show is-empty message', () => {
        const el = fixture.debugElement.query(By.css('p.is-empty'));
        expect(el).toBeFalsy();
      });
    });
  });

  describe('without table data', () => {
    beforeEach(() => {
      vi.spyOn(service, 'getData').mockReturnValue(of(mockEmptyList));
      fixture = TestBed.createComponent(MockListComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
    });

    it('should not have cx-table element', () => {
      const el = fixture.debugElement.query(By.css('cx-table'));
      expect(el).toBeFalsy();
    });

    it('should show is-empty message', () => {
      const el = fixture.debugElement.query(By.css('p.is-empty'));
      expect(el).toBeTruthy();
    });
  });

  describe('hint', () => {
    beforeEach(() => {
      vi.spyOn(service, 'getData').mockReturnValue(of(mockEmptyList));
      fixture = TestBed.createComponent(MockListComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
    });
    it('should not show hint by default', () => {
      const el = fixture.debugElement.query(
        By.css('cx-popover > .popover-body > p')
      );
      expect(el).toBeFalsy();
    });

    it('should display hint after click info button', () => {
      const infoButton = fixture.debugElement.query(By.css('button cx-icon'))
        .parent?.nativeElement;
      infoButton.click();
      const el = fixture.debugElement.query(
        By.css('cx-popover > .popover-body > p')
      );
      expect(el).toBeTruthy();
      expect(el.nativeElement.textContent?.trim()).toBe('orgBudget.hint');
    });
  });

  describe('onCreateButtonClick', () => {
    beforeEach(() => {
      vi.spyOn(service, 'getData').mockReturnValue(of(mockEmptyList));
      fixture = TestBed.createComponent(MockListComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
    });
    it('should process click of create button', () => {
      vi.spyOn(service, 'onCreateButtonClick');
      component.onCreateButtonClick();
      expect(service.onCreateButtonClick).toHaveBeenCalled();
    });
  });

  describe('Hide/Show a Link/Button with appropriate Label ', () => {
    let el: DebugElement;

    beforeEach(() => {
      vi.spyOn(service, 'getData').mockReturnValue(of(mockEmptyList));
      fixture = TestBed.createComponent(MockListComponent);
      el = fixture.debugElement;
      component = fixture.componentInstance;
    });

    describe('it should show create functionality by default', () => {
      it('it should show Hyperlink with correct label and not Button', () => {
        service.getCreateButtonType = vi.fn().mockReturnValue('LINK');
        service.getCreateButtonLabel = vi.fn().mockReturnValue({
          key: 'organization.add',
        });
        component.createButtonType = service.getCreateButtonType();
        fixture.componentRef.setInput('hideAddButton', false);
        fixture.detectChanges();

        let hlink = el.query(By.css('a.button.primary.create'));
        expect(hlink).toBeTruthy();
        expect(hlink.nativeElement.textContent?.trim()).toBe(
          'organization.add'
        );
        let button = el.query(By.css('button.button.primary.create'));
        expect(button).toBeNull();
      });

      it('it should show Button with correct label and not Hyperlink', () => {
        service.getCreateButtonType = vi.fn().mockReturnValue('BUTTON');
        service.getCreateButtonLabel = vi.fn().mockReturnValue({
          key: 'organization.manageUsers',
        });
        component.createButtonType = service.getCreateButtonType();
        fixture.componentRef.setInput('hideAddButton', false);
        fixture.detectChanges();

        let hlink = el.query(By.css('a.button.primary.create'));
        expect(hlink).toBeNull();
        let button = el.query(By.css('button.button.primary.create'));
        expect(button).toBeTruthy();
        expect(button.nativeElement.textContent?.trim()).toBe(
          'organization.manageUsers'
        );
      });
    });

    describe('it should not show create functionality', () => {
      it('it should not show Hyperlink', () => {
        service.getCreateButtonType = vi.fn().mockReturnValue('LINK');
        fixture.componentRef.setInput('hideAddButton', true);
        component.createButtonType = service.getCreateButtonType();
        fixture.detectChanges();

        let hlink = el.query(By.css('a.button.primary.create'));
        expect(hlink).toBeNull();
        let button = el.query(By.css('button.button.primary.create'));
        expect(button).toBeNull();
      });

      it('it should not show Button', () => {
        service.getCreateButtonType = vi.fn().mockReturnValue('BUTTON');
        component.createButtonType = service.getCreateButtonType();
        fixture.componentRef.setInput('hideAddButton', true);
        fixture.detectChanges();

        let hlink = el.query(By.css('a.button.primary.create'));
        expect(hlink).toBeNull();
        let button = el.query(By.css('button.button.primary.create'));
        expect(button).toBeNull();
      });
    });
  });

  describe('Search functionality', () => {
    beforeEach(() => {
      vi.spyOn(service, 'getData').mockReturnValue(of(mockList));
      fixture = TestBed.createComponent(MockListComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
    });

    describe('isSearchEnabled', () => {
      it('should initialize isSearchEnabled from service', () => {
        // MockBaseListService.isSearchEnabled() returns false by default
        expect(component.isSearchEnabled).toBe(false);
      });

      it('should reflect service isSearchEnabled value', () => {
        vi.spyOn(service, 'isSearchEnabled').mockReturnValue(true);
        const newFixture = TestBed.createComponent(MockListComponent);
        const newComponent = newFixture.componentInstance;
        expect(newComponent.isSearchEnabled).toBe(true);
      });
    });

    describe('onSearchQueryChange()', () => {
      it('should not trigger search when pagination is undefined', () => {
        component.isSearchEnabled = true;
        component.onSearchQueryChange(undefined, 'test');
        // Should not throw and search should not be called immediately (debounced)
        expect(service.search).not.toHaveBeenCalled();
      });

      it('should not trigger search when search is disabled', () => {
        component.isSearchEnabled = false;
        component.onSearchQueryChange({ currentPage: 0 }, 'test');
        expect(service.search).not.toHaveBeenCalled();
      });
    });

    describe('clearSearch()', () => {
      it('should clear searchQuery and call service.clearSearch', () => {
        component.searchQuery = 'test';
        component.clearSearch({ currentPage: 0 });
        expect(component.searchQuery).toBe('');
        expect(service.clearSearch).toHaveBeenCalledWith({ currentPage: 0 });
      });

      it('should not call service.clearSearch when pagination is undefined', () => {
        component.clearSearch(undefined);
        expect(service.clearSearch).not.toHaveBeenCalled();
      });
    });

    describe('UI', () => {
      it('should not show search box when search is disabled', () => {
        component.isSearchEnabled = false;
        fixture.detectChanges();
        const searchWrapper = fixture.debugElement.query(
          By.css('.search-wrapper')
        );
        expect(searchWrapper).toBeFalsy();
      });

      it('should show search box when search is enabled', () => {
        component.isSearchEnabled = true;
        fixture.detectChanges();
        const searchWrapper = fixture.debugElement.query(
          By.css('.search-wrapper')
        );
        expect(searchWrapper).toBeTruthy();
      });
    });
  });
});
