import { RendererFactory2 } from '@angular/core';
import { inject, TestBed } from '@angular/core/testing';
import {
  BaseSite,
  BaseSiteService,
  CmsService,
  Page,
  RoutingService,
  ScriptLoader,
} from '@spartacus/core';
import { EMPTY, Observable, of } from 'rxjs';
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

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        SmartEditService,
        { provide: SmartEditConfig, useValue: defaultSmartEditConfig },
        { provide: CmsService, useClass: MockCmsService },
        { provide: RoutingService, useClass: MockRoutingService },
        { provide: BaseSiteService, useClass: MockBaseSiteService },
        { provide: ScriptLoader, useClass: MockScriptLoader },
      ],
    });

    service = TestBed.inject(SmartEditService);
    cmsService = TestBed.inject(CmsService);
    routingService = TestBed.inject(RoutingService);
    baseSiteService = TestBed.inject(BaseSiteService);
    scriptLoader = TestBed.inject(ScriptLoader);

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
    it('should clear component state then refresh page by Id', () => {
      const callOrder: string[] = [];
      vi.spyOn(cmsService, 'clearComponentState').mockImplementation(() => {
        callOrder.push('clearComponentState');
      });
      vi.spyOn(cmsService, 'refreshPageById').mockImplementation(() => {
        callOrder.push('refreshPageById');
      });
      service['_currentPageId'] = 'testPageId';
      service['renderComponent']('test-slot');
      expect(callOrder).toEqual(['clearComponentState', 'refreshPageById']);
    });

    it('should clear component state then refresh latest page', () => {
      const callOrder: string[] = [];
      vi.spyOn(cmsService, 'clearComponentState').mockImplementation(() => {
        callOrder.push('clearComponentState');
      });
      vi.spyOn(cmsService, 'refreshLatestPage').mockImplementation(() => {
        callOrder.push('refreshLatestPage');
      });
      service['renderComponent']('test-slot');
      expect(callOrder).toEqual(['clearComponentState', 'refreshLatestPage']);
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
