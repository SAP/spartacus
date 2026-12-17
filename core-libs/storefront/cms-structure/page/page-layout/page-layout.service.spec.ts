import { TestBed } from '@angular/core/testing';
import {
  CmsService,
  CustomPageTemplate,
  CustomSection,
  FeatureToggles,
  Page,
  PageTemplateService,
} from '@spartacus/core';
import {
  EMPTY,
  firstValueFrom,
  Observable,
  of,
  ReplaySubject,
  Subject,
  throwError,
} from 'rxjs';
import { BreakpointService } from '../../../layout/breakpoint/breakpoint.service';
import { BREAKPOINT, LayoutConfig } from '../../../layout/config/layout-config';
import { PAGE_LAYOUT_HANDLER } from './page-layout-handler';
import { PageLayoutService } from './page-layout.service';

const PAGE_TITLE = 'The page title will be returned if `showTitle` enabled';

const DEFAULT_SLOT_CONFIG = ['slot1', 'slot2'];
const SLOT_CONFIG_FOR_MD = ['slot2', 'slot11'];

const DEFAULT_FOOTER_SLOT_CONFIG = ['footer'];
const FOOTER_SLOT_CONFIG_FOR_MD = ['footer-md'];
const FOOTER_SLOT_CONFIG_FOR_PAGE2 = ['footer-page2'];

const PAGE_DATA_SLOTS = {
  slot1: {},
  slot2: {},
  slot11: {},
  footer: {},
  'footer-md': {},
  'footer-page2': {},
};

const MockLayoutConfig: LayoutConfig = {
  layoutSlots: {
    footer: {
      slots: DEFAULT_FOOTER_SLOT_CONFIG,
    },
    page_template_1: {
      slots: DEFAULT_SLOT_CONFIG,
      md: {
        slots: SLOT_CONFIG_FOR_MD,
      },
      footer: {
        md: {
          slots: FOOTER_SLOT_CONFIG_FOR_MD,
        },
      },
    },
    page_template_2: {
      footer: {
        slots: FOOTER_SLOT_CONFIG_FOR_PAGE2,
      },
    },
    page_template_3: {
      slots: ['slot1', 'slot123'],
    },
    // shell template used by custom pages
    shell_template: {
      slots: ['slot1', 'slot2'],
      header: {
        slots: ['HeaderSlot'],
      },
      navigation: {
        slots: ['NavigationSlot'],
      },
      footer: {
        slots: ['FooterSlot'],
      },
    },
    // page fold specific pages
    template_with_global_page_fold: {
      pageFold: 'slot1',
      slots: ['slot1', 'slot2'],
    },
    template_with_2_specific_page_folds: {
      xs: {
        pageFold: 'slot-xs',
      },
      md: {
        pageFold: 'slot-md',
      },
      slots: ['slot-xs', 'slot-md'],
    },
    template_without_page_fold: {
      slots: ['slot-xs', 'slot-md'],
    },
  },
};

class MockBreakpointService {
  get breakpoint$(): Observable<BREAKPOINT> {
    return EMPTY;
  }
  get breakpoints(): BREAKPOINT[] {
    return [
      BREAKPOINT.xs,
      BREAKPOINT.sm,
      BREAKPOINT.md,
      BREAKPOINT.lg,
      BREAKPOINT.xl,
    ];
  }
}

const page_1 = {
  uid: 'page_1',
  template: 'page_template_1',
  title: PAGE_TITLE,
  slots: PAGE_DATA_SLOTS,
};
const page_2 = {
  uid: 'page_2',
  template: 'page_template_2',
  title: PAGE_TITLE,
  slots: PAGE_DATA_SLOTS,
};
const page_3 = {
  uid: 'page_3',
  template: 'page_template_3',
  title: PAGE_TITLE,
  slots: {
    slot1: {},
  },
};

const page_custom = {
  uid: 'page_custom',
  template: 'custom_page_template',
  templateOrigin: 'CUSTOM' as const,
  templateId: 'customTplId',
  title: PAGE_TITLE,
  slots: {
    slot1: {},
    slot2: {},
    HeaderSlot: {},
    NavigationSlot: {},
    FooterSlot: {},
  },
};

class MockCmsService {
  getCurrentPage(): Observable<Page> {
    return EMPTY;
  }
}

class MockPageTemplateService {
  getPageTemplateSections(_templateId: string): Observable<CustomSection[]> {
    return of([]);
  }

  getPageTemplate(_templateId: string): Observable<CustomPageTemplate | null> {
    return of(null);
  }
}

class SimplePageLayoutHandler {
  handle(slots$) {
    return slots$;
  }
}

class OtherPageLayoutHandler {
  handle(slots$) {
    return slots$;
  }
}

describe('PageLayoutService', () => {
  let pageLayoutService: PageLayoutService;
  let cmsService: CmsService;
  let breakpointService: BreakpointService;
  let currentPage$: ReplaySubject<Page>;
  let featureToggles: FeatureToggles;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        PageLayoutService,
        { provide: CmsService, useClass: MockCmsService },
        { provide: BreakpointService, useClass: MockBreakpointService },
        { provide: LayoutConfig, useValue: structuredClone(MockLayoutConfig) },
        { provide: PageTemplateService, useClass: MockPageTemplateService },
        {
          provide: FeatureToggles,
          useValue: { enableCustomPageTemplate: false },
        },
        {
          provide: PAGE_LAYOUT_HANDLER,
          useClass: SimplePageLayoutHandler,
          multi: true,
        },
        {
          provide: PAGE_LAYOUT_HANDLER,
          useClass: OtherPageLayoutHandler,
          multi: true,
        },
      ],
    });

    currentPage$ = new ReplaySubject<Page>(1);
    cmsService = TestBed.inject(CmsService);
    vi.spyOn(cmsService, 'getCurrentPage').mockReturnValue(currentPage$);
    pageLayoutService = TestBed.inject(PageLayoutService);
    breakpointService = TestBed.inject(BreakpointService);
    featureToggles = TestBed.inject(FeatureToggles);
  });

  afterEach(() => {
    currentPage$.complete();
  });

  it('should inject service', () => {
    expect(pageLayoutService).toBeTruthy();
  });

  it('should have 2 page handlers', () => {
    expect(pageLayoutService['handlers'].length).toBe(2);
  });

  describe.each([true, false])('Page template 1 (feature=%s)', (enabled) => {
    beforeEach(() => {
      featureToggles.enableCustomPageTemplate = enabled;
      vi.spyOn(cmsService, 'getCurrentPage').mockReturnValue(of(page_1));
    });

    describe('mobile (xs)', () => {
      beforeEach(() => {
        vi.spyOn(breakpointService, 'breakpoint$', 'get').mockReturnValue(
          of(BREAKPOINT.xs)
        );
      });

      it('should render default slots', () => {
        let results;
        pageLayoutService
          .getSlots()
          .subscribe((slots) => (results = slots))
          .unsubscribe();
        expect(results).toEqual(DEFAULT_SLOT_CONFIG);
      });

      it('should render global footer slots', () => {
        let results;
        pageLayoutService
          .getSlots('footer')
          .subscribe((slots) => (results = slots))
          .unsubscribe();
        expect(results).toEqual(DEFAULT_FOOTER_SLOT_CONFIG);
      });

      it('should use Page Layout Handlers', () => {
        const pageLayoutHandler = TestBed.inject(PAGE_LAYOUT_HANDLER)[0];
        vi.spyOn(pageLayoutHandler, 'handle');
        pageLayoutService.getSlots('footer').subscribe();
        expect(pageLayoutHandler.handle).toHaveBeenCalled();
      });
    });

    describe('tablet (md)', () => {
      beforeEach(() => {
        vi.spyOn(breakpointService, 'breakpoint$', 'get').mockReturnValue(
          of(BREAKPOINT.md)
        );
      });

      it('should render specific slots', () => {
        let results;
        pageLayoutService
          .getSlots()
          .subscribe((slots) => (results = slots))
          .unsubscribe();

        expect(results).toEqual(SLOT_CONFIG_FOR_MD);
      });

      it('should render alternative slots for footer', () => {
        let results;
        pageLayoutService
          .getSlots('footer')
          .subscribe((slots) => (results = slots))
          .unsubscribe();
        expect(results).toEqual(FOOTER_SLOT_CONFIG_FOR_MD);
      });
    });

    describe('desktop (lg)', () => {
      beforeEach(() => {
        vi.spyOn(breakpointService, 'breakpoint$', 'get').mockReturnValue(
          of(BREAKPOINT.lg)
        );
      });

      it('should also render specific slots', () => {
        let results;
        pageLayoutService
          .getSlots()
          .subscribe((slots) => (results = slots))
          .unsubscribe();

        expect(results).toEqual(SLOT_CONFIG_FOR_MD);
      });

      it('should render alternative footer section', () => {
        let results;
        pageLayoutService
          .getSlots('footer')
          .subscribe((slots) => (results = slots))
          .unsubscribe();
        expect(results).toEqual(FOOTER_SLOT_CONFIG_FOR_MD);
      });
    });
  });

  describe.each([true, false])('Page template 2 (feature=%s)', (enabled) => {
    beforeEach(() => {
      featureToggles.enableCustomPageTemplate = enabled;
      vi.spyOn(cmsService, 'getCurrentPage').mockReturnValue(of(page_2));
    });

    describe('mobile (xs)', () => {
      beforeEach(() => {
        vi.spyOn(breakpointService, 'breakpoint$', 'get').mockReturnValue(
          of(BREAKPOINT.xs)
        );
      });
      it('should render global footer slots', () => {
        let results;
        pageLayoutService
          .getSlots('footer')
          .subscribe((slots) => (results = slots))
          .unsubscribe();
        expect(results).toEqual(FOOTER_SLOT_CONFIG_FOR_PAGE2);
      });
    });

    describe('mobile (md)', () => {
      beforeEach(() => {
        vi.spyOn(breakpointService, 'breakpoint$', 'get').mockReturnValue(
          of(BREAKPOINT.md)
        );
      });

      it('should render global footer slots', () => {
        let results;
        pageLayoutService
          .getSlots('footer')
          .subscribe((slots) => (results = slots))
          .unsubscribe();
        expect(results).toEqual(FOOTER_SLOT_CONFIG_FOR_PAGE2);
      });
    });

    describe('desktop (lg)', () => {
      beforeEach(() => {
        vi.spyOn(breakpointService, 'breakpoint$', 'get').mockReturnValue(
          of(BREAKPOINT.lg)
        );
      });
      it('should render specific footer slots', () => {
        let results;
        pageLayoutService
          .getSlots('footer')
          .subscribe((slots) => (results = slots))
          .unsubscribe();
        expect(results).toEqual(FOOTER_SLOT_CONFIG_FOR_PAGE2);
      });
    });
  });

  describe.each([true, false])('Page template 3 (feature=%s)', (enabled) => {
    beforeEach(() => {
      featureToggles.enableCustomPageTemplate = enabled;
      vi.spyOn(cmsService, 'getCurrentPage').mockReturnValue(of(page_3));
      vi.spyOn(breakpointService, 'breakpoint$', 'get').mockReturnValue(
        of(BREAKPOINT.lg)
      );
    });

    it('should render only slots presents both in page data and layout configuration', () => {
      let results;
      pageLayoutService
        .getSlots()
        .subscribe((slots) => (results = slots))
        .unsubscribe();
      expect(results).toEqual(['slot1']);
    });
  });

  describe.each([true, false])(
    'custom page slots with enableCustomPageTemplate=%s',
    (enabled) => {
      let pageTemplateService: PageTemplateService;

      beforeEach(() => {
        featureToggles.enableCustomPageTemplate = enabled;
        pageTemplateService = TestBed.inject(PageTemplateService);
        vi.spyOn(pageTemplateService, 'getPageTemplate').mockReturnValue(
          of({ shellTemplate: 'shell_template' })
        );
        vi.spyOn(breakpointService, 'breakpoint$', 'get').mockReturnValue(
          of(BREAKPOINT.xs)
        );
        currentPage$.next({
          ...page_1,
          templateOrigin: 'CUSTOM',
          templateId: 'customTplId',
          slots: { ...PAGE_DATA_SLOTS, HeaderSlot: {} },
        });
      });

      it('should select shell sections only when the feature is enabled', async () => {
        const result = await firstValueFrom(
          pageLayoutService.getSlots('header')
        );

        expect(result).toEqual(enabled ? ['HeaderSlot'] : []);
        if (enabled) {
          expect(
            pageTemplateService.getPageTemplate
          ).toHaveBeenCalledExactlyOnceWith('customTplId');
        } else {
          expect(pageTemplateService.getPageTemplate).not.toHaveBeenCalled();
        }
      });

      it('should render configured body slots only when the feature is disabled', async () => {
        expect(await firstValueFrom(pageLayoutService.getSlots())).toEqual(
          enabled ? [] : DEFAULT_SLOT_CONFIG
        );
      });

      it('should pass the selected template to both layout handlers', async () => {
        const handlers = TestBed.inject(PAGE_LAYOUT_HANDLER);
        handlers.forEach((handler) => vi.spyOn(handler, 'handle'));

        await firstValueFrom(pageLayoutService.getSlots('header'));

        handlers.forEach((handler) => {
          expect(handler.handle).toHaveBeenCalledWith(
            expect.any(Observable),
            enabled ? 'shell_template' : 'page_template_1',
            'header',
            BREAKPOINT.xs
          );
        });
      });
    }
  );

  describe('templateName$', () => {
    it('should emit the template name of the current page', () => {
      vi.spyOn(cmsService, 'getCurrentPage').mockReturnValue(of(page_1));
      let result: string | undefined;
      pageLayoutService.templateName$
        .subscribe((v) => (result = v))
        .unsubscribe();
      expect(result).toBe('page_template_1');
    });
  });

  describe('Custom template — shell section override', () => {
    let pageTemplateService: PageTemplateService;

    beforeEach(() => {
      pageTemplateService = TestBed.inject(PageTemplateService);
      featureToggles.enableCustomPageTemplate = true;
      currentPage$.next(page_custom);
      vi.spyOn(breakpointService, 'breakpoint$', 'get').mockReturnValue(
        of(BREAKPOINT.xs)
      );
      vi.spyOn(pageTemplateService, 'getPageTemplate').mockReturnValue(
        of({ shellTemplate: 'shell_template' })
      );
    });

    it('should use shell template slots for header section', () => {
      let results: string[] | undefined;
      pageLayoutService
        .getSlots('header')
        .subscribe((slots) => (results = slots))
        .unsubscribe();
      expect(results).toEqual(['HeaderSlot']);
    });

    it('should use shell template slots for footer section', () => {
      let results: string[] | undefined;
      pageLayoutService
        .getSlots('footer')
        .subscribe((slots) => (results = slots))
        .unsubscribe();
      expect(results).toEqual(['FooterSlot']);
    });

    it('should use shell template slots for navigation section', async () => {
      expect(
        await firstValueFrom(pageLayoutService.getSlots('navigation'))
      ).toEqual(['NavigationSlot']);
    });

    it('should filter shell slots against the current page slots', async () => {
      currentPage$.next({ ...page_custom, slots: { FooterSlot: {} } });

      expect(
        await firstValueFrom(pageLayoutService.getSlots('header'))
      ).toEqual([]);
    });

    it('should use responsive shell section slots', async () => {
      const config = TestBed.inject(LayoutConfig);
      config.layoutSlots = {
        ...config.layoutSlots,
        shell_template: {
          header: {
            slots: ['HeaderSlot'],
            md: { slots: ['HeaderSlotMd', 'missing-slot'] },
          },
        },
      };
      currentPage$.next({ ...page_custom, slots: { HeaderSlotMd: {} } });
      vi.spyOn(breakpointService, 'breakpoint$', 'get').mockReturnValue(
        of(BREAKPOINT.md)
      );

      expect(
        await firstValueFrom(pageLayoutService.getSlots('header'))
      ).toEqual(['HeaderSlotMd']);
    });

    it('should return empty array for non-shell sections on custom page', () => {
      let results: string[] | undefined;
      pageLayoutService
        .getSlots('main')
        .subscribe((slots) => (results = slots))
        .unsubscribe();
      expect(results).toEqual([]);
    });

    it('should resolve the page template for each section subscription', () => {
      const headerSlots: string[][] = [];
      const footerSlots: string[][] = [];
      const headerSubscription = pageLayoutService
        .getSlots('header')
        .subscribe((slots) => headerSlots.push(slots));
      const footerSubscription = pageLayoutService
        .getSlots('footer')
        .subscribe((slots) => footerSlots.push(slots));

      expect(headerSlots).toEqual([['HeaderSlot']]);
      expect(footerSlots).toEqual([['FooterSlot']]);
      expect(pageTemplateService.getPageTemplate).toHaveBeenCalledTimes(2);
      expect(pageTemplateService.getPageTemplate).toHaveBeenNthCalledWith(
        1,
        'customTplId'
      );
      expect(pageTemplateService.getPageTemplate).toHaveBeenNthCalledWith(
        2,
        'customTplId'
      );

      headerSubscription.unsubscribe();
      footerSubscription.unsubscribe();
    });

    it('should keep configured slots and skip shell lookup when the feature is disabled', async () => {
      featureToggles.enableCustomPageTemplate = false;
      currentPage$.next({
        ...page_1,
        templateOrigin: 'CUSTOM',
        templateId: 'customTplId',
      });

      const result = await firstValueFrom(pageLayoutService.getSlots('footer'));

      expect(result).toEqual(DEFAULT_FOOTER_SLOT_CONFIG);
      expect(pageTemplateService.getPageTemplate).not.toHaveBeenCalled();
    });

    it('should skip shell lookup for a built-in page even when it has a template ID', async () => {
      currentPage$.next({
        ...page_1,
        templateOrigin: 'BUILT_IN',
        templateId: 'builtInTplId',
      });

      const result = await firstValueFrom(pageLayoutService.getSlots('footer'));

      expect(result).toEqual(DEFAULT_FOOTER_SLOT_CONFIG);
      expect(pageTemplateService.getPageTemplate).not.toHaveBeenCalled();
    });

    it('should skip shell lookup when the custom page has no template ID', async () => {
      currentPage$.next({ ...page_custom, templateId: undefined });

      const result = await firstValueFrom(pageLayoutService.getSlots('header'));

      expect(result).toEqual([]);
      expect(pageTemplateService.getPageTemplate).not.toHaveBeenCalled();
    });

    it('should continue rendering normal page slots after a shell request fails', () => {
      vi.mocked(pageTemplateService.getPageTemplate).mockReturnValueOnce(
        throwError(() => new Error('Failed to load shell template'))
      );
      const results: string[][] = [];
      const subscription = pageLayoutService
        .getSlots('footer')
        .subscribe((slots) => results.push(slots));

      currentPage$.next(page_1);

      expect(results).toEqual([[], DEFAULT_FOOTER_SLOT_CONFIG]);
      expect(subscription.closed).toBe(false);
      subscription.unsubscribe();
    });

    it.each(['missingShell', 'nullTemplate', 'missingId', 'sameTemplate'])(
      'should return no slots without a distinct shell template (%s)',
      async (scenario) => {
        currentPage$.next({
          ...page_1,
          templateOrigin: 'CUSTOM',
          templateId: scenario === 'missingId' ? undefined : 'customTplId',
          slots: { footer: {} },
        });
        vi.mocked(pageTemplateService.getPageTemplate).mockReturnValue(
          of(
            scenario === 'nullTemplate'
              ? null
              : scenario === 'sameTemplate'
                ? { shellTemplate: page_1.template }
                : {}
          )
        );

        expect(
          await firstValueFrom(pageLayoutService.getSlots('footer'))
        ).toEqual([]);
      }
    );

    it('should use responsive global fallback and filter slots against page data when the shell lookup fails', async () => {
      currentPage$.next({
        ...page_1,
        templateOrigin: 'CUSTOM',
        templateId: 'customTplId',
        slots: { footer: {}, 'footer-md': {} },
      });
      vi.mocked(pageTemplateService.getPageTemplate).mockReturnValue(
        throwError(() => new Error('Failed to load shell template'))
      );
      TestBed.inject(LayoutConfig).layoutSlots = {
        ...MockLayoutConfig.layoutSlots,
        footer: {
          slots: ['footer'],
          md: { slots: ['footer-md', 'missing-footer'] },
        },
      };
      vi.spyOn(breakpointService, 'breakpoint$', 'get').mockReturnValue(
        of(BREAKPOINT.md)
      );

      expect(
        await firstValueFrom(pageLayoutService.getSlots('footer'))
      ).toEqual(['footer-md']);
    });

    it('should prefer configured page sections over the global fallback when the shell lookup fails', async () => {
      currentPage$.next({
        ...page_2,
        templateOrigin: 'CUSTOM',
        templateId: 'customTplId',
      });
      vi.mocked(pageTemplateService.getPageTemplate).mockReturnValue(
        throwError(() => new Error('Failed to load shell template'))
      );

      expect(
        await firstValueFrom(pageLayoutService.getSlots('footer'))
      ).toEqual(FOOTER_SLOT_CONFIG_FOR_PAGE2);
    });

    it('should retry a failed shell lookup when the same custom page is refreshed', () => {
      vi.mocked(pageTemplateService.getPageTemplate).mockReturnValueOnce(
        throwError(() => new Error('Failed to load shell template'))
      );
      const results: string[][] = [];
      const subscription = pageLayoutService
        .getSlots('header')
        .subscribe((slots) => results.push(slots));

      currentPage$.next({ ...page_custom });

      expect(results).toEqual([[], ['HeaderSlot']]);
      expect(pageTemplateService.getPageTemplate).toHaveBeenCalledTimes(2);
      expect(pageTemplateService.getPageTemplate).toHaveBeenLastCalledWith(
        'customTplId'
      );
      subscription.unsubscribe();
    });

    it.each([undefined, 'footer'])(
      'should restore the original layout when the shell lookup fails (section=%s)',
      async (section) => {
        currentPage$.next({
          ...page_1,
          templateOrigin: 'CUSTOM',
          templateId: 'customTplId',
        });
        vi.mocked(pageTemplateService.getPageTemplate).mockReturnValue(
          throwError(() => new Error('Failed to load shell template'))
        );

        const handlers = TestBed.inject(PAGE_LAYOUT_HANDLER);
        handlers.forEach((handler) => vi.spyOn(handler, 'handle'));

        expect(
          await firstValueFrom(pageLayoutService.getSlots(section))
        ).toEqual(section ? DEFAULT_FOOTER_SLOT_CONFIG : DEFAULT_SLOT_CONFIG);
        handlers.forEach((handler) => {
          expect(handler.handle).toHaveBeenCalledWith(
            expect.any(Observable),
            page_1.template,
            section,
            BREAKPOINT.xs
          );
        });
      }
    );

    it('should return no slots when the shell template has no configured section', async () => {
      vi.mocked(pageTemplateService.getPageTemplate).mockReturnValue(
        of({ shellTemplate: 'unconfigured_shell_template' })
      );

      expect(
        await firstValueFrom(pageLayoutService.getSlots('header'))
      ).toEqual([]);
    });

    it('should cancel the previous shell lookup and wait for the new page shell', () => {
      const firstShell$ = new Subject<CustomPageTemplate>();
      const secondShell$ = new Subject<CustomPageTemplate>();
      const firstUnsubscribed = vi.fn();
      vi.mocked(pageTemplateService.getPageTemplate)
        .mockReturnValueOnce(
          new Observable<CustomPageTemplate>((subscriber) => {
            const subscription = firstShell$.subscribe(subscriber);
            return () => {
              firstUnsubscribed();
              subscription.unsubscribe();
            };
          })
        )
        .mockReturnValueOnce(secondShell$);
      TestBed.inject(LayoutConfig).layoutSlots = {
        ...MockLayoutConfig.layoutSlots,
        second_shell_template: { header: { slots: ['SecondHeaderSlot'] } },
      };
      const results: string[][] = [];
      const subscription = pageLayoutService
        .getSlots('header')
        .subscribe((slots) => results.push(slots));
      firstShell$.next({ shellTemplate: 'shell_template' });

      currentPage$.next({
        ...page_custom,
        templateId: 'nextCustomTplId',
        slots: { HeaderSlot: {}, SecondHeaderSlot: {} },
      });

      expect(firstUnsubscribed).toHaveBeenCalledTimes(1);
      expect(results).toEqual([['HeaderSlot']]);
      firstShell$.next({ shellTemplate: 'shell_template' });
      expect(results).toEqual([['HeaderSlot']]);
      secondShell$.next({ shellTemplate: 'second_shell_template' });
      expect(results).toEqual([['HeaderSlot'], ['SecondHeaderSlot']]);
      expect(pageTemplateService.getPageTemplate).toHaveBeenLastCalledWith(
        'nextCustomTplId'
      );

      subscription.unsubscribe();
      firstShell$.complete();
      secondShell$.complete();
    });

    it('should stop observing the template when each section subscriber unsubscribes', () => {
      const shell$ = new Subject<CustomPageTemplate>();
      const unsubscribed = vi.fn();
      vi.mocked(pageTemplateService.getPageTemplate).mockReturnValue(
        new Observable<CustomPageTemplate>((subscriber) => {
          const subscription = shell$.subscribe(subscriber);
          return () => {
            unsubscribed();
            subscription.unsubscribe();
          };
        })
      );
      const headerSubscription = pageLayoutService
        .getSlots('header')
        .subscribe();
      const footerSubscription = pageLayoutService
        .getSlots('footer')
        .subscribe();
      shell$.next({ shellTemplate: 'shell_template' });

      headerSubscription.unsubscribe();
      expect(unsubscribed).toHaveBeenCalledTimes(1);
      footerSubscription.unsubscribe();
      expect(unsubscribed).toHaveBeenCalledTimes(2);

      currentPage$.next({ ...page_custom });
      expect(pageTemplateService.getPageTemplate).toHaveBeenCalledTimes(2);
      const subscription = pageLayoutService.getSlots('header').subscribe();
      expect(pageTemplateService.getPageTemplate).toHaveBeenCalledTimes(3);
      subscription.unsubscribe();
      shell$.complete();
    });

    it('should update section slots when the shell changes without a page change', () => {
      const shell$ = new Subject<CustomPageTemplate>();
      vi.mocked(pageTemplateService.getPageTemplate).mockReturnValue(shell$);
      const results: string[][] = [];
      const subscription = pageLayoutService
        .getSlots('footer')
        .subscribe((slots) => results.push(slots));

      shell$.next({ shellTemplate: 'shell_template' });
      shell$.next({});
      shell$.next({ shellTemplate: 'shell_template' });

      expect(results).toEqual([['FooterSlot'], [], ['FooterSlot']]);
      expect(pageTemplateService.getPageTemplate).toHaveBeenCalledTimes(1);
      subscription.unsubscribe();
      shell$.complete();
    });

    it('should render a subsequent custom page after a shell request fails', () => {
      vi.mocked(pageTemplateService.getPageTemplate).mockReturnValueOnce(
        throwError(() => new Error('Failed to load shell template'))
      );
      const results: string[][] = [];
      const subscription = pageLayoutService
        .getSlots('header')
        .subscribe((slots) => results.push(slots));

      currentPage$.next({ ...page_custom, templateId: 'nextCustomTplId' });

      expect(results).toEqual([[], ['HeaderSlot']]);
      expect(pageTemplateService.getPageTemplate).toHaveBeenLastCalledWith(
        'nextCustomTplId'
      );
      subscription.unsubscribe();
    });
  });

  describe('customSections$', () => {
    const sections: CustomSection[] = [{ name: 'main', sectionItems: [] }];
    let pageTemplateService: PageTemplateService;

    beforeEach(() => {
      featureToggles.enableCustomPageTemplate = true;
      pageTemplateService = TestBed.inject(PageTemplateService);
      vi.spyOn(pageTemplateService, 'getPageTemplateSections').mockReturnValue(
        of(sections)
      );
    });

    it('should load sections for a custom page when the feature is enabled', async () => {
      currentPage$.next(page_custom);

      const result = await firstValueFrom(pageLayoutService.customSections$);

      expect(result).toEqual(sections);
      expect(
        pageTemplateService.getPageTemplateSections
      ).toHaveBeenCalledExactlyOnceWith('customTplId');
    });

    it('should skip custom sections when the feature is disabled', async () => {
      featureToggles.enableCustomPageTemplate = false;
      currentPage$.next(page_custom);

      const result = await firstValueFrom(pageLayoutService.customSections$);

      expect(result).toBeNull();
      expect(
        pageTemplateService.getPageTemplateSections
      ).not.toHaveBeenCalled();
    });

    it.each([
      { ...page_1, templateOrigin: 'BUILT_IN' as const, templateId: 'builtIn' },
      page_1,
      { ...page_custom, templateId: undefined },
      { ...page_custom, templateId: '' },
    ])(
      'should skip custom sections for an ineligible page ($template, $templateId)',
      async (page) => {
        currentPage$.next(page);

        const result = await firstValueFrom(pageLayoutService.customSections$);

        expect(result).toBeNull();
        expect(
          pageTemplateService.getPageTemplateSections
        ).not.toHaveBeenCalled();
      }
    );

    it('should fall back to normal layout and recover on the next custom page after a request fails', () => {
      vi.mocked(
        pageTemplateService.getPageTemplateSections
      ).mockReturnValueOnce(
        throwError(() => new Error('Failed to load custom sections'))
      );
      const results: (CustomSection[] | null)[] = [];
      const subscription = pageLayoutService.customSections$.subscribe(
        (value) => results.push(value)
      );

      currentPage$.next(page_custom);
      currentPage$.next({ ...page_custom, templateId: 'nextCustomTplId' });

      expect(results).toEqual([null, sections]);
      expect(subscription.closed).toBe(false);
      subscription.unsubscribe();
    });

    it('should switch to normal layout when navigating away from a custom page', () => {
      const results: (CustomSection[] | null)[] = [];
      const subscription = pageLayoutService.customSections$.subscribe(
        (value) => results.push(value)
      );

      currentPage$.next(page_custom);
      currentPage$.next(page_1);

      expect(results).toEqual([sections, null]);
      subscription.unsubscribe();
    });

    it('should ignore a previous template response after navigating to another custom page', () => {
      const firstResponse$ = new Subject<CustomSection[]>();
      const secondResponse$ = new Subject<CustomSection[]>();
      vi.mocked(pageTemplateService.getPageTemplateSections)
        .mockReturnValueOnce(firstResponse$)
        .mockReturnValueOnce(secondResponse$);
      const results: (CustomSection[] | null)[] = [];
      const subscription = pageLayoutService.customSections$.subscribe(
        (value) => results.push(value)
      );

      currentPage$.next(page_custom);
      currentPage$.next({ ...page_custom, templateId: 'nextCustomTplId' });
      firstResponse$.next([{ name: 'previous', sectionItems: [] }]);
      secondResponse$.next(sections);

      expect(results).toEqual([sections]);
      subscription.unsubscribe();
      firstResponse$.complete();
      secondResponse$.complete();
    });
  });

  describe('page fold', () => {
    describe('single page fold for all breakpoints', () => {
      Object.keys(BREAKPOINT).forEach((breakpoint) => {
        it('should return page-fold for large ' + breakpoint, () => {
          vi.spyOn(breakpointService, 'breakpoint$', 'get').mockReturnValue(
            of(breakpoint as BREAKPOINT)
          );
          let results;
          pageLayoutService
            .getPageFoldSlot('template_with_global_page_fold')
            .subscribe((pf) => (results = pf))
            .unsubscribe();
          expect(results).toEqual('slot1');
        });
      });
    });

    describe('specific page-fold for 2 breakpoints', () => {
      const pageTemplate = 'template_with_2_specific_page_folds';
      it('should return extra small page slot for XS', () => {
        vi.spyOn(breakpointService, 'breakpoint$', 'get').mockReturnValue(
          of(BREAKPOINT.xs)
        );
        let results;
        pageLayoutService
          .getPageFoldSlot(pageTemplate)
          .subscribe((pf) => (results = pf))
          .unsubscribe();
        expect(results).toEqual('slot-xs');
      });
      it('should also return extra small page slot for SM', () => {
        vi.spyOn(breakpointService, 'breakpoint$', 'get').mockReturnValue(
          of(BREAKPOINT.sm)
        );
        let results;
        pageLayoutService
          .getPageFoldSlot(pageTemplate)
          .subscribe((pf) => (results = pf))
          .unsubscribe();
        expect(results).toEqual('slot-xs');
      });
      it('should return medium page slot for MD', () => {
        vi.spyOn(breakpointService, 'breakpoint$', 'get').mockReturnValue(
          of(BREAKPOINT.md)
        );
        let results;
        pageLayoutService
          .getPageFoldSlot(pageTemplate)
          .subscribe((pf) => (results = pf))
          .unsubscribe();
        expect(results).toEqual('slot-md');
      });
      it('should also return medium page slot for LG', () => {
        vi.spyOn(breakpointService, 'breakpoint$', 'get').mockReturnValue(
          of(BREAKPOINT.lg)
        );
        let results;
        pageLayoutService
          .getPageFoldSlot(pageTemplate)
          .subscribe((pf) => (results = pf))
          .unsubscribe();
        expect(results).toEqual('slot-md');
      });
      it('should also return medium page slot for XL', () => {
        vi.spyOn(breakpointService, 'breakpoint$', 'get').mockReturnValue(
          of(BREAKPOINT.xl)
        );
        let results;
        pageLayoutService
          .getPageFoldSlot(pageTemplate)
          .subscribe((pf) => (results = pf))
          .unsubscribe();
        expect(results).toEqual('slot-md');
      });
    });

    describe('any breakpoint', () => {
      beforeEach(() => {
        vi.spyOn(breakpointService, 'breakpoint$', 'get').mockReturnValue(
          of(BREAKPOINT.md)
        );
      });
      it('should not return page slot when page slot is not defined', () => {
        let results;
        pageLayoutService
          .getPageFoldSlot('template_without_page_fold')
          .subscribe((pf) => (results = pf))
          .unsubscribe();
        expect(results).toBeFalsy();
      });

      it('should not return page slot for unknown page template ', () => {
        let results;
        pageLayoutService
          .getPageFoldSlot('unknown_template')
          .subscribe((pf) => (results = pf))
          .unsubscribe();
        expect(results).toBeFalsy();
      });
    });
  });
});

describe('PageLayoutService', () => {
  let pageLayoutService: PageLayoutService;
  let breakpointService: BreakpointService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        PageLayoutService,
        { provide: CmsService, useClass: MockCmsService },
        { provide: BreakpointService, useClass: MockBreakpointService },
        { provide: LayoutConfig, useValue: {} },
        { provide: PageTemplateService, useClass: MockPageTemplateService },
        {
          provide: FeatureToggles,
          useValue: { enableCustomPageTemplate: false },
        },
        {
          provide: PAGE_LAYOUT_HANDLER,
          useClass: SimplePageLayoutHandler,
          multi: true,
        },
      ],
    });

    pageLayoutService = TestBed.inject(PageLayoutService);
    breakpointService = TestBed.inject(BreakpointService);
  });

  describe('no page layout confguration', () => {
    it('should not return page slot when there is no layout configuration', () => {
      vi.spyOn(breakpointService, 'breakpoint$', 'get').mockReturnValue(
        of(BREAKPOINT.md)
      );
      let results;
      pageLayoutService
        .getPageFoldSlot('template')
        .subscribe((pf) => (results = pf))
        .unsubscribe();
      expect(results).toBeFalsy();
    });
  });
});
