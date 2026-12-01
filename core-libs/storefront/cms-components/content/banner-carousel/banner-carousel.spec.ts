import { Component, Input, TemplateRef } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  CmsBannerCarouselComponent,
  CmsBannerCarouselEffect,
  CmsComponent,
  CmsService,
  ContentSlotComponentData,
  PageContext,
} from '@spartacus/core';
import { cold } from 'jasmine-marbles';
import { defer, firstValueFrom, Observable, of } from 'rxjs';
import { CmsComponentData } from '../../../cms-structure/index';
import { CarouselComponent } from '../../../shared/components/carousel/carousel.component';
import { BannerCarouselComponent } from './banner-carousel.component';

class MockCmsService implements Partial<CmsService> {
  getComponentData<T extends CmsComponent | null>(
    uid: string,
    pageContext?: PageContext
  ): Observable<T> {
    return of({
      uid,
      flexType: pageContext?.type,
    } satisfies ContentSlotComponentData);
  }
}

@Component({
  selector: 'cx-carousel',
})
class MockCarouselComponent implements Partial<CarouselComponent> {
  @Input() items: Observable<any>[];
  @Input() template: TemplateRef<any>;
  @Input() itemWidth: string;
}

describe('BannerCarouselComponent', () => {
  let bannerCarouselComponent: BannerCarouselComponent;
  let fixture: ComponentFixture<BannerCarouselComponent>;
  let mockComponentData: CmsBannerCarouselComponent;
  let cmsService: CmsService;

  beforeEach(async () => {
    mockComponentData = {
      uid: 'SiteLogoComponent',
      typeCode: 'SimpleBannerCarouselComponent',
      name: 'Site Logo Component',
      banners: 'BannerCode0 BannerCode1',
      effect: CmsBannerCarouselEffect.CURTAIN,
    };

    const MockCmsComponentData = <CmsComponentData<CmsComponent>>{
      data$: defer(() => of(mockComponentData)),
      uid: 'test',
    };

    TestBed.configureTestingModule({
      imports: [BannerCarouselComponent],
      providers: [
        { provide: CmsComponentData, useValue: MockCmsComponentData },
        { provide: CmsService, useClass: MockCmsService },
      ],
    })
      .overrideComponent(BannerCarouselComponent, {
        remove: { imports: [CarouselComponent] },
        add: { imports: [MockCarouselComponent] },
      })
      .compileComponents();
  });

  beforeEach(() => {
    cmsService = TestBed.inject(CmsService);
    fixture = TestBed.createComponent(BannerCarouselComponent);
    bannerCarouselComponent = fixture.componentInstance;
  });

  it('should create', () => {
    expect(bannerCarouselComponent).toBeTruthy();
  });

  describe('getItems()', () => {
    it('should call cms service for banner codes', async () => {
      vi.spyOn(cmsService, 'getComponentData');

      await firstValueFrom(bannerCarouselComponent.getItems());

      expect(cmsService.getComponentData).toHaveBeenCalledWith('BannerCode0');
      expect(cmsService.getComponentData).toHaveBeenCalledWith('BannerCode1');
    });

    it('should emit an array of banner component data streams', async () => {
      const expectedItem0: ContentSlotComponentData = { uid: 'BannerCode0' };
      const expectedItem1: ContentSlotComponentData = { uid: 'BannerCode1' };

      const actual = await firstValueFrom(bannerCarouselComponent.getItems());

      expect(actual[0]).toBeObservable(cold('(a|)', { a: expectedItem0 }));
      expect(actual[1]).toBeObservable(cold('(a|)', { a: expectedItem1 }));
    });

    it('should emit an empty array when there are no banner codes', async () => {
      mockComponentData.banners = undefined;

      const actual = await firstValueFrom(bannerCarouselComponent.getItems());

      expect(actual).toEqual([]);
    });
  });
});
