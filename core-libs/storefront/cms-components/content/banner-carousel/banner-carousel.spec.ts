import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  CmsBannerCarouselComponent,
  CmsBannerCarouselEffect,
  CmsComponent,
  CmsService,
  ConfigInitializerService,
  ContentSlotComponentData,
} from '@spartacus/core';
import { By } from '@angular/platform-browser';
import { of } from 'rxjs';
import {
  CmsComponentData,
  ComponentWrapperDirective,
} from '../../../cms-structure/index';
import { CarouselComponent } from '../../../shared/components/carousel/carousel.component';
import { CarouselService } from '../../../shared/components/carousel/carousel.service';
import { IconComponent } from '../../misc';
import { BannerCarouselComponent } from './banner-carousel.component';

const componentData: CmsBannerCarouselComponent = {
  uid: 'SiteLogoComponent',
  typeCode: 'SimpleBannerCarouselComponent',
  name: 'Site Logo Component',
  banners: 'Test Banner',
  effect: CmsBannerCarouselEffect.CURTAIN,
};

const MockCmsComponentData = <CmsComponentData<CmsComponent>>{
  data$: of(componentData),
  uid: 'test',
};

class MockCmsService {}

describe('CreateComponent', () => {
  let bannerCarouselComponent: BannerCarouselComponent;
  let fixture: ComponentFixture<BannerCarouselComponent>;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [
        BannerCarouselComponent,
        CarouselComponent,
        ComponentWrapperDirective,
        IconComponent,
      ],
      providers: [
        { provide: CmsComponentData, useValue: MockCmsComponentData },
        { provide: CmsService, useClass: MockCmsService },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BannerCarouselComponent);
    bannerCarouselComponent = fixture.componentInstance;
  });

  it('should create', () => {
    expect(bannerCarouselComponent).toBeTruthy();
  });

  it('should get items', () => {
    expect(bannerCarouselComponent.getItems()).toBeTruthy();
  });
});

describe('BannerCarouselComponent - nested cxComponentWrapper', () => {
  let fixture: ComponentFixture<BannerCarouselComponent>;

  const mockBannerItem: ContentSlotComponentData = {
    typeCode: 'SimpleBannerComponent',
    uid: 'banner1',
  };

  class MockCarouselService implements Partial<CarouselService> {
    getItemsPerSlide() {
      return of(1);
    }
  }

  class MockCmsServiceWithData implements Partial<CmsService> {
    getComponentData() {
      return of(mockBannerItem);
    }
  }

  class MockConfigInitializerService
    implements Partial<ConfigInitializerService>
  {
    getStable = () => of({});
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BannerCarouselComponent, CarouselComponent, ComponentWrapperDirective],
      providers: [
        { provide: CmsComponentData, useValue: MockCmsComponentData },
        { provide: CmsService, useClass: MockCmsServiceWithData },
        { provide: CarouselService, useClass: MockCarouselService },
        {
          provide: ConfigInitializerService,
          useClass: MockConfigInitializerService,
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(BannerCarouselComponent);
  });

  it('should pass nested: true to cxComponentWrapper for each item', () => {
    fixture.detectChanges();
    const wrapperEls = fixture.debugElement.queryAll(
      By.directive(ComponentWrapperDirective)
    );
    expect(wrapperEls.length).toBeGreaterThan(0);
    wrapperEls.forEach((el) => {
      expect(
        el.injector.get(ComponentWrapperDirective).cxComponentWrapper.nested
      ).toBe(true);
    });
  });
});
