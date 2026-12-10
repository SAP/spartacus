import { RendererFactory2 } from '@angular/core';
import { inject, TestBed } from '@angular/core/testing';
import { Actions } from '@ngrx/effects';
import {
  BaseSite,
  BaseSiteService,
  CmsActions,
  CmsService,
  FeatureToggles,
  Page,
  RoutingService,
  ScriptLoader,
} from '@spartacus/core';
import { provideMockFeatureToggles } from 'core-libs/core/src/features-config/feature-toggles/testing';
import { EMPTY, Observable, of, Subject } from 'rxjs';
import { defaultSmartEditConfig } from '../../root/config/default-smart-edit-config';
import { SmartEditConfig } from '../../root/config/smart-edit-config';
import { SmartEditService } from './smart-edit.service';

class MockCmsService {
  getCurrentPage(): Observable<Page> {
    return EMPTY;
  }
  refreshLatestPage() {}
  refreshPageById() {}
  refreshComponent() {}
  clearComponentState() {}
}
class MockRoutingService {
  getRouterState(): Observable<any> {
    return EMPTY;
  }
  go() {}
}
class MockBaseSiteService {
  get(): Observable<BaseSite> {
    return EMPTY;
  }
}

class MockScriptLoader {
  public embedScript(): void {}
}
describe('SmartEditService', () => {
  let service: SmartEditService;
  let cmsService: CmsService;
  let routingService: RoutingService;
  let baseSiteService: BaseSiteService;
  let scriptLoader: ScriptLoader;
  let featureToggles: FeatureToggles;
  let mockActions$: Subject<any>;

  beforeEach(() => {
    mockActions$ = new Subject<any>();

    TestBed.configureTestingModule({
      providers: [
        SmartEditService,
        { provide: SmartEditConfig, useValue: defaultSmartEditConfig },
        { provide: CmsService, useClass: MockCmsService },
        { provide: RoutingService, useClass: MockRoutingService },
        { provide: BaseSiteService, useClass: MockBaseSiteService },
        { provide: ScriptLoader, useClass: MockScriptLoader },
        { provide: Actions, useValue: mockActions$ },
        provideMockFeatureToggles({
          smartEditClearComponentStateAfterPageLoad: false,
        }),
      ],
    });

    service = TestBed.inject(SmartEditService);
    cmsService = TestBed.inject(CmsService);
    routingService = TestBed.inject(RoutingService);
    baseSiteService = TestBed.inject(BaseSiteService);
    scriptLoader = TestBed.inject(ScriptLoader);
    featureToggles = TestBed.inject(FeatureToggles);

    vi.spyOn(routingService, 'go').mockImplementation(() => {});
    vi.spyOn(scriptLoader, 'embedScript');
  });

  it('should SmartEditService is injected', () => {
    expect(service).toBeTruthy();
  });

  describe('should add page contract', () => {
    it('should add CSS classes in body tag', () => {
      vi.spyOn(baseSiteService, 'get').mockReturnValue(
        of({
          defaultPreviewProductCode: 'test product code',
          defaultPreviewCategoryCode: 'test category code',
        })
      );
      vi.spyOn(cmsService, 'getCurrentPage').mockReturnValueOnce(
        of({
          pageId: 'testPageId',
          properties: {
            smartedit: {
              classes:
                'smartedit-page-uid-testPageId smartedit-page-uuid-testPageUuid smartedit-catalog-version-uuid-testPageCatalogUuid',
            },
          },
        } as any)
      );
      service.processCmsPage();
      expect(
        document.body.classList.contains('smartedit-page-uid-testPageId')
      ).toBeTruthy();
      expect(
        document.body.classList.contains('smartedit-page-uuid-testPageUuid')
      ).toBeTruthy();
      expect(
        document.body.classList.contains(
          'smartedit-catalog-version-uuid-testPageCatalogUuid'
        )
      ).toBeTruthy();
    });
  });

  describe('should go to the preview page', () => {
    it('no redirect for ContentPage', () => {
      const cmsPage = {
        pageId: 'testPageId',
        type: 'ContentPage',
      };
      service['isPreviewPage'] = false;
      service['goToPreviewPage'](cmsPage);

      expect(routingService.go).not.toHaveBeenCalled();
    });

    it('redirect to preview product for ProductPage', () => {
      const cmsPage = {
        pageId: 'testPageId',
        type: 'ProductPage',
      };
      service['isPreviewPage'] = false;
      service['defaultPreviewProductCode'] = 'test product code';
      service['goToPreviewPage'](cmsPage);

      expect(routingService.go).toHaveBeenCalledWith({
        cxRoute: 'product',
        params: { code: 'test product code', name: '' },
      });
    });

    it('redirect to preview category for CategoryPage', () => {
      const cmsPage = {
        pageId: 'testPageId',
        type: 'CategoryPage',
      };
      service['isPreviewPage'] = false;
      service['defaultPreviewCategoryCode'] = 'test category code';
      service['goToPreviewPage'](cmsPage);

      expect(routingService.go).toHaveBeenCalledWith({
        cxRoute: 'category',
        params: { code: 'test category code' },
      });
    });
  });

  describe('should render cms components', () => {
    describe('smartEditClearComponentStateAfterPageLoad: false (legacy behavior)', () => {
      it('should clear component state then refresh page by Id', () => {
        vi.spyOn(cmsService, 'clearComponentState').mockImplementation(() => {});
        vi.spyOn(cmsService, 'refreshPageById').mockImplementation(() => {});
        service['_currentPageId'] = 'testPageId';
        service['renderComponent']('test-slot');
        expect(cmsService.clearComponentState).toHaveBeenCalledWith();
        expect(cmsService.refreshPageById).toHaveBeenCalledWith('testPageId');
      });
      it('should clear component state then refresh latest page', () => {
        vi.spyOn(cmsService, 'clearComponentState').mockImplementation(() => {});
        vi.spyOn(cmsService, 'refreshLatestPage').mockImplementation(() => {});
        service['renderComponent']('test-slot');
        expect(cmsService.clearComponentState).toHaveBeenCalledWith();
        expect(cmsService.refreshLatestPage).toHaveBeenCalled();
      });
    });

    describe('smartEditClearComponentStateAfterPageLoad: true (fix for CXSPA-14622)', () => {
      beforeEach(() => {
        featureToggles.smartEditClearComponentStateAfterPageLoad = true;
      });

      it('should refresh page by Id then clear component state after success', () => {
        vi.spyOn(cmsService, 'clearComponentState').mockImplementation(() => {});
        vi.spyOn(cmsService, 'refreshPageById').mockImplementation(() => {});
        service['_currentPageId'] = 'testPageId';
        service['renderComponent']('test-slot');

        expect(cmsService.refreshPageById).toHaveBeenCalledWith('testPageId');
        // clearComponentState must NOT fire before the page load completes
        expect(cmsService.clearComponentState).not.toHaveBeenCalled();

        mockActions$.next({ type: CmsActions.LOAD_CMS_PAGE_DATA_SUCCESS });
        expect(cmsService.clearComponentState).toHaveBeenCalledWith();
      });
      it('should refresh latest page then clear component state after success', () => {
        vi.spyOn(cmsService, 'clearComponentState').mockImplementation(() => {});
        vi.spyOn(cmsService, 'refreshLatestPage').mockImplementation(() => {});
        service['renderComponent']('test-slot');

        expect(cmsService.refreshLatestPage).toHaveBeenCalled();
        // clearComponentState must NOT fire before the page load completes
        expect(cmsService.clearComponentState).not.toHaveBeenCalled();

        mockActions$.next({ type: CmsActions.LOAD_CMS_PAGE_DATA_SUCCESS });
        expect(cmsService.clearComponentState).toHaveBeenCalledWith();
      });
      it('should clear component state on page load failure too', () => {
        vi.spyOn(cmsService, 'clearComponentState').mockImplementation(() => {});
        vi.spyOn(cmsService, 'refreshLatestPage').mockImplementation(() => {});
        service['renderComponent']('test-slot');

        expect(cmsService.clearComponentState).not.toHaveBeenCalled();

        mockActions$.next({ type: CmsActions.LOAD_CMS_PAGE_DATA_FAIL });
        expect(cmsService.clearComponentState).toHaveBeenCalledWith();
      });
      it('should not clear component state for unrelated action types', () => {
        vi.spyOn(cmsService, 'clearComponentState').mockImplementation(() => {});
        vi.spyOn(cmsService, 'refreshLatestPage').mockImplementation(() => {});
        service['renderComponent']('test-slot');

        mockActions$.next({ type: '[Cms] Some Other Action' });
        expect(cmsService.clearComponentState).not.toHaveBeenCalled();
      });
    });
    it('should render a component', () => {
      vi.spyOn(cmsService, 'refreshComponent').mockImplementation(() => {});
      service['renderComponent']('test-component', 'banner', 'test-slot');
      expect(cmsService.refreshComponent).toHaveBeenCalledWith(
        'test-component'
      );
    });
  });

  describe('should add smartedit contract', () => {
    it('should be able to add smartedit properties into HTML element', inject(
      [RendererFactory2],
      (factory: RendererFactory2) => {
        const renderer = factory.createRenderer(null, null);
        const element = renderer.createElement('div');
        const properties = {
          smartedit: {
            componentId: 'testId',
            catalogVersionUuid: 'test uuid',
            classes: 'class1 class2',
          },
          group: { prop1: 'groupProp1', prop2: 'groupProp2' },
        };

        service.addSmartEditContract(element, renderer, properties);
        expect(element.getAttribute('data-smartedit-component-id')).toEqual(
          'testId'
        );
        expect(
          element.getAttribute('data-smartedit-catalog-version-uuid')
        ).toEqual('test uuid');
        expect(element.classList.contains('class1')).toBeTruthy();
        expect(element.classList.contains('class2')).toBeTruthy();

        expect(element.getAttribute('data-group-prop1')).toEqual('groupProp1');
        expect(element.getAttribute('data-group-prop2')).toEqual('groupProp2');
      }
    ));
  });
});
