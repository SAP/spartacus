import { ChangeDetectorRef, ElementRef, EventEmitter } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  provideConfigFactory,
  provideDefaultConfigFactory,
  WindowRef,
} from '@spartacus/core';
import {
  SceneNodeToProductLookupService,
  VisualizationLookupService,
} from '@spartacus/epd-visualization/core';
import {
  ContentType,
  getEpdVisualizationDefaultConfig,
} from '@spartacus/epd-visualization/root';
import { firstValueFrom, from, Observable, of } from 'rxjs';
import type Core from 'sap/ui/core/Core';
import type ViewStateManager from 'sap/ui/vk/ViewStateManager';
import type VisibilityMode from 'sap/ui/vk/VisibilityMode';
import { getTestConfig } from '../../root/testing/epd-visualization-test-config';
import { NavigationMode } from './models/navigation-mode';
import { NodeContentType } from './models/node-content-type';
import { LoadedSceneInfo, SceneLoadInfo } from './models/scene-load-info';
import { SceneLoadState } from './models/scene-load-state';
import { SelectionMode } from './models/selection-mode';
import { ZoomTo } from './models/zoom-to';
import { VisualViewerService } from './visual-viewer.service';

type NodeRef = any;

interface FakeNodeRef {
  id: string;
  children: FakeNodeRef[];
  closed: boolean;
  contentType: NodeContentType;
}

class MockSceneNodeToProductLookupService {
  lookupProductCodes$: Observable<string[]>;

  lookupProductCodes = (_nodeIds: string[]): Observable<string[]> => {
    return this.lookupProductCodes$;
  };
}

class MockVisualizationLookupService {}

const visualViewerContainerId = 'visualViewerContainer';

class MockElementRef {
  get nativeElement() {
    let containerDiv = document.getElementById(visualViewerContainerId);
    if (!containerDiv) {
      containerDiv = document.createElement('div');
      containerDiv.id = visualViewerContainerId;
      document.body.appendChild(containerDiv);
    }
    return containerDiv;
  }
}

class MockChangeDetectorRef {}

describe('VisualViewerService', () => {
  let mockSceneNodeToProductLookupService =
    new MockSceneNodeToProductLookupService();
  let mockVisualizationLookupService = new MockVisualizationLookupService();
  let mockElementRef = new MockElementRef();
  let mockChangeDetectorRef = new MockChangeDetectorRef();
  let windowRef: WindowRef;

  let visualViewerService: VisualViewerService;

  let viewportAdded$: Observable<void>;

  let isUi5BootStrapped: () => boolean;
  let getCore: () => Core;
  let containerDiv: HTMLDivElement;

  afterEach(() => {
    containerDiv.remove();
    document.getElementById('sap-ui-bootstrap')?.remove();
    delete (document as Document & { onUi5Bootstrapped?: () => void })
      .onUi5Bootstrapped;
    vi.unstubAllGlobals();
  });

  beforeEach(async () => {
    // jsdom does not load the UI5 CDN script. Mock its browser API while
    // keeping the service's initialization and viewport setup intact.
    const loadedLibraries: Record<string, object> = {};
    const core = {
      attachInit: (callback: () => void) => callback(),
      loadLibrary: vi.fn((name: string) => {
        loadedLibraries[name] = {};
        return Promise.resolve();
      }),
      getLoadedLibraries: () => loadedLibraries,
      getUIArea: vi.fn(),
    };
    class MockViewport {
      placeAt(element: HTMLElement) {
        element.setAttribute('data-sap-ui-area', element.id);
      }
      setContentConnector = vi.fn();
      setViewStateManager = vi.fn();
      addDependent = vi.fn();
    }
    class MockContentConnector {
      attachContentChangesStarted = vi.fn();
      attachContentChangesFinished = vi.fn();
      attachContentLoadingFinished = vi.fn();
    }
    class MockViewStateManager {
      setViewManager = vi.fn();
      attachSelectionChanged = vi.fn();
      attachOutliningChanged = vi.fn();
    }
    class MockAnimationPlayer {
      setViewStateManager = vi.fn();
      attachViewActivated = vi.fn();
      attachTimeChanged = vi.fn();
    }
    class MockViewManager {}
    class MockDrawerToolbar {}
    const mockSap = {
      ui: {
        getCore: () => core,
        require: (_modules: string[], callback: (...modules: any[]) => void) =>
          callback(
            MockViewManager,
            MockViewport,
            MockViewStateManager,
            MockAnimationPlayer,
            MockContentConnector,
            MockDrawerToolbar
          ),
      },
    };

    TestBed.configureTestingModule({
      providers: [
        provideConfigFactory(getTestConfig),
        provideDefaultConfigFactory(getEpdVisualizationDefaultConfig),
        {
          provide: SceneNodeToProductLookupService,
          useValue: mockSceneNodeToProductLookupService,
        },
        {
          provide: VisualizationLookupService,
          useValue: mockVisualizationLookupService,
        },
        {
          provide: ElementRef,
          useValue: mockElementRef,
        },
        {
          provide: ChangeDetectorRef,
          useValue: mockChangeDetectorRef,
        },
      ],
    });

    visualViewerService = TestBed.inject(VisualViewerService);
    windowRef = TestBed.inject(WindowRef);

    viewportAdded$ = visualViewerService['viewportAdded$'] as Observable<void>;
    isUi5BootStrapped =
      visualViewerService['isUi5BootStrapped'].bind(visualViewerService);
    getCore = visualViewerService['getCore'];
    containerDiv = mockElementRef.nativeElement as HTMLDivElement;
    const viewportAdded = firstValueFrom(viewportAdded$);
    vi.stubGlobal('sap', mockSap);
    (
      document as Document & { onUi5Bootstrapped: () => void }
    ).onUi5Bootstrapped();
    await viewportAdded;
  });

  describe('constructor', () => {
    it('should bootstrap UI5, load libraries, add UIArea and add viewport', async () => {
      await firstValueFrom(viewportAdded$);

      expect(isUi5BootStrapped()).toEqual(true);
      expect(getCore()).toBeTruthy();

      expect(getCore().getLoadedLibraries()).toBeTruthy();
      ['sap.m', 'sap.ui.layout', 'sap.ui.vk', 'sap.ui.richtexteditor'].forEach(
        (libraryName) =>
          expect(getCore().getLoadedLibraries()[libraryName]).toBeTruthy()
      );

      expect(containerDiv.getAttribute('data-sap-ui-area')).toEqual(
        visualViewerContainerId
      );
    });
  });

  describe('backgroundTopColor', () => {
    it('should do nothing when not running in browser', () => {
      visualViewerService['_backgroundTopColor'] = 'red';
      expect(visualViewerService.backgroundTopColor).toEqual('red');
      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(vi.fn());

      const isBrowserSpy = vi
        .spyOn(windowRef, 'isBrowser')
        .mockReturnValue(false);
      visualViewerService.backgroundTopColor = 'blue';
      expect(isBrowserSpy).toHaveBeenCalledTimes(1);
      expect(visualViewerService.backgroundTopColor).toEqual('red');
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(0);
    });

    it('should do nothing when value has not changed', () => {
      visualViewerService['_backgroundTopColor'] = 'red';
      expect(visualViewerService.backgroundTopColor).toEqual('red');
      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(vi.fn());
      visualViewerService.backgroundTopColor = 'red';
      expect(visualViewerService.backgroundTopColor).toEqual('red');
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(0);
    });

    it('should call setBackgroundColorTop on viewport (after scene has loaded) when value has changed', () => {
      visualViewerService['_backgroundTopColor'] = 'red';
      expect(visualViewerService.backgroundTopColor).toEqual('red');

      const mockExecuteWhenSceneLoaded = (callback: () => void) => {
        callback();
      };
      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(mockExecuteWhenSceneLoaded);

      const mockViewport = {
        setBackgroundColorTop: (_color: string) => {},
      };

      const getCSSColorSpy = vi
        .spyOn(visualViewerService as any, 'getCSSColor')
        .mockReturnValue('#ffffff');
      const getViewportPropertySpy = vi
        .spyOn(visualViewerService as any, 'viewport', 'get')
        .mockReturnValue(mockViewport);
      const viewportSetBackgroundColorTopSpy = vi
        .spyOn(mockViewport, 'setBackgroundColorTop')
        .mockImplementation(vi.fn());

      visualViewerService.backgroundTopColor = '--cx-color-inverse';

      expect(visualViewerService.backgroundTopColor).toEqual(
        '--cx-color-inverse'
      );
      expect(getCSSColorSpy).toHaveBeenCalledTimes(1);
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(1);
      expect(getViewportPropertySpy).toHaveBeenCalledTimes(1);
      expect(viewportSetBackgroundColorTopSpy).toHaveBeenCalledWith('#ffffff');
      expect(viewportSetBackgroundColorTopSpy).toHaveBeenCalledTimes(1);
    });
  });

  describe('backgroundBottomColor', () => {
    it('should do nothing when not running in browser', () => {
      visualViewerService['_backgroundBottomColor'] = 'red';
      expect(visualViewerService.backgroundBottomColor).toEqual('red');
      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(vi.fn());

      const isBrowserSpy = vi
        .spyOn(windowRef, 'isBrowser')
        .mockReturnValue(false);
      visualViewerService.backgroundBottomColor = 'blue';
      expect(isBrowserSpy).toHaveBeenCalledTimes(1);
      expect(visualViewerService.backgroundBottomColor).toEqual('red');
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(0);
    });

    it('should do nothing when value has not changed', () => {
      visualViewerService['_backgroundBottomColor'] = 'red';
      expect(visualViewerService.backgroundBottomColor).toEqual('red');
      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(vi.fn());
      visualViewerService.backgroundBottomColor = 'red';
      expect(visualViewerService.backgroundBottomColor).toEqual('red');
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(0);
    });

    it('should call setBackgroundColorBottom on viewport (after scene has loaded) when value has changed', () => {
      visualViewerService['_backgroundBottomColor'] = 'red';
      expect(visualViewerService.backgroundBottomColor).toEqual('red');

      const mockExecuteWhenSceneLoaded = (callback: () => void) => {
        callback();
      };
      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(mockExecuteWhenSceneLoaded);

      const mockViewport = {
        setBackgroundColorBottom: (_color: string) => {},
      };

      const getCSSColorSpy = vi
        .spyOn(visualViewerService as any, 'getCSSColor')
        .mockReturnValue('#ffffff');
      const getViewportPropertySpy = vi
        .spyOn(visualViewerService as any, 'viewport', 'get')
        .mockReturnValue(mockViewport);
      const viewportSetBackgroundColorBottomSpy = vi
        .spyOn(mockViewport, 'setBackgroundColorBottom')
        .mockImplementation(vi.fn());

      visualViewerService.backgroundBottomColor = '--cx-color-inverse';

      expect(visualViewerService.backgroundBottomColor).toEqual(
        '--cx-color-inverse'
      );
      expect(getCSSColorSpy).toHaveBeenCalledTimes(1);
      expect(getCSSColorSpy).toHaveBeenCalledWith('--cx-color-inverse');
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(1);
      expect(getViewportPropertySpy).toHaveBeenCalledTimes(1);
      expect(viewportSetBackgroundColorBottomSpy).toHaveBeenCalledTimes(1);
      expect(viewportSetBackgroundColorBottomSpy).toHaveBeenCalledWith(
        '#ffffff'
      );
    });
  });

  describe('hotspotSelectionColor', () => {
    it('should do nothing when not running in browser', () => {
      visualViewerService['_hotspotSelectionColor'] = 'red';
      expect(visualViewerService.hotspotSelectionColor).toEqual('red');
      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(vi.fn());

      const isBrowserSpy = vi
        .spyOn(windowRef, 'isBrowser')
        .mockReturnValue(false);
      visualViewerService.hotspotSelectionColor = 'blue';
      expect(isBrowserSpy).toHaveBeenCalledTimes(1);
      expect(visualViewerService.hotspotSelectionColor).toEqual('red');
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(0);
    });

    it('should do nothing when value has not changed', () => {
      visualViewerService['_hotspotSelectionColor'] = 'red';
      expect(visualViewerService.hotspotSelectionColor).toEqual('red');

      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(vi.fn());
      visualViewerService.hotspotSelectionColor = 'red';
      expect(visualViewerService.hotspotSelectionColor).toEqual('red');

      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(0);
    });

    it('should call setHighlightColor on viewStateManager (after scene has loaded) when value has changed', () => {
      visualViewerService['_hotspotSelectionColor'] = 'red';
      expect(visualViewerService.hotspotSelectionColor).toEqual('red');

      const mockExecuteWhenSceneLoaded = (callback: () => void) => {
        callback();
      };
      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(mockExecuteWhenSceneLoaded);

      const mockViewStateManager = {
        setHighlightColor: (_color: string) => {},
      };

      const getCSSColorSpy = vi
        .spyOn(visualViewerService as any, 'getCSSColor')
        .mockImplementation(vi.fn());
      const getViewStateManagerPropertySpy = vi
        .spyOn(visualViewerService as any, 'viewStateManager', 'get')
        .mockReturnValue(mockViewStateManager);
      const viewStateManagerSetHighlightColorSpy = vi
        .spyOn(mockViewStateManager, 'setHighlightColor')
        .mockImplementation(vi.fn());

      visualViewerService.hotspotSelectionColor = '--cx-color-inverse';

      expect(visualViewerService.hotspotSelectionColor).toEqual(
        '--cx-color-inverse'
      );
      expect(getCSSColorSpy).toHaveBeenCalledTimes(1);
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(1);
      expect(getViewStateManagerPropertySpy).toHaveBeenCalledTimes(1);
      expect(viewStateManagerSetHighlightColorSpy).toHaveBeenCalledTimes(1);
    });
  });

  describe('showAllHotspotsEnabled', () => {
    it('should do nothing when not running in browser', () => {
      visualViewerService['_showAllHotspotsEnabled'] = false;
      expect(visualViewerService.showAllHotspotsEnabled).toEqual(false);
      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(vi.fn());
      const isBrowserSpy = vi
        .spyOn(windowRef, 'isBrowser')
        .mockReturnValue(false);
      visualViewerService.showAllHotspotsEnabled = true;
      expect(isBrowserSpy).toHaveBeenCalledTimes(1);
      expect(visualViewerService.showAllHotspotsEnabled).toEqual(false);
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(0);
    });

    it('should do nothing when value has not changed', () => {
      visualViewerService['_showAllHotspotsEnabled'] = false;
      expect(visualViewerService.showAllHotspotsEnabled).toEqual(false);
      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(vi.fn());
      visualViewerService.showAllHotspotsEnabled = false;
      expect(visualViewerService.showAllHotspotsEnabled).toEqual(false);
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(0);
    });

    it('should call applyInclusionStyle (after scene has loaded) when value has changed', () => {
      visualViewerService['_showAllHotspotsEnabled'] = false;
      expect(visualViewerService.showAllHotspotsEnabled).toEqual(false);

      const mockExecuteWhenSceneLoaded = (callback: () => void) => {
        callback();
      };
      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(mockExecuteWhenSceneLoaded);

      const applyInclusionStyleSpy = vi
        .spyOn(visualViewerService as any, 'applyInclusionStyle')
        .mockImplementation(vi.fn());

      visualViewerService.showAllHotspotsEnabled = true;

      expect(visualViewerService.showAllHotspotsEnabled).toEqual(true);
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(1);
      expect(applyInclusionStyleSpy).toHaveBeenCalledTimes(1);
    });
  });

  describe('showAllHotspotsColor', () => {
    it('should do nothing when not running in browser', () => {
      visualViewerService['_showAllHotspotsColor'] = 'red';
      expect(visualViewerService.showAllHotspotsColor).toEqual('red');
      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(vi.fn());
      const isBrowserSpy = vi
        .spyOn(windowRef, 'isBrowser')
        .mockReturnValue(false);
      visualViewerService.showAllHotspotsColor = 'blue';
      expect(isBrowserSpy).toHaveBeenCalledTimes(1);
      expect(visualViewerService.showAllHotspotsColor).toEqual('red');
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(0);
    });

    it('should do nothing when value has not changed', () => {
      visualViewerService['_showAllHotspotsColor'] = 'red';
      expect(visualViewerService.showAllHotspotsColor).toEqual('red');
      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(vi.fn());
      visualViewerService.showAllHotspotsColor = 'red';
      expect(visualViewerService.showAllHotspotsColor).toEqual('red');
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(0);
    });

    it('should call setShowAllHotspotsTintColor on viewport when value has changed', () => {
      visualViewerService['_showAllHotspotsColor'] = 'red';
      expect(visualViewerService.showAllHotspotsColor).toEqual('red');

      const mockExecuteWhenSceneLoaded = (callback: () => void) => {
        callback();
      };
      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(mockExecuteWhenSceneLoaded);

      const mockViewport = {
        setShowAllHotspotsTintColor: (_color: string) => {},
      };

      const getCSSColorSpy = vi
        .spyOn(visualViewerService as any, 'getCSSColor')
        .mockImplementation(vi.fn());
      const getViewportPropertySpy = vi
        .spyOn(visualViewerService as any, 'viewport', 'get')
        .mockReturnValue(mockViewport);
      const viewportSetShowAllHotspotsTintColorSpy = vi
        .spyOn(mockViewport, 'setShowAllHotspotsTintColor')
        .mockImplementation(vi.fn());

      visualViewerService.showAllHotspotsColor = '--cx-color-inverse';

      expect(visualViewerService.showAllHotspotsColor).toEqual(
        '--cx-color-inverse'
      );
      expect(getCSSColorSpy).toHaveBeenCalledTimes(1);
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(1);
      expect(getViewportPropertySpy).toHaveBeenCalledTimes(1);
      expect(viewportSetShowAllHotspotsTintColorSpy).toHaveBeenCalledTimes(1);
    });
  });

  describe('outlineColor', () => {
    it('should do nothing when not running in browser', () => {
      visualViewerService['_outlineColor'] = 'red';
      expect(visualViewerService.outlineColor).toEqual('red');
      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(vi.fn());
      const isBrowserSpy = vi
        .spyOn(windowRef, 'isBrowser')
        .mockReturnValue(false);
      visualViewerService.outlineColor = 'blue';
      expect(isBrowserSpy).toHaveBeenCalledTimes(1);
      expect(visualViewerService.outlineColor).toEqual('red');
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(0);
    });

    it('should do nothing when value has not changed', () => {
      visualViewerService['_outlineColor'] = 'red';
      expect(visualViewerService.outlineColor).toEqual('red');
      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(vi.fn());
      visualViewerService.outlineColor = 'red';
      expect(visualViewerService.outlineColor).toEqual('red');
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(0);
    });

    it('should call setOutlineColor (after scene has loaded) when value has changed', () => {
      visualViewerService['_outlineColor'] = 'red';
      expect(visualViewerService.outlineColor).toEqual('red');

      const mockExecuteWhenSceneLoaded = (callback: () => void) => {
        callback();
      };
      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(mockExecuteWhenSceneLoaded);

      const mockViewStateManager = {
        setOutlineColor: (_color: string) => {},
      };

      const getCSSColorSpy = vi
        .spyOn(visualViewerService as any, 'getCSSColor')
        .mockImplementation(vi.fn());
      const getViewStateManagerPropertySpy = vi
        .spyOn(visualViewerService as any, 'viewStateManager', 'get')
        .mockReturnValue(mockViewStateManager);
      const viewStateManagerSetOutlineColorSpy = vi
        .spyOn(mockViewStateManager, 'setOutlineColor')
        .mockImplementation(vi.fn());

      visualViewerService.outlineColor = '--cx-color-inverse';

      expect(visualViewerService.outlineColor).toEqual('--cx-color-inverse');
      expect(getCSSColorSpy).toHaveBeenCalledTimes(1);
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(1);
      expect(getViewStateManagerPropertySpy).toHaveBeenCalledTimes(1);
      expect(viewStateManagerSetOutlineColorSpy).toHaveBeenCalledTimes(1);
    });
  });

  describe('outlineWidth', () => {
    it('should do nothing when not running in browser', () => {
      visualViewerService['_outlineWidth'] = 4;
      expect(visualViewerService.outlineWidth).toEqual(4);
      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(vi.fn());
      const isBrowserSpy = vi
        .spyOn(windowRef, 'isBrowser')
        .mockReturnValue(false);
      visualViewerService.outlineWidth = 8;
      expect(isBrowserSpy).toHaveBeenCalledTimes(1);
      expect(visualViewerService.outlineWidth).toEqual(4);
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(0);
    });

    it('should do nothing when value has not changed', () => {
      visualViewerService['_outlineWidth'] = 4;
      expect(visualViewerService.outlineWidth).toEqual(4);
      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(vi.fn());

      visualViewerService.outlineWidth = 4;

      expect(visualViewerService.outlineWidth).toEqual(4);
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(0);
    });

    it('should call setOutlineWidth on viewStateManager (after scene has loaded) when value has changed', () => {
      visualViewerService['_outlineWidth'] = 4;
      expect(visualViewerService.outlineWidth).toEqual(4);

      const mockExecuteWhenSceneLoaded = (callback: () => void) => {
        callback();
      };
      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(mockExecuteWhenSceneLoaded);

      const mockViewStateManager = {
        setOutlineWidth: (_outlineWidth: number) => {},
      };

      const getViewStateManagerPropertySpy = vi
        .spyOn(visualViewerService as any, 'viewStateManager', 'get')
        .mockReturnValue(mockViewStateManager);
      const viewStateManagerSetOutlineWidthSpy = vi
        .spyOn(mockViewStateManager, 'setOutlineWidth')
        .mockImplementation(vi.fn());

      visualViewerService.outlineWidth = 10;

      expect(visualViewerService.outlineWidth).toEqual(10);
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(1);
      expect(getViewStateManagerPropertySpy).toHaveBeenCalledTimes(1);
      expect(viewStateManagerSetOutlineWidthSpy).toHaveBeenCalledTimes(1);
    });
  });

  describe('selectionMode', () => {
    it('should do nothing when not running in browser', () => {
      visualViewerService['_selectionMode'] = SelectionMode.Exclusive;
      expect(visualViewerService.selectionMode).toEqual(
        SelectionMode.Exclusive
      );
      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(vi.fn());
      const isBrowserSpy = vi
        .spyOn(windowRef, 'isBrowser')
        .mockReturnValue(false);
      visualViewerService.selectionMode = SelectionMode.Sticky;
      expect(isBrowserSpy).toHaveBeenCalledTimes(1);
      expect(visualViewerService.selectionMode).toEqual(
        SelectionMode.Exclusive
      );
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(0);
    });

    it('should do nothing when value has not changed', () => {
      visualViewerService['_selectionMode'] = SelectionMode.Exclusive;
      expect(visualViewerService.selectionMode).toEqual(
        SelectionMode.Exclusive
      );
      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(vi.fn());
      visualViewerService.selectionMode = SelectionMode.Exclusive;
      expect(visualViewerService.selectionMode).toEqual(
        SelectionMode.Exclusive
      );
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(0);
    });

    it('should call setSelectionMode on viewport (after scene has loaded) when value has changed', () => {
      visualViewerService['_selectionMode'] = SelectionMode.Exclusive;
      expect(visualViewerService.selectionMode).toEqual(
        SelectionMode.Exclusive
      );

      const mockExecuteWhenSceneLoaded = (callback: () => void) => {
        callback();
      };
      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(mockExecuteWhenSceneLoaded);

      const mockViewPort = {
        setSelectionMode: (_selectionMode: SelectionMode) => {},
      };

      const getViewportPropertySpy = vi
        .spyOn(visualViewerService as any, 'viewport', 'get')
        .mockReturnValue(mockViewPort);
      const viewportSetSelectionModeSpy = vi
        .spyOn(mockViewPort, 'setSelectionMode')
        .mockImplementation(vi.fn());

      visualViewerService.selectionMode = SelectionMode.Sticky;

      expect(visualViewerService.selectionMode).toEqual(SelectionMode.Sticky);
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(1);
      expect(getViewportPropertySpy).toHaveBeenCalledTimes(1);
      expect(viewportSetSelectionModeSpy).toHaveBeenCalledTimes(1);
    });
  });

  describe('selectedProductCodes', () => {
    it('should get scene node ids for selected product codes and produce next selectedNodeIds$ value', () => {
      visualViewerService['_selectedProductCodes'] = [];
      expect(visualViewerService.selectedProductCodes).toEqual([]);

      const sceneNodeIds = ['sceneNode1', 'sceneNode2'];
      const lookupNodeIdsReturnValue = of(sceneNodeIds);

      const mockSceneNodeToProductLookupService = {
        lookupNodeIds: (_productCodes: string[]) => lookupNodeIdsReturnValue,
      };
      const sceneNodeToProductLookupServicePropertySpy = vi
        .spyOn(
          visualViewerService as any,
          'sceneNodeToProductLookupService',
          'get'
        )
        .mockReturnValue(mockSceneNodeToProductLookupService);

      const lookupNodeIdsSpy = vi.spyOn(
        mockSceneNodeToProductLookupService,
        'lookupNodeIds'
      );

      const selectedNodeIds$ = visualViewerService['selectedNodeIds$'];
      const selectedNodeIdsNextSpy = vi
        .spyOn(selectedNodeIds$, 'next')
        .mockImplementation(vi.fn());

      visualViewerService.selectedProductCodes = [
        'productCode1',
        'productCode2',
      ];

      expect(visualViewerService.selectedProductCodes).toEqual([
        'productCode1',
        'productCode2',
      ]);
      expect(sceneNodeToProductLookupServicePropertySpy).toHaveBeenCalledTimes(
        1
      );
      expect(lookupNodeIdsSpy).toHaveBeenCalledTimes(1);
      expect(selectedNodeIdsNextSpy).toHaveBeenCalledTimes(1);
      expect(selectedNodeIdsNextSpy).toHaveBeenCalledWith(sceneNodeIds);
    });

    it('should do nothing when not running in browser', () => {
      visualViewerService['_selectedProductCodes'] = [];
      expect(visualViewerService.selectedProductCodes).toEqual([]);

      const sceneNodeIds = ['sceneNode1', 'sceneNode2'];
      const lookupNodeIdsReturnValue = of(sceneNodeIds);

      const mockSceneNodeToProductLookupService = {
        lookupNodeIds: (_productCodes: string[]) => lookupNodeIdsReturnValue,
      };
      const sceneNodeToProductLookupServicePropertySpy = vi
        .spyOn(
          visualViewerService as any,
          'sceneNodeToProductLookupService',
          'get'
        )
        .mockReturnValue(mockSceneNodeToProductLookupService);

      const lookupNodeIdsSpy = vi.spyOn(
        mockSceneNodeToProductLookupService,
        'lookupNodeIds'
      );

      const selectedNodeIds$ = visualViewerService['selectedNodeIds$'];
      const selectedNodeIdsNextSpy = vi
        .spyOn(selectedNodeIds$, 'next')
        .mockImplementation(vi.fn());

      const isBrowserSpy = vi
        .spyOn(windowRef, 'isBrowser')
        .mockReturnValue(false);

      visualViewerService.selectedProductCodes = [
        'productCode1',
        'productCode2',
      ];

      expect(isBrowserSpy).toHaveBeenCalledTimes(1);
      expect(visualViewerService.selectedProductCodes).toEqual([]);
      expect(sceneNodeToProductLookupServicePropertySpy).toHaveBeenCalledTimes(
        0
      );
      expect(lookupNodeIdsSpy).toHaveBeenCalledTimes(0);
      expect(selectedNodeIdsNextSpy).toHaveBeenCalledTimes(0);
    });
  });

  describe('includedProductCodes', () => {
    it('should do nothing when not running in browser', () => {
      visualViewerService['_includedProductCodes'] = [];
      expect(visualViewerService.includedProductCodes).toEqual([]);

      const mockExecuteWhenSceneLoaded = (callback: () => void) => {
        callback();
      };
      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(mockExecuteWhenSceneLoaded);

      const applyInclusionStyleSpy = vi
        .spyOn(visualViewerService as any, 'applyInclusionStyle')
        .mockImplementation(vi.fn());

      const isBrowserSpy = vi
        .spyOn(windowRef, 'isBrowser')
        .mockReturnValue(false);
      visualViewerService.includedProductCodes = [
        'productCode1',
        'productCode2',
      ];
      expect(isBrowserSpy).toHaveBeenCalledTimes(1);
      expect(visualViewerService.includedProductCodes).toEqual([]);
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(0);
      expect(applyInclusionStyleSpy).toHaveBeenCalledTimes(0);
    });

    it('should call applyInclusionStyle (after scene has loaded)', () => {
      visualViewerService['_includedProductCodes'] = [];
      expect(visualViewerService.includedProductCodes).toEqual([]);

      const mockExecuteWhenSceneLoaded = (callback: () => void) => {
        callback();
      };
      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(mockExecuteWhenSceneLoaded);

      const applyInclusionStyleSpy = vi
        .spyOn(visualViewerService as any, 'applyInclusionStyle')
        .mockImplementation(vi.fn());

      visualViewerService.includedProductCodes = [
        'productCode1',
        'productCode2',
      ];

      expect(visualViewerService.includedProductCodes).toEqual([
        'productCode1',
        'productCode2',
      ]);
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(1);
      expect(applyInclusionStyleSpy).toHaveBeenCalledTimes(1);
    });

    it('should call applyInclusionStyle (after scene has loaded)', () => {
      visualViewerService['_includedProductCodes'] = [];
      expect(visualViewerService.includedProductCodes).toEqual([]);

      const mockExecuteWhenSceneLoaded = (callback: () => void) => {
        callback();
      };
      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(mockExecuteWhenSceneLoaded);

      const applyInclusionStyleSpy = vi
        .spyOn(visualViewerService as any, 'applyInclusionStyle')
        .mockImplementation(vi.fn());

      visualViewerService.includedProductCodes = [
        'productCode1',
        'productCode2',
      ];

      expect(visualViewerService.includedProductCodes).toEqual([
        'productCode1',
        'productCode2',
      ]);
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(1);
      expect(applyInclusionStyleSpy).toHaveBeenCalledTimes(1);
    });
  });

  describe('excludedOpacity', () => {
    it('should store passed value in private field', () => {
      expect(visualViewerService.excludedOpacity).toEqual(
        visualViewerService['DEFAULT_EXCLUDED_OPACITY']
      );
      visualViewerService.excludedOpacity = 0.75;
      expect(visualViewerService.excludedOpacity).toEqual(0.75);
    });
  });

  describe('animationTotalDuration', () => {
    it('should return 0 when animationPlayer not set', () => {
      vi.spyOn(
        visualViewerService as any,
        'animationPlayer',
        'get'
      ).mockReturnValue(undefined);
      const animationPlayer = visualViewerService['animationPlayer'];
      expect(animationPlayer).toBeUndefined();

      const animationTotalDuration = visualViewerService.animationTotalDuration;

      expect(animationTotalDuration).toEqual(0);
    });

    it('should return animationPlayer.getTotalDuration() when animationPlayer set', () => {
      const mockAnimationPlayer = {
        getTotalDuration: () => 5,
      };

      const getAnimationPlayerPropertySpy = vi
        .spyOn(visualViewerService as any, 'animationPlayer', 'get')
        .mockReturnValue(mockAnimationPlayer);

      const animationTotalDuration = visualViewerService.animationTotalDuration;

      expect(animationTotalDuration).toEqual(5);
      expect(getAnimationPlayerPropertySpy).toHaveBeenCalled();
    });
  });

  describe('animationPosition', () => {
    it('should do nothing when not running in browser', () => {
      expect(visualViewerService.animationPosition).toEqual(0);

      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(vi.fn());
      const isBrowserSpy = vi
        .spyOn(windowRef, 'isBrowser')
        .mockReturnValue(false);
      visualViewerService.animationPosition = 1;
      expect(isBrowserSpy).toHaveBeenCalledTimes(1);
      expect(visualViewerService.animationPosition).toEqual(0);
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(0);
    });

    it('should not do anything when value has not changed', () => {
      expect(visualViewerService.animationPosition).toEqual(0);

      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(vi.fn());

      visualViewerService.animationPosition = 0;

      expect(visualViewerService.animationPosition).toEqual(0);
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(0);
    });

    it('should calculate time from position and total duration and call animationPlayerSetTime (after scene has loaded) when value has changed', () => {
      expect(visualViewerService.animationPosition).toEqual(0);

      const mockAnimationPlayer = {
        getTotalDuration: () => 5,
      };
      const animationPlayerPropertySpy = vi
        .spyOn(visualViewerService as any, 'animationPlayer', 'get')
        .mockReturnValue(mockAnimationPlayer);

      const mockExecuteWhenSceneLoaded = (callback: () => void) => {
        callback();
      };
      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(mockExecuteWhenSceneLoaded);

      const animationPlayerSetTimeSpy = vi
        .spyOn(visualViewerService as any, 'animationPlayerSetTime')
        .mockImplementation(vi.fn());

      visualViewerService.animationPosition = 0.5;
      expect(visualViewerService.animationPosition).toEqual(0.5);

      expect(animationPlayerPropertySpy).toHaveBeenCalledTimes(1);
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(1);
      expect(animationPlayerSetTimeSpy).toHaveBeenCalledTimes(1);
      expect(animationPlayerSetTimeSpy).toHaveBeenCalledWith(2.5, false);
    });
  });

  describe('animationPlaying', () => {
    it('should do nothing when not running in browser', () => {
      expect(visualViewerService.animationPlaying).toEqual(false);

      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(vi.fn());
      const isBrowserSpy = vi
        .spyOn(windowRef, 'isBrowser')
        .mockReturnValue(false);
      visualViewerService.animationPlaying = true;
      expect(isBrowserSpy).toHaveBeenCalledTimes(1);
      expect(visualViewerService.animationPlaying).toEqual(false);
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(0);
    });

    it('should not do anything when the value has not changed', () => {
      expect(visualViewerService.animationPlaying).toEqual(false);

      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(vi.fn());

      visualViewerService.animationPlaying = false;

      expect(visualViewerService.animationPlaying).toEqual(false);
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(0);
    });

    it('when the value is being set to true and the animation position is at end of animation, play from the beginning', () => {
      expect(visualViewerService.animationPlaying).toEqual(false);
      const mockExecuteWhenSceneLoaded = (callback: () => void) => {
        callback();
      };
      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(mockExecuteWhenSceneLoaded);

      const getAnimationPositionPropertySpy = vi
        .spyOn(visualViewerService, 'animationPosition', 'get')
        .mockReturnValue(1); // at end position

      const getAnimationPlayerSetTimeSpy = vi
        .spyOn(visualViewerService as any, 'animationPlayerSetTime')
        .mockImplementation(vi.fn());

      const mockAnimationPlayer = {
        play: () => {},
        stop: () => {},
      };

      const getAnimationPlayerProperty = vi
        .spyOn(visualViewerService as any, 'animationPlayer', 'get')
        .mockReturnValue(mockAnimationPlayer);

      const playSpy = vi
        .spyOn(mockAnimationPlayer, 'play')
        .mockImplementation(vi.fn());
      const stopSpy = vi
        .spyOn(mockAnimationPlayer, 'stop')
        .mockImplementation(vi.fn());

      const animationPlayingChangeEmitSpy = vi
        .spyOn(visualViewerService.animationPlayingChange, 'emit')
        .mockImplementation(vi.fn());

      visualViewerService.animationPlaying = true;

      expect(visualViewerService.animationPlaying).toEqual(true);
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(1);
      expect(getAnimationPositionPropertySpy).toHaveBeenCalledTimes(1);
      expect(getAnimationPlayerProperty).toHaveBeenCalled();
      expect(getAnimationPlayerSetTimeSpy).toHaveBeenCalledTimes(1);
      expect(getAnimationPlayerSetTimeSpy).toHaveBeenCalledWith(0, false); // Set to start position
      expect(playSpy).toHaveBeenCalledTimes(1);
      expect(stopSpy).toHaveBeenCalledTimes(0);
      expect(animationPlayingChangeEmitSpy).toHaveBeenCalledTimes(1);
      expect(animationPlayingChangeEmitSpy).toHaveBeenCalledWith(true);
    });

    it('when the value is being set to true and the animation position is not at end of animation, play from the current position', () => {
      expect(visualViewerService.animationPlaying).toEqual(false);
      const mockExecuteWhenSceneLoaded = (callback: () => void) => {
        callback();
      };
      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(mockExecuteWhenSceneLoaded);

      const getAnimationPositionPropertySpy = vi
        .spyOn(visualViewerService, 'animationPosition', 'get')
        .mockReturnValue(0.75);

      const getAnimationPlayerSetTimeSpy = vi
        .spyOn(visualViewerService as any, 'animationPlayerSetTime')
        .mockImplementation(vi.fn());

      const mockAnimationPlayer = {
        play: () => {},
        stop: () => {},
      };

      const getAnimationPlayerProperty = vi
        .spyOn(visualViewerService as any, 'animationPlayer', 'get')
        .mockReturnValue(mockAnimationPlayer);

      const playSpy = vi
        .spyOn(mockAnimationPlayer, 'play')
        .mockImplementation(vi.fn());
      const stopSpy = vi
        .spyOn(mockAnimationPlayer, 'stop')
        .mockImplementation(vi.fn());

      const animationPlayingChangeEmitSpy = vi
        .spyOn(visualViewerService.animationPlayingChange, 'emit')
        .mockImplementation(vi.fn());

      visualViewerService.animationPlaying = true;

      expect(visualViewerService.animationPlaying).toEqual(true);
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(1);
      expect(getAnimationPositionPropertySpy).toHaveBeenCalledTimes(1);
      expect(getAnimationPlayerProperty).toHaveBeenCalled();
      expect(getAnimationPlayerSetTimeSpy).toHaveBeenCalledTimes(0);
      expect(playSpy).toHaveBeenCalledTimes(1);
      expect(stopSpy).toHaveBeenCalledTimes(0);
      expect(animationPlayingChangeEmitSpy).toHaveBeenCalledTimes(1);
      expect(animationPlayingChangeEmitSpy).toHaveBeenCalledWith(true);
    });

    it('when the value is being set to false, pause the animation playback', () => {
      visualViewerService['_animationPlaying'] = true;
      expect(visualViewerService.animationPlaying).toEqual(true);

      const mockExecuteWhenSceneLoaded = (callback: () => void) => {
        callback();
      };
      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(mockExecuteWhenSceneLoaded);

      const getAnimationPositionPropertySpy = vi
        .spyOn(visualViewerService, 'animationPosition', 'get')
        .mockReturnValue(0.75);

      const getAnimationPlayerSetTimeSpy = vi
        .spyOn(visualViewerService as any, 'animationPlayerSetTime')
        .mockImplementation(vi.fn());

      const mockAnimationPlayer = {
        play: () => {},
        stop: () => {},
      };

      const getAnimationPlayerProperty = vi
        .spyOn(visualViewerService as any, 'animationPlayer', 'get')
        .mockReturnValue(mockAnimationPlayer);

      const playSpy = vi
        .spyOn(mockAnimationPlayer, 'play')
        .mockImplementation(vi.fn());
      const stopSpy = vi
        .spyOn(mockAnimationPlayer, 'stop')
        .mockImplementation(vi.fn());

      const animationPlayingChangeEmitSpy = vi
        .spyOn(visualViewerService.animationPlayingChange, 'emit')
        .mockImplementation(vi.fn());

      visualViewerService.animationPlaying = false;

      expect(visualViewerService.animationPlaying).toEqual(false);
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(1);
      expect(getAnimationPositionPropertySpy).toHaveBeenCalledTimes(0);
      expect(getAnimationPlayerProperty).toHaveBeenCalled();
      expect(getAnimationPlayerSetTimeSpy).toHaveBeenCalledTimes(0);
      expect(playSpy).toHaveBeenCalledTimes(0);
      expect(stopSpy).toHaveBeenCalledTimes(1);
      expect(animationPlayingChangeEmitSpy).toHaveBeenCalledTimes(1);
      expect(animationPlayingChangeEmitSpy).toHaveBeenCalledWith(false);
    });
  });

  describe('navigationMode', () => {
    it('should do nothing when not running in browser', () => {
      visualViewerService['_navigationMode'] = NavigationMode.Zoom;
      expect(visualViewerService.navigationMode).toEqual(NavigationMode.Zoom);

      const spyOnExecuteWhenSceneLoaded = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(vi.fn());
      const isBrowserSpy = vi
        .spyOn(windowRef, 'isBrowser')
        .mockReturnValue(false);
      visualViewerService.navigationMode = NavigationMode.Pan;
      expect(isBrowserSpy).toHaveBeenCalledTimes(1);
      expect(visualViewerService['_navigationMode']).toEqual(
        NavigationMode.Zoom
      );
      expect(spyOnExecuteWhenSceneLoaded).toHaveBeenCalledTimes(0);
    });

    it('should not do anything when the value has not changed', () => {
      visualViewerService['_navigationMode'] = NavigationMode.Zoom;
      expect(visualViewerService.navigationMode).toEqual(NavigationMode.Zoom);

      const spyOnExecuteWhenSceneLoaded = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(vi.fn());
      visualViewerService.navigationMode = NavigationMode.Zoom;
      expect(visualViewerService.navigationMode).toEqual(NavigationMode.Zoom);
      expect(spyOnExecuteWhenSceneLoaded).toHaveBeenCalledTimes(0);
    });

    it('should set navigation mode when value has changed', () => {
      // sap.ui.vk library will have a public API to set the navigation mode in a future UI5 version
      visualViewerService['_navigationMode'] = NavigationMode.Zoom;
      expect(visualViewerService.navigationMode).toEqual(NavigationMode.Zoom);

      const mockExecuteWhenSceneLoaded = (callback: () => void) => {
        callback();
      };
      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(mockExecuteWhenSceneLoaded);

      const mockDrawerToolbar = {
        setNavigationMode: (_navigationMode: NavigationMode) => {},
      };

      const mockViewportImplementation = {};
      const mockViewport = {
        getImplementation: () => {
          return mockViewportImplementation;
        },
      };

      const getDrawerToolbarPropertySpy = vi
        .spyOn(visualViewerService as any, 'drawerToolbar', 'get')
        .mockReturnValue(mockDrawerToolbar);

      const getViewportPropertySpy = vi
        .spyOn(visualViewerService as any, 'viewport', 'get')
        .mockReturnValue(mockViewport);

      const mockDrawerToolbar_setNavigationMode = vi
        .spyOn(mockDrawerToolbar, 'setNavigationMode')
        .mockImplementation(vi.fn());

      visualViewerService.navigationMode = NavigationMode.Pan;

      expect(visualViewerService.navigationMode).toEqual(NavigationMode.Pan);
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(1);
      expect(getDrawerToolbarPropertySpy).toHaveBeenCalled();
      expect(getViewportPropertySpy).toHaveBeenCalled();
      expect(mockDrawerToolbar_setNavigationMode).toHaveBeenCalledTimes(1);
      expect(mockDrawerToolbar_setNavigationMode).toHaveBeenCalledWith(
        NavigationMode.Pan
      );
    });
  });

  describe('isolateModeEnabled', () => {
    it('should do nothing when not running in browser', () => {
      expect(visualViewerService.isolateModeEnabled).toEqual(false);

      const visualViewerServiceExecuteWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(vi.fn());

      const isBrowserSpy = vi
        .spyOn(windowRef, 'isBrowser')
        .mockReturnValue(false);
      visualViewerService.isolateModeEnabled = true;
      expect(isBrowserSpy).toHaveBeenCalledTimes(1);

      expect(visualViewerService.isolateModeEnabled).toEqual(false);
      expect(
        visualViewerServiceExecuteWhenSceneLoadedSpy
      ).toHaveBeenCalledTimes(0);
    });

    it('should do nothing when value has not changed', () => {
      expect(visualViewerService.isolateModeEnabled).toEqual(false);

      const visualViewerServiceExecuteWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(vi.fn());

      visualViewerService.isolateModeEnabled = false;

      expect(visualViewerService.isolateModeEnabled).toEqual(false);
      expect(
        visualViewerServiceExecuteWhenSceneLoadedSpy
      ).toHaveBeenCalledTimes(0);
    });

    it('should save view info, call isolateNodes, passing selected nodes and emit isolateModeEnabledChange if isolate mode being enabled when in 2D mode', () => {
      expect(visualViewerService.isolateModeEnabled).toEqual(false);

      const mockExecuteWhenSceneLoaded = (callback: () => void) => {
        callback();
      };
      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(mockExecuteWhenSceneLoaded);

      const mockViewInfo = {};
      const mockViewport = {
        getViewInfo: (query?: {
          camera?:
            | boolean
            | {
                matrices?: boolean;
                useTransitionCamera?: boolean;
              };

          animation?: boolean;

          visibility?:
            | boolean
            | {
                mode?: VisibilityMode;
              };
          selection?: boolean | object;
        }) => {
          expect(query).toBeTruthy();
          expect(query?.camera).toEqual(true);
          expect(query?.visibility).toEqual(true);
          expect(query?.animation).toBeUndefined();
          expect(query?.selection).toBeUndefined();
          return mockViewInfo;
        },
      };

      const getViewportPropertySpy = vi
        .spyOn(visualViewerService as any, 'viewport', 'get')
        .mockReturnValue(mockViewport);

      const getViewInfoSpy = vi.spyOn(mockViewport, 'getViewInfo');

      const setVisualViewerServiceViewPriorToIsolateViewInfoSpy = vi
        .spyOn(visualViewerService as any, 'viewPriorToIsolateViewInfo', 'set')
        .mockImplementation(vi.fn());

      const is2DPropertySpy = vi
        .spyOn(visualViewerService, 'is2D', 'get')
        .mockReturnValue(true);

      const mockNodeRef1 = {};
      const mockNodeRef2 = {};
      const selectedNodeRefs = [mockNodeRef1, mockNodeRef2];

      const mockViewStateManager = {
        enumerateSelection: (callback: (nodeRef: NodeRef) => void): void => {
          selectedNodeRefs.forEach(callback);
        },
      };

      const isolateNodesSpy = vi
        .spyOn(visualViewerService as any, 'isolateNodes')
        .mockImplementation(vi.fn());

      const getViewStateManagerPropertySpy = vi
        .spyOn(visualViewerService as any, 'viewStateManager', 'get')
        .mockReturnValue(mockViewStateManager);

      const isolateModeEnabledChangeEmitSpy = vi
        .spyOn(visualViewerService['isolateModeEnabledChange'], 'emit')
        .mockImplementation(vi.fn());

      visualViewerService.isolateModeEnabled = true;

      expect(visualViewerService.isolateModeEnabled).toEqual(true);
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(1);
      expect(getViewportPropertySpy).toHaveBeenCalledTimes(1);
      expect(getViewInfoSpy).toHaveBeenCalledTimes(1);
      expect(
        setVisualViewerServiceViewPriorToIsolateViewInfoSpy
      ).toHaveBeenCalledTimes(1);
      expect(
        setVisualViewerServiceViewPriorToIsolateViewInfoSpy
      ).toHaveBeenCalledWith(mockViewInfo);
      expect(is2DPropertySpy).toHaveBeenCalledTimes(1);
      expect(getViewStateManagerPropertySpy).toHaveBeenCalledTimes(1);
      expect(isolateNodesSpy).toHaveBeenCalledTimes(1);
      expect(isolateNodesSpy).toHaveBeenCalledWith(selectedNodeRefs);
      expect(isolateModeEnabledChangeEmitSpy).toHaveBeenCalledTimes(1);
    });

    it('should save view info, call isolateNodes, passing outlined nodes and emit isolateModeEnabledChange if isolate mode being enabled when in 3D mode', () => {
      expect(visualViewerService.isolateModeEnabled).toEqual(false);

      const mockExecuteWhenSceneLoaded = (callback: () => void) => {
        callback();
      };
      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(mockExecuteWhenSceneLoaded);

      const mockViewInfo = {};
      const mockViewport = {
        getViewInfo: (query?: {
          camera?:
            | boolean
            | {
                matrices?: boolean;
                useTransitionCamera?: boolean;
              };

          animation?: boolean;

          visibility?:
            | boolean
            | {
                mode?: VisibilityMode;
              };
          selection?: boolean | object;
        }) => {
          expect(query).toBeTruthy();
          expect(query?.camera).toEqual(true);
          expect(query?.visibility).toEqual(true);
          expect(query?.animation).toBeUndefined();
          expect(query?.selection).toBeUndefined();
          return mockViewInfo;
        },
      };

      const getViewportPropertySpy = vi
        .spyOn(visualViewerService as any, 'viewport', 'get')
        .mockReturnValue(mockViewport);

      const getViewInfoSpy = vi.spyOn(mockViewport, 'getViewInfo');

      const setVisualViewerServiceViewPriorToIsolateViewInfoSpy = vi
        .spyOn(visualViewerService as any, 'viewPriorToIsolateViewInfo', 'set')
        .mockImplementation(vi.fn());

      const is2DPropertySpy = vi
        .spyOn(visualViewerService, 'is2D', 'get')
        .mockReturnValue(false);

      const mockNodeRef1 = {};
      const mockNodeRef2 = {};
      const outlinedNodeRefs = [mockNodeRef1, mockNodeRef2];

      const mockViewStateManager = {
        enumerateOutlinedNodes: (
          callback: (nodeRef: NodeRef) => void
        ): void => {
          outlinedNodeRefs.forEach(callback);
        },
      };

      const isolateNodesSpy = vi
        .spyOn(visualViewerService as any, 'isolateNodes')
        .mockImplementation(vi.fn());

      const getViewStateManagerPropertySpy = vi
        .spyOn(visualViewerService as any, 'viewStateManager', 'get')
        .mockReturnValue(mockViewStateManager);

      const isolateModeEnabledChangeEmitSpy = vi
        .spyOn(visualViewerService['isolateModeEnabledChange'], 'emit')
        .mockImplementation(vi.fn());

      visualViewerService.isolateModeEnabled = true;

      expect(visualViewerService.isolateModeEnabled).toEqual(true);
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(1);
      expect(getViewportPropertySpy).toHaveBeenCalledTimes(1);
      expect(getViewInfoSpy).toHaveBeenCalledTimes(1);
      expect(
        setVisualViewerServiceViewPriorToIsolateViewInfoSpy
      ).toHaveBeenCalledTimes(1);
      expect(
        setVisualViewerServiceViewPriorToIsolateViewInfoSpy
      ).toHaveBeenCalledWith(mockViewInfo);
      expect(is2DPropertySpy).toHaveBeenCalledTimes(1);
      expect(getViewStateManagerPropertySpy).toHaveBeenCalledTimes(1);
      expect(isolateNodesSpy).toHaveBeenCalledTimes(1);
      expect(isolateNodesSpy).toHaveBeenCalledWith(outlinedNodeRefs);
      expect(isolateModeEnabledChangeEmitSpy).toHaveBeenCalledTimes(1);
    });

    it('should restore view info that was saved on entering isolate mode and emit isolateModeEnabledChange if isolate mode being exited', () => {
      visualViewerService['_isolateModeEnabled'] = true;
      expect(visualViewerService.isolateModeEnabled).toEqual(true);

      const mockExecuteWhenSceneLoaded = (callback: () => void) => {
        callback();
      };
      const executeWhenSceneLoadedSpy = vi
        .spyOn(visualViewerService as any, 'executeWhenSceneLoaded')
        .mockImplementation(mockExecuteWhenSceneLoaded);

      const mockViewInfo = {};

      const mockViewport = {
        setViewInfo: (_viewInfo: any, _flyToDuration: number) => {},
      };

      const setViewInfoSpy = vi
        .spyOn(mockViewport, 'setViewInfo')
        .mockImplementation(vi.fn());

      const getViewPriorToIsolateViewInfoPropertySpy = vi
        .spyOn(visualViewerService as any, 'viewPriorToIsolateViewInfo', 'get')
        .mockReturnValue(mockViewInfo);

      const getViewportPropertySpy = vi
        .spyOn(visualViewerService as any, 'viewport', 'get')
        .mockReturnValue(mockViewport);

      const isolateModeEnabledChangeEmitSpy = vi
        .spyOn(visualViewerService['isolateModeEnabledChange'], 'emit')
        .mockImplementation(vi.fn());

      visualViewerService.isolateModeEnabled = false;

      expect(visualViewerService.isolateModeEnabled).toEqual(false);
      expect(executeWhenSceneLoadedSpy).toHaveBeenCalledTimes(1);
      expect(getViewportPropertySpy).toHaveBeenCalledTimes(1);
      expect(getViewPriorToIsolateViewInfoPropertySpy).toHaveBeenCalledTimes(1);
      expect(setViewInfoSpy).toHaveBeenCalledTimes(1);
      expect(setViewInfoSpy).toHaveBeenCalledWith(
        mockViewInfo,
        visualViewerService['DEFAULT_FLY_TO_DURATION']
      );
      expect(isolateModeEnabledChangeEmitSpy).toHaveBeenCalledTimes(1);
    });
  });

  describe('is2D', () => {
    it('should return value set by setIs2D', () => {
      const setIs2D = visualViewerService['setIs2D'].bind(visualViewerService);

      setIs2D(true);
      expect(visualViewerService.is2D).toEqual(true);

      setIs2D(false);
      expect(visualViewerService.is2D).toEqual(false);
    });
  });

  describe('viewportReady', () => {
    it('should return value set by setViewportReady', () => {
      expect(visualViewerService.viewportReady).toEqual(false);

      const setViewportReady =
        visualViewerService['setViewportReady'].bind(visualViewerService);

      setViewportReady(true);
      expect(visualViewerService.viewportReady).toEqual(true);

      setViewportReady(false);
      expect(visualViewerService.viewportReady).toEqual(false);
    });
  });

  describe('setViewportReady', () => {
    it('should not do anything if value has not changed', () => {
      expect(visualViewerService.viewportReady).toEqual(false);

      const setViewportReady =
        visualViewerService['setViewportReady'].bind(visualViewerService);

      const viewportReadyChangeEmitSpy = vi
        .spyOn(visualViewerService.viewportReadyChange, 'emit')
        .mockImplementation(vi.fn());
      setViewportReady(false);

      expect(viewportReadyChangeEmitSpy).toHaveBeenCalledTimes(0);
    });

    it('should emit viewportReadyChange when value has changed', () => {
      expect(visualViewerService.viewportReady).toEqual(false);

      const setViewportReady =
        visualViewerService['setViewportReady'].bind(visualViewerService);

      const viewportReadyChangeEmitSpy = vi
        .spyOn(visualViewerService.viewportReadyChange, 'emit')
        .mockImplementation(vi.fn());
      setViewportReady(true);

      expect(viewportReadyChangeEmitSpy).toHaveBeenCalledTimes(1);
      expect(viewportReadyChangeEmitSpy).toHaveBeenCalledWith(true);
    });
  });

  describe('activateHomeView', () => {
    it('should do nothing when not running in browser', () => {
      const getIs2DPropertySpy = vi
        .spyOn(visualViewerService, 'is2D', 'get')
        .mockReturnValue(true);

      const mockViewport = {
        zoomTo: (
          what: ZoomTo | ZoomTo[],
          nodeRef: any,
          crossFadeSeconds: float,
          margin: float
        ) => {
          expect(what).toEqual(ZoomTo.All);
          expect(nodeRef).toEqual(null);
          expect(crossFadeSeconds).toEqual(
            visualViewerService['flyToDurationInSeconds']
          );
          expect(margin).toEqual(visualViewerService['zoomToMargin']);
        },
      };

      const getViewportPropertySpy = vi
        .spyOn(visualViewerService as any, 'viewport', 'get')
        .mockReturnValue(mockViewport);

      const zoomToSpy = vi.spyOn(mockViewport, 'zoomTo');

      const getIsolateModeEnabledPropertySpy = vi
        .spyOn(visualViewerService, 'isolateModeEnabled', 'get')
        .mockReturnValue(false);

      const isolateModeEnabledChange =
        visualViewerService['isolateModeEnabledChange'];
      const isolateModeEnabledChangeEmitSpy = vi
        .spyOn(isolateModeEnabledChange, 'emit')
        .mockImplementation(vi.fn());

      const isBrowserSpy = vi
        .spyOn(windowRef, 'isBrowser')
        .mockReturnValue(false);
      visualViewerService.activateHomeView();
      expect(isBrowserSpy).toHaveBeenCalledTimes(1);

      expect(getIs2DPropertySpy).toHaveBeenCalledTimes(0);
      expect(getViewportPropertySpy).toHaveBeenCalledTimes(0);
      expect(zoomToSpy).toHaveBeenCalledTimes(0);
      expect(getIsolateModeEnabledPropertySpy).toHaveBeenCalledTimes(0);
      expect(isolateModeEnabledChangeEmitSpy).toHaveBeenCalledTimes(0);
    });

    it('should zoom to all if in 2D mode', () => {
      const getIs2DPropertySpy = vi
        .spyOn(visualViewerService, 'is2D', 'get')
        .mockReturnValue(true);

      const mockViewport = {
        zoomTo: (
          what: ZoomTo | ZoomTo[],
          nodeRef: any,
          crossFadeSeconds: float,
          margin: float
        ) => {
          expect(what).toEqual(ZoomTo.All);
          expect(nodeRef).toEqual(null);
          expect(crossFadeSeconds).toEqual(
            visualViewerService['flyToDurationInSeconds']
          );
          expect(margin).toEqual(visualViewerService['zoomToMargin']);
        },
      };

      const getViewportPropertySpy = vi
        .spyOn(visualViewerService as any, 'viewport', 'get')
        .mockReturnValue(mockViewport);

      const zoomToSpy = vi.spyOn(mockViewport, 'zoomTo');

      // We don't support isolate mode in 2D
      const getIsolateModeEnabledPropertySpy = vi
        .spyOn(visualViewerService, 'isolateModeEnabled', 'get')
        .mockReturnValue(false);

      const isolateModeEnabledChange =
        visualViewerService['isolateModeEnabledChange'];
      const isolateModeEnabledChangeEmitSpy = vi
        .spyOn(isolateModeEnabledChange, 'emit')
        .mockImplementation(vi.fn());

      visualViewerService.activateHomeView();

      expect(getIs2DPropertySpy).toHaveBeenCalledTimes(1);
      expect(getViewportPropertySpy).toHaveBeenCalledTimes(1);
      expect(zoomToSpy).toHaveBeenCalledTimes(1);
      expect(getIsolateModeEnabledPropertySpy).toHaveBeenCalledTimes(1);
      expect(isolateModeEnabledChangeEmitSpy).toHaveBeenCalledTimes(0);
    });

    it('should call setViewInfo using saved initial view info if in 3D mode and not in isolate mode', () => {
      const getIs2DPropertySpy = vi
        .spyOn(visualViewerService, 'is2D', 'get')
        .mockReturnValue(false);

      const mockViewport = {
        setViewInfo: (_viewInfo: any, _flyToDuration: number) => {},
      };

      const getViewportPropertySpy = vi
        .spyOn(visualViewerService as any, 'viewport', 'get')
        .mockReturnValue(mockViewport);

      const mockInitialViewInfo = {};
      const getInitialViewInfoPropertySpy = vi
        .spyOn(visualViewerService as any, 'initialViewInfo', 'get')
        .mockReturnValue(mockInitialViewInfo);
      const getFlyToDurationInSecondsPropertySpy = vi.spyOn(
        visualViewerService as any,
        'flyToDurationInSeconds',
        'get'
      );

      const setViewInfoSpy = vi
        .spyOn(mockViewport, 'setViewInfo')
        .mockImplementation(vi.fn());

      const getIsolateModeEnabledPropertySpy = vi
        .spyOn(visualViewerService, 'isolateModeEnabled', 'get')
        .mockReturnValue(false);

      const isolateModeEnabledChange =
        visualViewerService['isolateModeEnabledChange'];
      const isolateModeEnabledChangeEmitSpy = vi
        .spyOn(isolateModeEnabledChange, 'emit')
        .mockImplementation(vi.fn());

      visualViewerService.activateHomeView();

      expect(getIs2DPropertySpy).toHaveBeenCalledTimes(1);
      expect(getViewportPropertySpy).toHaveBeenCalledTimes(1);
      expect(getInitialViewInfoPropertySpy).toHaveBeenCalledTimes(1);
      expect(getFlyToDurationInSecondsPropertySpy).toHaveBeenCalledTimes(1);
      expect(setViewInfoSpy).toHaveBeenCalledTimes(1);
      expect(getIsolateModeEnabledPropertySpy).toHaveBeenCalledTimes(1);
      expect(isolateModeEnabledChangeEmitSpy).toHaveBeenCalledTimes(0);
    });

    it('should call setViewInfo using saved initial view info if in 3D mode and exit out of isolate mode if in isolate mode', () => {
      const getIs2DPropertySpy = vi
        .spyOn(visualViewerService, 'is2D', 'get')
        .mockReturnValue(false);

      const mockViewport = {
        setViewInfo: (_viewInfo: any, _flyToDuration: number) => {},
      };

      const getViewportPropertySpy = vi
        .spyOn(visualViewerService as any, 'viewport', 'get')
        .mockReturnValue(mockViewport);

      const mockInitialViewInfo = {};
      const getInitialViewInfoPropertySpy = vi
        .spyOn(visualViewerService as any, 'initialViewInfo', 'get')
        .mockReturnValue(mockInitialViewInfo);
      const getFlyToDurationInSecondsPropertySpy = vi.spyOn(
        visualViewerService as any,
        'flyToDurationInSeconds',
        'get'
      );

      const setViewInfoSpy = vi
        .spyOn(mockViewport, 'setViewInfo')
        .mockImplementation(vi.fn());

      const getIsolateModeEnabledPropertySpy = vi
        .spyOn(visualViewerService, 'isolateModeEnabled', 'get')
        .mockReturnValue(true);

      const isolateModeEnabledChange =
        visualViewerService['isolateModeEnabledChange'];
      const isolateModeEnabledChangeEmitSpy = vi
        .spyOn(isolateModeEnabledChange, 'emit')
        .mockImplementation(vi.fn());

      visualViewerService.activateHomeView();

      expect(getIs2DPropertySpy).toHaveBeenCalledTimes(1);
      expect(getViewportPropertySpy).toHaveBeenCalledTimes(1);
      expect(getInitialViewInfoPropertySpy).toHaveBeenCalledTimes(1);
      expect(getFlyToDurationInSecondsPropertySpy).toHaveBeenCalledTimes(1);
      expect(setViewInfoSpy).toHaveBeenCalledTimes(1);
      expect(getIsolateModeEnabledPropertySpy).toHaveBeenCalledTimes(1);
      expect(isolateModeEnabledChangeEmitSpy).toHaveBeenCalledTimes(1);
      expect(isolateModeEnabledChangeEmitSpy).toHaveBeenCalledWith(false);
      expect(visualViewerService['_isolateModeEnabled']).toEqual(false);
    });
  });

  describe('playAnimation', () => {
    it('should do nothing when not running in browser', () => {
      const setAnimationPlayingPropertySpy = vi
        .spyOn(visualViewerService, 'animationPlaying', 'set')
        .mockImplementation(vi.fn());
      const isBrowserSpy = vi
        .spyOn(windowRef, 'isBrowser')
        .mockReturnValue(false);
      visualViewerService.playAnimation();
      expect(isBrowserSpy).toHaveBeenCalledTimes(1);
      expect(setAnimationPlayingPropertySpy).toHaveBeenCalledTimes(0);
    });

    it('should set animationPlaying property to true', () => {
      const setAnimationPlayingPropertySpy = vi
        .spyOn(visualViewerService, 'animationPlaying', 'set')
        .mockImplementation(vi.fn());

      visualViewerService.playAnimation();

      expect(setAnimationPlayingPropertySpy).toHaveBeenCalledTimes(1);
      expect(setAnimationPlayingPropertySpy).toHaveBeenCalledWith(true);
    });
  });

  describe('pauseAnimation', () => {
    it('should do nothing when not running in browser', () => {
      const setAnimationPlayingPropertySpy = vi
        .spyOn(visualViewerService, 'animationPlaying', 'set')
        .mockImplementation(vi.fn());
      const isBrowserSpy = vi
        .spyOn(windowRef, 'isBrowser')
        .mockReturnValue(false);
      visualViewerService.pauseAnimation();
      expect(isBrowserSpy).toHaveBeenCalledTimes(1);
      expect(setAnimationPlayingPropertySpy).toHaveBeenCalledTimes(0);
    });

    it('should set animationPlaying property to false', () => {
      const setAnimationPlayingPropertySpy = vi
        .spyOn(visualViewerService, 'animationPlaying', 'set')
        .mockImplementation(vi.fn());

      visualViewerService.pauseAnimation();

      expect(setAnimationPlayingPropertySpy).toHaveBeenCalledTimes(1);
      expect(setAnimationPlayingPropertySpy).toHaveBeenCalledWith(false);
    });
  });

  describe('setInitialProperties', () => {
    it('should set initial values when values have not been set', () => {
      expect(visualViewerService.backgroundTopColor).toBeUndefined();
      expect(visualViewerService.backgroundBottomColor).toBeUndefined();
      expect(visualViewerService.hotspotSelectionColor).toBeUndefined();
      expect(visualViewerService.showAllHotspotsColor).toBeUndefined();
      expect(visualViewerService.outlineColor).toBeUndefined();
      expect(visualViewerService.outlineWidth).toBeUndefined();
      expect(visualViewerService.selectionMode).toBeUndefined();
      expect(visualViewerService.showAllHotspotsEnabled).toBeUndefined();
      expect(visualViewerService.navigationMode).toBeUndefined();
      expect(visualViewerService.selectedProductCodes).toBeUndefined();

      vi.spyOn(visualViewerService, 'is2D', 'get').mockReturnValue(false);

      const setVisualViewerServiceBackgroundTopColorPropertySpy = vi
        .spyOn(visualViewerService, 'backgroundTopColor', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceBackgroundBottomColorPropertySpy = vi
        .spyOn(visualViewerService, 'backgroundBottomColor', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceHotspotSelectionColorPropertySpy = vi
        .spyOn(visualViewerService, 'hotspotSelectionColor', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceShowAllHotspotsColorPropertySpy = vi
        .spyOn(visualViewerService, 'showAllHotspotsColor', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceOutlineColorPropertySpy = vi
        .spyOn(visualViewerService, 'outlineColor', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceOutlineWidthPropertySpy = vi
        .spyOn(visualViewerService, 'outlineWidth', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceSelectionModePropertySpy = vi
        .spyOn(visualViewerService, 'selectionMode', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceShowAllHotspotsEnabledPropertySpy = vi
        .spyOn(visualViewerService, 'showAllHotspotsEnabled', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceNavigationModePropertySpy = vi
        .spyOn(visualViewerService, 'navigationMode', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceSelectedProductCodesPropertySpy = vi
        .spyOn(visualViewerService, 'selectedProductCodes', 'set')
        .mockImplementation(vi.fn());

      const setInitialPropertyValues =
        visualViewerService['setInitialPropertyValues'].bind(
          visualViewerService
        );

      setInitialPropertyValues();

      expect(
        setVisualViewerServiceBackgroundTopColorPropertySpy
      ).toHaveBeenCalledWith(
        visualViewerService['DEFAULT_BACKGROUND_TOP_COLOR']
      );
      expect(
        setVisualViewerServiceBackgroundBottomColorPropertySpy
      ).toHaveBeenCalledWith(
        visualViewerService['DEFAULT_BACKGROUND_BOTTOM_COLOR']
      );
      expect(
        setVisualViewerServiceHotspotSelectionColorPropertySpy
      ).toHaveBeenCalledWith(
        visualViewerService['DEFAULT_HOTSPOT_SELECTION_HIGHLIGHT_COLOR']
      );
      expect(
        setVisualViewerServiceShowAllHotspotsColorPropertySpy
      ).toHaveBeenCalledWith(
        visualViewerService['DEFAULT_SHOW_ALL_HOTSPOTS_COLOR']
      );
      expect(
        setVisualViewerServiceOutlineColorPropertySpy
      ).toHaveBeenCalledWith(visualViewerService['DEFAULT_OUTLINE_COLOR']);
      expect(
        setVisualViewerServiceOutlineWidthPropertySpy
      ).toHaveBeenCalledWith(visualViewerService['DEFAULT_OUTLINE_WIDTH']);
      expect(
        setVisualViewerServiceSelectionModePropertySpy
      ).toHaveBeenCalledWith(visualViewerService['DEFAULT_SELECTION_MODE']);
      expect(
        setVisualViewerServiceShowAllHotspotsEnabledPropertySpy
      ).toHaveBeenCalledWith(
        visualViewerService['DEFAULT_SHOW_ALL_HOTSPOTS_ENABLED']
      );
      expect(
        setVisualViewerServiceNavigationModePropertySpy
      ).toHaveBeenCalledWith(NavigationMode.Turntable);
      expect(
        setVisualViewerServiceSelectedProductCodesPropertySpy
      ).toHaveBeenCalledWith([]);
    });

    it('should default to Pan navigation mode in 2D mode if a navigation mode has not been set', () => {
      visualViewerService.navigationMode = NavigationMode.Turntable; // Not usable in 2D mode

      vi.spyOn(visualViewerService, 'is2D', 'get').mockReturnValue(true);

      const setVisualViewerServiceBackgroundTopColorPropertySpy = vi
        .spyOn(visualViewerService, 'backgroundTopColor', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceBackgroundBottomColorPropertySpy = vi
        .spyOn(visualViewerService, 'backgroundBottomColor', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceHotspotSelectionColorPropertySpy = vi
        .spyOn(visualViewerService, 'hotspotSelectionColor', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceShowAllHotspotsColorPropertySpy = vi
        .spyOn(visualViewerService, 'showAllHotspotsColor', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceOutlineColorPropertySpy = vi
        .spyOn(visualViewerService, 'outlineColor', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceOutlineWidthPropertySpy = vi
        .spyOn(visualViewerService, 'outlineWidth', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceSelectionModePropertySpy = vi
        .spyOn(visualViewerService, 'selectionMode', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceShowAllHotspotsEnabledPropertySpy = vi
        .spyOn(visualViewerService, 'showAllHotspotsEnabled', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceNavigationModePropertySpy = vi
        .spyOn(visualViewerService, 'navigationMode', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceSelectedProductCodesPropertySpy = vi
        .spyOn(visualViewerService, 'selectedProductCodes', 'set')
        .mockImplementation(vi.fn());

      const setInitialPropertyValues =
        visualViewerService['setInitialPropertyValues'].bind(
          visualViewerService
        );

      setInitialPropertyValues();

      expect(
        setVisualViewerServiceBackgroundTopColorPropertySpy
      ).toHaveBeenCalledWith(
        visualViewerService['DEFAULT_BACKGROUND_TOP_COLOR']
      );
      expect(
        setVisualViewerServiceBackgroundBottomColorPropertySpy
      ).toHaveBeenCalledWith(
        visualViewerService['DEFAULT_BACKGROUND_BOTTOM_COLOR']
      );
      expect(
        setVisualViewerServiceHotspotSelectionColorPropertySpy
      ).toHaveBeenCalledWith(
        visualViewerService['DEFAULT_HOTSPOT_SELECTION_HIGHLIGHT_COLOR']
      );
      expect(
        setVisualViewerServiceShowAllHotspotsColorPropertySpy
      ).toHaveBeenCalledWith(
        visualViewerService['DEFAULT_SHOW_ALL_HOTSPOTS_COLOR']
      );
      expect(
        setVisualViewerServiceOutlineColorPropertySpy
      ).toHaveBeenCalledWith(visualViewerService['DEFAULT_OUTLINE_COLOR']);
      expect(
        setVisualViewerServiceOutlineWidthPropertySpy
      ).toHaveBeenCalledWith(visualViewerService['DEFAULT_OUTLINE_WIDTH']);
      expect(
        setVisualViewerServiceSelectionModePropertySpy
      ).toHaveBeenCalledWith(visualViewerService['DEFAULT_SELECTION_MODE']);
      expect(
        setVisualViewerServiceShowAllHotspotsEnabledPropertySpy
      ).toHaveBeenCalledWith(
        visualViewerService['DEFAULT_SHOW_ALL_HOTSPOTS_ENABLED']
      );
      expect(
        setVisualViewerServiceNavigationModePropertySpy
      ).toHaveBeenCalledWith(NavigationMode.Pan);
      expect(
        setVisualViewerServiceSelectedProductCodesPropertySpy
      ).toHaveBeenCalledWith([]);
    });

    it('should default to Pan navigation mode in 2D mode if a navigation mode that is not supported in 2D mode has been set', () => {
      expect(visualViewerService.navigationMode).toBeUndefined();

      vi.spyOn(visualViewerService, 'is2D', 'get').mockReturnValue(true);

      const setVisualViewerServiceBackgroundTopColorPropertySpy = vi
        .spyOn(visualViewerService, 'backgroundTopColor', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceBackgroundBottomColorPropertySpy = vi
        .spyOn(visualViewerService, 'backgroundBottomColor', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceHotspotSelectionColorPropertySpy = vi
        .spyOn(visualViewerService, 'hotspotSelectionColor', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceShowAllHotspotsColorPropertySpy = vi
        .spyOn(visualViewerService, 'showAllHotspotsColor', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceOutlineColorPropertySpy = vi
        .spyOn(visualViewerService, 'outlineColor', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceOutlineWidthPropertySpy = vi
        .spyOn(visualViewerService, 'outlineWidth', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceSelectionModePropertySpy = vi
        .spyOn(visualViewerService, 'selectionMode', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceShowAllHotspotsEnabledPropertySpy = vi
        .spyOn(visualViewerService, 'showAllHotspotsEnabled', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceNavigationModePropertySpy = vi
        .spyOn(visualViewerService, 'navigationMode', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceSelectedProductCodesPropertySpy = vi
        .spyOn(visualViewerService, 'selectedProductCodes', 'set')
        .mockImplementation(vi.fn());

      const setInitialPropertyValues =
        visualViewerService['setInitialPropertyValues'].bind(
          visualViewerService
        );

      setInitialPropertyValues();

      expect(
        setVisualViewerServiceBackgroundTopColorPropertySpy
      ).toHaveBeenCalledWith(
        visualViewerService['DEFAULT_BACKGROUND_TOP_COLOR']
      );
      expect(
        setVisualViewerServiceBackgroundBottomColorPropertySpy
      ).toHaveBeenCalledWith(
        visualViewerService['DEFAULT_BACKGROUND_BOTTOM_COLOR']
      );
      expect(
        setVisualViewerServiceHotspotSelectionColorPropertySpy
      ).toHaveBeenCalledWith(
        visualViewerService['DEFAULT_HOTSPOT_SELECTION_HIGHLIGHT_COLOR']
      );
      expect(
        setVisualViewerServiceShowAllHotspotsColorPropertySpy
      ).toHaveBeenCalledWith(
        visualViewerService['DEFAULT_SHOW_ALL_HOTSPOTS_COLOR']
      );
      expect(
        setVisualViewerServiceOutlineColorPropertySpy
      ).toHaveBeenCalledWith(visualViewerService['DEFAULT_OUTLINE_COLOR']);
      expect(
        setVisualViewerServiceOutlineWidthPropertySpy
      ).toHaveBeenCalledWith(visualViewerService['DEFAULT_OUTLINE_WIDTH']);
      expect(
        setVisualViewerServiceSelectionModePropertySpy
      ).toHaveBeenCalledWith(visualViewerService['DEFAULT_SELECTION_MODE']);
      expect(
        setVisualViewerServiceShowAllHotspotsEnabledPropertySpy
      ).toHaveBeenCalledWith(
        visualViewerService['DEFAULT_SHOW_ALL_HOTSPOTS_ENABLED']
      );
      expect(
        setVisualViewerServiceNavigationModePropertySpy
      ).toHaveBeenCalledWith(NavigationMode.Pan);
      expect(
        setVisualViewerServiceSelectedProductCodesPropertySpy
      ).toHaveBeenCalledWith([]);
    });

    it('should not modify existing valid values', () => {
      visualViewerService.backgroundTopColor = 'red';
      visualViewerService.backgroundBottomColor = 'green';
      visualViewerService.hotspotSelectionColor = 'blue';
      visualViewerService.showAllHotspotsColor = 'yellow';
      visualViewerService.outlineColor = 'black';
      visualViewerService.outlineWidth = 7;
      visualViewerService.selectionMode = SelectionMode.Sticky;
      visualViewerService.showAllHotspotsEnabled = true;
      visualViewerService.navigationMode = NavigationMode.Turntable;
      visualViewerService['_selectedProductCodes'] = ['p1'];

      vi.spyOn(visualViewerService, 'is2D', 'get').mockReturnValue(false);

      const setVisualViewerServiceBackgroundTopColorPropertySpy = vi
        .spyOn(visualViewerService, 'backgroundTopColor', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceBackgroundBottomColorPropertySpy = vi
        .spyOn(visualViewerService, 'backgroundBottomColor', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceHotspotSelectionColorPropertySpy = vi
        .spyOn(visualViewerService, 'hotspotSelectionColor', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceShowAllHotspotsColorPropertySpy = vi
        .spyOn(visualViewerService, 'showAllHotspotsColor', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceOutlineColorPropertySpy = vi
        .spyOn(visualViewerService, 'outlineColor', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceOutlineWidthPropertySpy = vi
        .spyOn(visualViewerService, 'outlineWidth', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceSelectionModePropertySpy = vi
        .spyOn(visualViewerService, 'selectionMode', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceShowAllHotspotsEnabledPropertySpy = vi
        .spyOn(visualViewerService, 'showAllHotspotsEnabled', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceNavigationModePropertySpy = vi
        .spyOn(visualViewerService, 'navigationMode', 'set')
        .mockImplementation(vi.fn());
      const setVisualViewerServiceSelectedProductCodesPropertySpy = vi
        .spyOn(visualViewerService, 'selectedProductCodes', 'set')
        .mockImplementation(vi.fn());

      const setInitialPropertyValues =
        visualViewerService['setInitialPropertyValues'].bind(
          visualViewerService
        );

      setInitialPropertyValues();

      expect(
        setVisualViewerServiceBackgroundTopColorPropertySpy
      ).toHaveBeenCalledTimes(0);
      expect(
        setVisualViewerServiceBackgroundBottomColorPropertySpy
      ).toHaveBeenCalledTimes(0);
      expect(
        setVisualViewerServiceHotspotSelectionColorPropertySpy
      ).toHaveBeenCalledTimes(0);
      expect(
        setVisualViewerServiceShowAllHotspotsColorPropertySpy
      ).toHaveBeenCalledTimes(0);
      expect(
        setVisualViewerServiceOutlineColorPropertySpy
      ).toHaveBeenCalledTimes(0);
      expect(
        setVisualViewerServiceOutlineWidthPropertySpy
      ).toHaveBeenCalledTimes(0);
      expect(
        setVisualViewerServiceSelectionModePropertySpy
      ).toHaveBeenCalledTimes(0);
      expect(
        setVisualViewerServiceShowAllHotspotsEnabledPropertySpy
      ).toHaveBeenCalledTimes(0);
      expect(
        setVisualViewerServiceNavigationModePropertySpy
      ).toHaveBeenCalledTimes(0);
      expect(
        setVisualViewerServiceSelectedProductCodesPropertySpy
      ).toHaveBeenCalledTimes(0);
    });
  });

  describe('executeWhenSceneLoaded', () => {
    it('should invoke callback when sceneLoadInfo$ produces a SceneLoadInfo with a sceneLoadState of SceneLoadState.Loaded', () => {
      const notStartedSceneLoadInfo = <SceneLoadInfo>{
        sceneLoadState: SceneLoadState.NotStarted,
      };
      const loadingSceneLoadInfo = <SceneLoadInfo>{
        sceneLoadState: SceneLoadState.Loading,
      };
      const loadedSceneLoadInfo = <SceneLoadInfo>{
        sceneLoadState: SceneLoadState.Loaded,
        loadedSceneInfo: <LoadedSceneInfo>{
          sceneId: 'sceneId',
          contentType: ContentType.Model3D,
        },
      };
      const sceneLoadInfos = [
        notStartedSceneLoadInfo,
        loadingSceneLoadInfo,
        loadedSceneLoadInfo,
      ];
      const getSceneLoadInfoPropertySpy = vi
        .spyOn(visualViewerService as any, 'sceneLoadInfo$', 'get')
        .mockReturnValue(from(sceneLoadInfos));

      const callback = vi.fn();
      visualViewerService['executeWhenSceneLoaded'](callback);
      expect(callback).toHaveBeenCalledExactlyOnceWith(
        loadedSceneLoadInfo.loadedSceneInfo
      );

      expect(getSceneLoadInfoPropertySpy).toHaveBeenCalledTimes(1);
    });

    it('should not invoke callback when sceneLoadInfo$ does not produce a SceneLoadInfo with a sceneLoadState of SceneLoadState.Loaded', () => {
      const notStartedSceneLoadInfo = <SceneLoadInfo>{
        sceneLoadState: SceneLoadState.NotStarted,
      };
      const loadingSceneLoadInfo = <SceneLoadInfo>{
        sceneLoadState: SceneLoadState.Loading,
      };
      const loadedSceneLoadInfo = <SceneLoadInfo>{
        sceneLoadState: SceneLoadState.Failed,
        errorMessage: 'something went wrong',
      };
      const sceneLoadInfos = [
        notStartedSceneLoadInfo,
        loadingSceneLoadInfo,
        loadedSceneLoadInfo,
      ];
      const getSceneLoadInfoPropertySpy = vi
        .spyOn(visualViewerService as any, 'sceneLoadInfo$', 'get')
        .mockReturnValue(from(sceneLoadInfos));

      const callback = vi.fn();
      visualViewerService['executeWhenSceneLoaded'](callback);
      expect(callback).not.toHaveBeenCalled();

      expect(getSceneLoadInfoPropertySpy).toHaveBeenCalledTimes(1);
    });
  });

  describe('getLeafDescendants', () => {
    it('should return leaf level descendant NodeRefs (treating closed nodes as nodes without children)', () => {
      const mockNodeRef: FakeNodeRef = {
        id: 'a',
        closed: false,
        contentType: NodeContentType.Regular,
        children: [
          {
            id: 'b',
            closed: false,
            contentType: NodeContentType.Regular,
            children: [
              {
                id: 'c',
                closed: true,
                contentType: NodeContentType.Regular,
                children: [
                  {
                    id: 'f',
                    closed: false,
                    contentType: NodeContentType.Regular,
                    children: [],
                  },
                ],
              },
              {
                id: 'd',
                closed: false,
                contentType: NodeContentType.Regular,
                children: [],
              },
            ],
          },
          {
            id: 'e',
            contentType: NodeContentType.Regular,
            closed: false,
            children: [],
          },
        ],
      };

      const mockNodeHierarchy = {
        getChildren: (nodeRef: FakeNodeRef, stepIntoClosedNodes: boolean) => {
          return stepIntoClosedNodes || !nodeRef.closed
            ? nodeRef.children.slice()
            : [];
        },
        getNodeContentType: (nodeRef: FakeNodeRef) => nodeRef.contentType,
      };

      vi.spyOn(
        visualViewerService as any,
        'nodeHierarchy',
        'get'
      ).mockReturnValue(mockNodeHierarchy);

      const leafNodeRefs: FakeNodeRef[] = [];
      const descendentLeafNodesRefs = visualViewerService['getLeafDescendants'](
        mockNodeRef,
        leafNodeRefs
      );

      expect(descendentLeafNodesRefs).toEqual(leafNodeRefs);
      expect(descendentLeafNodesRefs.length).toEqual(3);
      expect(descendentLeafNodesRefs[0].id).toEqual('c');
      expect(descendentLeafNodesRefs[1].id).toEqual('d');
      expect(descendentLeafNodesRefs[2].id).toEqual('e');
    });

    it('should exclude reference nodes', () => {
      const mockNodeRef: FakeNodeRef = {
        id: 'a',
        closed: false,
        contentType: NodeContentType.Regular,
        children: [
          {
            id: 'b',
            closed: false,
            contentType: NodeContentType.Regular,
            children: [
              {
                id: 'c',
                closed: true,
                contentType: NodeContentType.Regular,
                children: [
                  {
                    id: 'f',
                    closed: false,
                    contentType: NodeContentType.Reference,
                    children: [],
                  },
                ],
              },
              {
                id: 'd',
                closed: false,
                contentType: NodeContentType.Reference,
                children: [],
              },
            ],
          },
          {
            id: 'e',
            contentType: NodeContentType.Regular,
            closed: false,
            children: [],
          },
        ],
      };

      const mockNodeHierarchy = {
        getChildren: (nodeRef: FakeNodeRef, stepIntoClosedNodes: boolean) => {
          return stepIntoClosedNodes || !nodeRef.closed
            ? nodeRef.children.slice()
            : [];
        },
        getNodeContentType: (nodeRef: FakeNodeRef) => nodeRef.contentType,
      };

      vi.spyOn(
        visualViewerService as any,
        'nodeHierarchy',
        'get'
      ).mockReturnValue(mockNodeHierarchy);

      const leafNodeRefs: FakeNodeRef[] = [];
      const descendentLeafNodesRefs = visualViewerService['getLeafDescendants'](
        mockNodeRef,
        leafNodeRefs
      );

      expect(descendentLeafNodesRefs).toEqual(leafNodeRefs);
      expect(descendentLeafNodesRefs.length).toEqual(2);
      expect(descendentLeafNodesRefs[0].id).toEqual('c');
      expect(descendentLeafNodesRefs[1].id).toEqual('e');
    });
  });

  describe('getAllLeafNodeRefs', () => {
    it('should get all leaf level descendant NodeRefs (treating closed nodes as nodes without children) for a node hierarchy', () => {
      const mockNodeRef: FakeNodeRef = {
        id: 'a',
        closed: false,
        contentType: NodeContentType.Regular,
        children: [
          {
            id: 'b',
            closed: false,
            contentType: NodeContentType.Regular,
            children: [
              {
                id: 'c',
                closed: true,
                contentType: NodeContentType.Regular,
                children: [
                  {
                    id: 'f',
                    closed: false,
                    contentType: NodeContentType.Regular,
                    children: [],
                  },
                ],
              },
              {
                id: 'd',
                closed: false,
                contentType: NodeContentType.Regular,
                children: [],
              },
            ],
          },
          {
            id: 'e',
            closed: false,
            contentType: NodeContentType.Regular,
            children: [],
          },
        ],
      };

      const mockNodeHierarchy = {
        getChildren: (nodeRef: FakeNodeRef, stepIntoClosedNodes: boolean) => {
          if (nodeRef === undefined) {
            nodeRef = mockNodeRef;
          }
          if (stepIntoClosedNodes === undefined) {
            stepIntoClosedNodes = false;
          }

          return stepIntoClosedNodes || !nodeRef.closed
            ? nodeRef.children.slice()
            : [];
        },
        getNodeContentType: (nodeRef: FakeNodeRef) => nodeRef.contentType,
      };

      vi.spyOn(
        visualViewerService as any,
        'nodeHierarchy',
        'get'
      ).mockReturnValue(mockNodeHierarchy);

      const descendentLeafNodesRefs =
        visualViewerService['getAllLeafNodeRefs']();

      expect(descendentLeafNodesRefs.length).toEqual(3);
      expect(descendentLeafNodesRefs[0].id).toEqual('c');
      expect(descendentLeafNodesRefs[1].id).toEqual('d');
      expect(descendentLeafNodesRefs[2].id).toEqual('e');
    });
  });

  describe('persistentIdToNodeRef', () => {
    it('should invoke persistentIdToNodeRef on scene', () => {
      const mockScene = {
        persistentIdToNodeRef: (
          _nodeIds: string | string[]
        ): NodeRef | NodeRef[] => {
          return [];
        },
      };

      const nodeRefs = [{}, {}];
      const sceneIds = ['nodeId1', 'nodeId2'];

      const getScenePropertySpy = vi
        .spyOn(visualViewerService as any, 'scene', 'get')
        .mockReturnValue(mockScene);
      const persistentIdToNodeRefSpy = vi
        .spyOn(mockScene, 'persistentIdToNodeRef')
        .mockReturnValue(nodeRefs);

      const persistentIdToNodeRef = visualViewerService[
        'persistentIdToNodeRef'
      ].bind(visualViewerService) as (
        nodeRefs: string | string[]
      ) => NodeRef | NodeRef[];

      const nodeRefsReturned = persistentIdToNodeRef(sceneIds);

      expect(nodeRefsReturned).toEqual(nodeRefs);
      expect(getScenePropertySpy).toHaveBeenCalledTimes(1);
      expect(persistentIdToNodeRefSpy).toHaveBeenCalledTimes(1);
      expect(persistentIdToNodeRefSpy).toHaveBeenCalledWith(sceneIds);
    });
  });

  describe('nodeRefToPersistentId', () => {
    it('should invoke nodeRefToPersistentId on scene', () => {
      const mockScene = {
        nodeRefToPersistentId: (
          _nodeRefs: NodeRef | NodeRef[]
        ): string | string[] => {
          return [];
        },
      };

      const nodeRefs = [{}, {}];
      const sceneIds = ['nodeId1', 'nodeId2'];

      const getScenePropertySpy = vi
        .spyOn(visualViewerService as any, 'scene', 'get')
        .mockReturnValue(mockScene);
      const nodeRefToPersistentIdSpy = vi
        .spyOn(mockScene, 'nodeRefToPersistentId')
        .mockReturnValue(sceneIds);

      const nodeRefToPersistentId = visualViewerService[
        'nodeRefToPersistentId'
      ].bind(visualViewerService) as (
        nodeRefs: NodeRef | NodeRef[]
      ) => string | string[];

      const nodeIds = nodeRefToPersistentId(nodeRefs);

      expect(nodeIds).toEqual(sceneIds);
      expect(getScenePropertySpy).toHaveBeenCalledTimes(1);
      expect(nodeRefToPersistentIdSpy).toHaveBeenCalledTimes(1);
      expect(nodeRefToPersistentIdSpy).toHaveBeenCalledWith(nodeRefs);
    });
  });

  describe('getViewStateManagerImplementation', () => {
    it('should invoke viewStateManager getImplementation', () => {
      const mockViewStateManager = {
        getImplementation: () => {
          return {};
        },
      };

      const getViewStateManagerPropertySpy = vi
        .spyOn(visualViewerService as any, 'viewStateManager', 'get')
        .mockReturnValue(mockViewStateManager);

      const viewStateManagerGetImplementationSpy = vi
        .spyOn(mockViewStateManager, 'getImplementation')
        .mockImplementation(vi.fn());

      const getViewStateManagerImplementation = visualViewerService[
        'getViewStateManagerImplementation'
      ].bind(visualViewerService) as () => any;
      getViewStateManagerImplementation();

      expect(getViewStateManagerPropertySpy).toHaveBeenCalledTimes(1);
      expect(viewStateManagerGetImplementationSpy).toHaveBeenCalledTimes(1);
    });
  });

  describe('handleSelectedNodeIds', () => {
    it('should call handleSelectedNodes2D and trigger frame render when in 2D mode', () => {
      const nodeRef1 = {};
      const nodeRef2 = {};

      const selectedNodeRefs = [nodeRef1, nodeRef2];

      const visualViewerServicePersistentIdToNodeRefSpy = vi
        .spyOn(visualViewerService as any, 'persistentIdToNodeRef')
        .mockReturnValue(selectedNodeRefs);

      vi.spyOn(visualViewerService, 'is2D', 'get').mockReturnValue(true);

      const visualViewerServiceHandleSelectedNodes2D = vi
        .spyOn(visualViewerService as any, 'handleSelectedNodes2D')
        .mockImplementation(vi.fn());

      const visualViewerServiceHandleSelectedNodes3D = vi
        .spyOn(visualViewerService as any, 'handleSelectedNodes3D')
        .mockImplementation(vi.fn());

      const visualViewerServiceSetShouldRenderFrame = vi
        .spyOn(visualViewerService as any, 'setShouldRenderFrame')
        .mockImplementation(vi.fn());

      const visualViewerServiceIsolateModeEnabled = vi
        .spyOn(visualViewerService as any, 'isolateModeEnabled', 'get')
        .mockReturnValue(false);

      const visualViewerServiceIsolateNodesSpy = vi
        .spyOn(visualViewerService as any, 'isolateNodes')
        .mockImplementation(vi.fn());

      const handleSelectedNodeIds = visualViewerService[
        'handleSelectedNodeIds'
      ].bind(visualViewerService) as (nodeIds: string[]) => void;

      handleSelectedNodeIds(['nodeId1', 'nodeId2']);

      expect(visualViewerServicePersistentIdToNodeRefSpy).toHaveBeenCalledTimes(
        1
      );
      expect(visualViewerServiceHandleSelectedNodes2D).toHaveBeenCalledTimes(1);
      expect(visualViewerServiceHandleSelectedNodes2D).toHaveBeenCalledWith(
        selectedNodeRefs
      );
      expect(visualViewerServiceHandleSelectedNodes3D).toHaveBeenCalledTimes(0);
      expect(visualViewerServiceIsolateModeEnabled).toHaveBeenCalledTimes(1);
      expect(visualViewerServiceIsolateNodesSpy).toHaveBeenCalledTimes(0);
      expect(visualViewerServiceIsolateNodesSpy).toHaveBeenCalledTimes(0);
      expect(visualViewerServiceSetShouldRenderFrame).toHaveBeenCalledTimes(1);
    });

    it('should call handleSelectedNodes3D and trigger frame render when in 3D mode and not in isolate mode', () => {
      const nodeRef1 = {};
      const nodeRef2 = {};

      const selectedNodeRefs = [nodeRef1, nodeRef2];

      const visualViewerServicePersistentIdToNodeRefSpy = vi
        .spyOn(visualViewerService as any, 'persistentIdToNodeRef')
        .mockReturnValue(selectedNodeRefs);

      vi.spyOn(visualViewerService, 'is2D', 'get').mockReturnValue(false);

      const visualViewerServiceHandleSelectedNodes2D = vi
        .spyOn(visualViewerService as any, 'handleSelectedNodes2D')
        .mockImplementation(vi.fn());

      const visualViewerServiceHandleSelectedNodes3D = vi
        .spyOn(visualViewerService as any, 'handleSelectedNodes3D')
        .mockImplementation(vi.fn());

      const visualViewerServiceSetShouldRenderFrame = vi
        .spyOn(visualViewerService as any, 'setShouldRenderFrame')
        .mockImplementation(vi.fn());

      const visualViewerServiceIsolateModeEnabledSpy = vi
        .spyOn(visualViewerService as any, 'isolateModeEnabled', 'get')
        .mockReturnValue(false);

      const visualViewerServiceIsolateNodesSpy = vi
        .spyOn(visualViewerService as any, 'isolateNodes')
        .mockImplementation(vi.fn());

      const handleSelectedNodeIds = visualViewerService[
        'handleSelectedNodeIds'
      ].bind(visualViewerService) as (nodeIds: string[]) => void;

      handleSelectedNodeIds(['nodeId1', 'nodeId2']);

      expect(visualViewerServicePersistentIdToNodeRefSpy).toHaveBeenCalledTimes(
        1
      );
      expect(visualViewerServiceHandleSelectedNodes2D).toHaveBeenCalledTimes(0);
      expect(visualViewerServiceHandleSelectedNodes3D).toHaveBeenCalledTimes(1);
      expect(visualViewerServiceHandleSelectedNodes3D).toHaveBeenCalledWith(
        selectedNodeRefs
      );
      expect(visualViewerServiceIsolateModeEnabledSpy).toHaveBeenCalledTimes(1);
      expect(visualViewerServiceIsolateNodesSpy).toHaveBeenCalledTimes(0);
      expect(visualViewerServiceSetShouldRenderFrame).toHaveBeenCalledTimes(1);
    });

    it('should call handleSelectedNodes3D and trigger frame render when in 3D mode and in isolate mode but no nodes selected', () => {
      const selectedNodeRefs: NodeRef[] = [];

      const visualViewerServicePersistentIdToNodeRefSpy = vi
        .spyOn(visualViewerService as any, 'persistentIdToNodeRef')
        .mockReturnValue(selectedNodeRefs);

      vi.spyOn(visualViewerService, 'is2D', 'get').mockReturnValue(false);

      const visualViewerServiceHandleSelectedNodes2D = vi
        .spyOn(visualViewerService as any, 'handleSelectedNodes2D')
        .mockImplementation(vi.fn());

      const visualViewerServiceHandleSelectedNodes3D = vi
        .spyOn(visualViewerService as any, 'handleSelectedNodes3D')
        .mockImplementation(vi.fn());

      const visualViewerServiceSetShouldRenderFrame = vi
        .spyOn(visualViewerService as any, 'setShouldRenderFrame')
        .mockImplementation(vi.fn());

      const visualViewerServiceIsolateModeEnabled = vi
        .spyOn(visualViewerService as any, 'isolateModeEnabled', 'get')
        .mockReturnValue(true);

      const visualViewerServiceIsolateNodesSpy = vi
        .spyOn(visualViewerService as any, 'isolateNodes')
        .mockImplementation(vi.fn());

      const handleSelectedNodeIds = visualViewerService[
        'handleSelectedNodeIds'
      ].bind(visualViewerService) as (nodeIds: string[]) => void;

      handleSelectedNodeIds(['nodeId1', 'nodeId2']);

      expect(visualViewerServicePersistentIdToNodeRefSpy).toHaveBeenCalledTimes(
        1
      );
      expect(visualViewerServiceHandleSelectedNodes2D).toHaveBeenCalledTimes(0);
      expect(visualViewerServiceHandleSelectedNodes3D).toHaveBeenCalledTimes(1);
      expect(visualViewerServiceHandleSelectedNodes3D).toHaveBeenCalledWith(
        selectedNodeRefs
      );
      expect(visualViewerServiceIsolateModeEnabled).toHaveBeenCalledTimes(1);
      expect(visualViewerServiceIsolateNodesSpy).toHaveBeenCalledTimes(0);
      expect(visualViewerServiceSetShouldRenderFrame).toHaveBeenCalledTimes(1);
    });

    it('should call handleSelectedNodes3D then call isolateNodes when in 3D mode and in isolate mode and nodes selected', () => {
      const nodeRef1 = {};
      const nodeRef2 = {};

      const selectedNodeRefs = [nodeRef1, nodeRef2];

      const visualViewerServicePersistentIdToNodeRefSpy = vi
        .spyOn(visualViewerService as any, 'persistentIdToNodeRef')
        .mockReturnValue(selectedNodeRefs);

      vi.spyOn(visualViewerService, 'is2D', 'get').mockReturnValue(false);

      const visualViewerServiceHandleSelectedNodes2D = vi
        .spyOn(visualViewerService as any, 'handleSelectedNodes2D')
        .mockImplementation(vi.fn());

      const visualViewerServiceHandleSelectedNodes3D = vi
        .spyOn(visualViewerService as any, 'handleSelectedNodes3D')
        .mockImplementation(vi.fn());

      const visualViewerServiceSetShouldRenderFrame = vi
        .spyOn(visualViewerService as any, 'setShouldRenderFrame')
        .mockImplementation(vi.fn());

      const visualViewerServiceIsolateModeEnabled = vi
        .spyOn(visualViewerService as any, 'isolateModeEnabled', 'get')
        .mockReturnValue(true);

      const visualViewerServiceIsolateNodesSpy = vi
        .spyOn(visualViewerService as any, 'isolateNodes')
        .mockImplementation(vi.fn());

      const handleSelectedNodeIds = visualViewerService[
        'handleSelectedNodeIds'
      ].bind(visualViewerService) as (nodeIds: string[]) => void;

      handleSelectedNodeIds(['nodeId1', 'nodeId2']);

      expect(visualViewerServicePersistentIdToNodeRefSpy).toHaveBeenCalledTimes(
        1
      );
      expect(visualViewerServiceHandleSelectedNodes2D).toHaveBeenCalledTimes(0);
      expect(visualViewerServiceHandleSelectedNodes3D).toHaveBeenCalledTimes(1);
      expect(visualViewerServiceHandleSelectedNodes3D).toHaveBeenCalledWith(
        selectedNodeRefs
      );
      expect(visualViewerServiceIsolateModeEnabled).toHaveBeenCalledTimes(1);
      expect(visualViewerServiceIsolateNodesSpy).toHaveBeenCalledTimes(1);
      expect(visualViewerServiceSetShouldRenderFrame).toHaveBeenCalledTimes(1);
    });
  });

  describe('handleSelectedNodes2D', () => {
    it('should clear selection of any currently selected hotspots and select hotspots relating to selected products', () => {
      const nodeRef1 = {};
      const nodeRef2 = {};
      const nodeRef3 = {};
      const nodeRef4 = {};

      const previouslySelectedNodeRefs = [nodeRef1, nodeRef2, nodeRef4];

      const selectedNodeRefs = [nodeRef1, nodeRef2, nodeRef3, nodeRef4];

      const viewStateManager = {
        enumerateSelection: (callback: (nodeRef: NodeRef) => void): void => {
          previouslySelectedNodeRefs.forEach(callback);
        },

        setSelectionStates: (
          _nodeRefsToAdd: NodeRef[],
          _nodeRefsToRemove: NodeRef[],
          _recursive: boolean,
          _blockEvents: boolean
        ) => {},
      };

      const getVisualViewerServiceViewStateManagerPropertySpy = vi
        .spyOn(visualViewerService as any, 'viewStateManager', 'get')
        .mockReturnValue(viewStateManager);

      const viewStateManagerSetSelectionStatesSpy = vi
        .spyOn(viewStateManager, 'setSelectionStates')
        .mockImplementation(vi.fn());

      const handleSelectedNodes2D = visualViewerService[
        'handleSelectedNodes2D'
      ].bind(visualViewerService) as (selectedNodes: NodeRef[]) => void;

      handleSelectedNodes2D(selectedNodeRefs);

      expect(
        getVisualViewerServiceViewStateManagerPropertySpy
      ).toHaveBeenCalled();
      const recursive = false;
      const blockEvents = true;
      expect(viewStateManagerSetSelectionStatesSpy).toHaveBeenCalledTimes(2);
      expect(viewStateManagerSetSelectionStatesSpy).toHaveBeenCalledWith(
        [],
        previouslySelectedNodeRefs,
        recursive,
        blockEvents
      );
      expect(viewStateManagerSetSelectionStatesSpy).toHaveBeenCalledWith(
        selectedNodeRefs,
        [],
        recursive,
        blockEvents
      );
    });
  });

  describe('handleSelectedNodes3D', () => {
    it('should clear outlining in any currently outlined nodes and set outlining on nodes relating to selected products', () => {
      const nodeRef1 = {};
      const nodeRef2 = {};
      const nodeRef3 = {};
      const nodeRef4 = {};

      const previouslyOutlinedNodeRefs = [nodeRef1, nodeRef2, nodeRef4];
      const selectedNodeRefs = [nodeRef1, nodeRef2, nodeRef3, nodeRef4];

      const viewStateManager = {
        enumerateOutlinedNodes: (
          callback: (nodeRef: NodeRef) => void
        ): void => {
          previouslyOutlinedNodeRefs.forEach(
            (previouslyOutlinedNodeRef: NodeRef) =>
              callback(previouslyOutlinedNodeRef)
          );
        },

        setOutliningStates: (
          _nodeRefsToAdd: NodeRef[],
          _nodeRefsToRemove: NodeRef[],
          _recursive: boolean,
          _blockEvents: boolean
        ) => {},
      };

      const getVisualViewerServiceViewStateManagerPropertySpy = vi
        .spyOn(visualViewerService as any, 'viewStateManager', 'get')
        .mockReturnValue(viewStateManager);
      const visualViewerServiceGetViewStateManagerImplementationSpy = vi
        .spyOn(visualViewerService as any, 'getViewStateManagerImplementation')
        .mockReturnValue(viewStateManager);

      const viewStateManagerSetOutliningStatesSpy = vi
        .spyOn(viewStateManager, 'setOutliningStates')
        .mockImplementation(vi.fn());

      const handleSelectedNodes3D = visualViewerService[
        'handleSelectedNodes3D'
      ].bind(visualViewerService) as (selectedNodes: NodeRef[]) => void;

      handleSelectedNodes3D(selectedNodeRefs);

      expect(
        getVisualViewerServiceViewStateManagerPropertySpy
      ).toHaveBeenCalled();
      expect(
        visualViewerServiceGetViewStateManagerImplementationSpy
      ).toHaveBeenCalled();
      const recursive = false;
      const blockEvents = true;
      expect(viewStateManagerSetOutliningStatesSpy).toHaveBeenCalledTimes(2);
      expect(viewStateManagerSetOutliningStatesSpy).toHaveBeenCalledWith(
        [],
        previouslyOutlinedNodeRefs,
        recursive,
        blockEvents
      );
      expect(viewStateManagerSetOutliningStatesSpy).toHaveBeenCalledWith(
        selectedNodeRefs,
        [],
        recursive,
        blockEvents
      );
    });
  });

  describe('setShouldRenderFrame', () => {
    it('should call setShouldRenderFrame on viewport', () => {
      const mockViewport = {
        setShouldRenderFrame: () => {},
      };
      const getViewportPropertySpy = vi
        .spyOn(visualViewerService as any, 'viewport', 'get')
        .mockReturnValue(mockViewport);
      const viewportSetShouldRenderFrameSpy = vi
        .spyOn(mockViewport as any, 'setShouldRenderFrame')
        .mockImplementation(vi.fn());

      const setShouldRenderFrame = visualViewerService[
        'setShouldRenderFrame'
      ].bind(visualViewerService) as () => void;

      setShouldRenderFrame();

      expect(getViewportPropertySpy).toHaveBeenCalledTimes(1);
      expect(viewportSetShouldRenderFrameSpy).toHaveBeenCalledTimes(1);
    });
  });

  describe('is2DContentType', () => {
    it('should return true for "2DDrawing"', () => {
      const is2DContentType = visualViewerService['is2DContentType'].bind(
        this
      ) as (contentType: ContentType) => boolean;
      expect(is2DContentType(ContentType.Drawing2D)).toEqual(true);
    });

    it('should return false for "3DModel"', () => {
      const is2DContentType = visualViewerService['is2DContentType'].bind(
        this
      ) as (contentType: ContentType) => boolean;
      expect(is2DContentType(ContentType.Model3D)).toEqual(false);
    });
  });

  describe('onSelectionChanged', () => {
    it('should lookup product codes for outlined scene nodes and emit selectedProductCodesChange event', async () => {
      const fakeNodeRefs = [{}, {}];
      const fakeNodeSids = ['nodeId1', 'nodeId2'];
      const fakeProductCodes = ['productCode1', 'productCode2'];
      const fakeProductCodesObservable = of(fakeProductCodes);

      const viewStateManager = <ViewStateManager>{
        enumerateSelection: (callback: (nodeRef: NodeRef) => void): void => {
          fakeNodeRefs.forEach((fakeNodeRef: NodeRef) => callback(fakeNodeRef));
        },
      };

      visualViewerService['viewStateManager'] = viewStateManager;

      const sceneNodeToProductLookupService =
        visualViewerService['sceneNodeToProductLookupService'];

      const selectedProductCodesChange = visualViewerService[
        'selectedProductCodesChange'
      ] as EventEmitter<string[]>;

      const nodeRefToPersistentIdSpy = vi
        .spyOn(visualViewerService as any, 'nodeRefToPersistentId')
        .mockReturnValue(fakeNodeSids);

      mockSceneNodeToProductLookupService.lookupProductCodes$ =
        fakeProductCodesObservable;

      const lookupProductCodesSpy = vi.spyOn(
        sceneNodeToProductLookupService,
        'lookupProductCodes'
      );

      const selectedProductCodesChangeEmitSpy = vi.spyOn(
        selectedProductCodesChange,
        'emit'
      );

      const emission = firstValueFrom(selectedProductCodesChange);

      const onSelectionChanged = visualViewerService['onSelectionChanged'].bind(
        visualViewerService
      ) as () => void;

      onSelectionChanged();

      expect(nodeRefToPersistentIdSpy).toHaveBeenCalledTimes(1);
      expect(lookupProductCodesSpy).toHaveBeenCalledTimes(1);

      const productCodes: string[] = await emission;

      expect(selectedProductCodesChangeEmitSpy).toHaveBeenCalledTimes(1);
      expect(selectedProductCodesChangeEmitSpy).toHaveBeenCalledWith(
        productCodes
      );
    });
  });

  describe('onOutliningChanged', () => {
    it('should lookup product codes for outlined scene nodes and emit selectedProductCodesChange event', async () => {
      const fakeNodeRefs = [{}, {}];
      const fakeNodeSids = ['nodeId1', 'nodeId2'];
      const fakeProductCodes = ['productCode1', 'productCode2'];
      const fakeProductCodesObservable = of(fakeProductCodes);

      const viewStateManager = <ViewStateManager>{
        enumerateOutlinedNodes: (
          callback: (nodeRef: NodeRef) => void
        ): void => {
          fakeNodeRefs.forEach((fakeNodeRef: NodeRef) => callback(fakeNodeRef));
        },
      };

      visualViewerService['viewStateManager'] = viewStateManager;

      const sceneNodeToProductLookupService =
        visualViewerService['sceneNodeToProductLookupService'];

      const selectedProductCodesChange = visualViewerService[
        'selectedProductCodesChange'
      ] as EventEmitter<string[]>;

      const nodeRefToPersistentIdSpy = vi
        .spyOn(visualViewerService as any, 'nodeRefToPersistentId')
        .mockReturnValue(fakeNodeSids);

      mockSceneNodeToProductLookupService.lookupProductCodes$ =
        fakeProductCodesObservable;

      const lookupProductCodesSpy = vi.spyOn(
        sceneNodeToProductLookupService,
        'lookupProductCodes'
      );

      const selectedProductCodesChangeEmitSpy = vi.spyOn(
        selectedProductCodesChange,
        'emit'
      );

      const emission = firstValueFrom(selectedProductCodesChange);

      const onOutliningChanged = visualViewerService['onOutliningChanged'].bind(
        visualViewerService
      ) as () => void;

      onOutliningChanged();

      expect(nodeRefToPersistentIdSpy).toHaveBeenCalledTimes(1);
      expect(lookupProductCodesSpy).toHaveBeenCalledTimes(1);

      const productCodes: string[] = await emission;

      expect(selectedProductCodesChangeEmitSpy).toHaveBeenCalledTimes(1);
      expect(selectedProductCodesChangeEmitSpy).toHaveBeenCalledWith(
        productCodes
      );
    });
  });
});
