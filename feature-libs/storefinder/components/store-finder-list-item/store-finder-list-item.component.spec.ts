import { CommonModule } from '@angular/common';
import { provideLocationMocks } from '@angular/common/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { FeatureStylesService, I18nTestingModule } from '@spartacus/core';
import { StoreFinderService } from '@spartacus/storefinder/core';
import { OutletModule } from '@spartacus/storefront';
import { EMPTY } from 'rxjs';
import { StoreFinderListItemComponent } from './store-finder-list-item.component';

const weekday = {
  closingTime: {
    formattedHour: '20:00',
    hour: 8,
    minute: 0,
  },
  openingTime: {
    formattedHour: '09:00',
    hour: 9,
    minute: 0,
  },
  closed: false,
};

const name = 'Tokyu Hotel';
const displayName = 'Tokio Cerulean Tower Tokyu Hotel';

const sampleStore: any = {
  name,
  displayName,
  address: {
    country: { isocode: 'JP' },
    line1: 'Sakuragaokacho Shibuya',
    line2: '26-01',
    phone: '+81 5141 3298',
    postalCode: '150-8512',
    town: 'Tokio',
  },
  geoPoint: {
    latitude: 35.656347,
    longitude: 139.69956,
  },
  openingHours: {
    weekDayOpeningList: [
      {
        ...weekday,
        weekDay: 'Mon',
      },
      {
        ...weekday,
        weekDay: 'Tue',
      },
      {
        ...weekday,
        weekDay: 'Wed',
      },
      {
        ...weekday,
        weekDay: 'Thu',
      },
      {
        ...weekday,
        weekDay: 'Fri',
      },
      {
        closingTime: {
          formattedHour: '20:00',
          hour: 8,
          minute: 0,
        },
        openingTime: {
          formattedHour: '10:00',
          hour: 10,
          minute: 0,
        },
        closed: false,
        weekDay: 'Sat',
      },
      {
        closed: true,
        weekDay: 'Sun',
      },
    ],
  },
};

class MockStoreFinderService implements Partial<StoreFinderService> {
  getFindStoresEntities = vi.fn().mockReturnValue(EMPTY);
  getStoresLoading = vi.fn();
  callFindStoresAction = vi.fn();
  getStoreLatitude = vi.fn();
  getStoreLongitude = vi.fn();
  getDirections = vi.fn();
}

describe('StoreFinderListItemComponent', () => {
  let component: StoreFinderListItemComponent;
  let fixture: ComponentFixture<StoreFinderListItemComponent>;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [
        CommonModule,
        ReactiveFormsModule,
        I18nTestingModule,
        RouterModule.forRoot([]),
        OutletModule,
        StoreFinderListItemComponent,
      ],
      providers: [
        provideLocationMocks(),
        { provide: StoreFinderService, useClass: MockStoreFinderService },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(StoreFinderListItemComponent);
    component = fixture.componentInstance;
    component.location = sampleStore;
    fixture.componentRef.setInput('locationIndex', 1);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit item index', () => {
    vi.spyOn(component.storeItemClick, 'emit');
    component.handleStoreItemClick();
    fixture.detectChanges();
    expect(component.storeItemClick.emit).toHaveBeenCalledWith(1);
  });

  it('should prepare proper link', () => {
    fixture.detectChanges();
    const encodedName = name.replace(' ', '%20');
    const link = fixture.debugElement
      .queryAll(By.css('.cx-store-name'))
      .find(
        (el) => el.nativeElement.textContent?.trim() === displayName
      )?.nativeElement;
    expect(link.getAttribute('href')).toEqual(`/${encodedName}`);
  });
});

class MockFeatureStylesService {
  registerUsage = vi.fn();
  unregisterUsage = vi.fn();
}

describe('StoreFinderListItemComponent feature toggle registration', () => {
  let featureStylesService: FeatureStylesService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        CommonModule,
        RouterModule.forRoot([]),
        I18nTestingModule,
        StoreFinderListItemComponent,
      ],
      providers: [
        provideLocationMocks(),
        { provide: StoreFinderService, useClass: MockStoreFinderService },
        { provide: FeatureStylesService, useClass: MockFeatureStylesService },
      ],
    }).compileComponents();
    featureStylesService = TestBed.inject(FeatureStylesService);
    vi.spyOn(featureStylesService, 'registerUsage');
  });

  it('should register useFeatureStyles for a11yHighContrastFix', () => {
    TestBed.createComponent(StoreFinderListItemComponent);
    expect(featureStylesService.registerUsage).toHaveBeenCalledWith(
      'a11yHighContrastFix'
    );
  });
});
