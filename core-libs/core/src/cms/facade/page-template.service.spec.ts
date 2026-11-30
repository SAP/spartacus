/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { Actions } from '@ngrx/effects';
import { Action } from '@ngrx/store';
import { firstValueFrom, Observable, of, Subject, Subscription } from 'rxjs';
import { AuthActions } from '../../auth/user-auth/store/actions/index';
import { SiteContextActions } from '../../site-context/store/actions/index';
import { CustomPageTemplate, CustomSection } from '../model/page.model';
import { CmsActions } from '../store/actions/index';
import { PageTemplateService } from './page-template.service';

const mockSections: CustomSection[] = [
  { name: 'header', sectionItems: [] },
  { name: 'footer', sectionItems: [] },
];

const mockTemplate: CustomPageTemplate = {
  id: 'testTemplate',
  name: 'Test Template',
  shellTemplate: 'ShellComponent',
  sections: mockSections,
  origin: 'CUSTOM',
};

describe('PageTemplateService', () => {
  let service: PageTemplateService;
  let connector: { get: ReturnType<typeof vi.fn> };
  let actions$: Subject<Action>;
  let subscriptions: Subscription;

  beforeEach(() => {
    connector = {
      get: vi.fn().mockReturnValue(of(mockTemplate)),
    };
    actions$ = new Subject<Action>();
    subscriptions = new Subscription();
    service = new PageTemplateService(connector as any, new Actions(actions$));
  });

  afterEach(() => {
    subscriptions.unsubscribe();
    actions$.complete();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getPageTemplate', () => {
    it('should defer the connector call until subscription', async () => {
      const template$ = service.getPageTemplate('testTemplate');

      expect(connector.get).not.toHaveBeenCalled();
      expect(await firstValueFrom(template$)).toEqual(mockTemplate);
      expect(connector.get).toHaveBeenCalledTimes(1);
    });

    it('should call connector.get with the given templateId', async () => {
      await firstValueFrom(service.getPageTemplate('testTemplate'));
      expect(connector.get).toHaveBeenCalledWith('testTemplate');
    });

    it('should return the template from the connector', async () => {
      const result = await firstValueFrom(
        service.getPageTemplate('testTemplate')
      );
      expect(result).toEqual(mockTemplate);
    });

    it('should cache the result and not call connector again for the same templateId', async () => {
      await firstValueFrom(service.getPageTemplate('testTemplate'));
      await firstValueFrom(service.getPageTemplate('testTemplate'));
      expect(connector.get).toHaveBeenCalledTimes(1);
    });

    it('should call connector separately for different templateIds', async () => {
      connector.get
        .mockReturnValueOnce(of(mockTemplate))
        .mockReturnValueOnce(of({ ...mockTemplate, id: 'other' }));
      await firstValueFrom(service.getPageTemplate('testTemplate'));
      await firstValueFrom(service.getPageTemplate('other'));
      expect(connector.get).toHaveBeenCalledTimes(2);
      expect(connector.get).toHaveBeenCalledWith('testTemplate');
      expect(connector.get).toHaveBeenCalledWith('other');
    });

    it('should replay the last value to new subscribers', async () => {
      const subject = new Subject<CustomPageTemplate>();
      connector.get.mockReturnValue(subject.asObservable());

      const results: (CustomPageTemplate | null)[] = [];
      subscriptions.add(
        service
          .getPageTemplate('testTemplate')
          .subscribe((v) => results.push(v))
      );
      subject.next(mockTemplate);

      // second subscriber after value emitted — shareReplay should replay
      expect(
        await firstValueFrom(service.getPageTemplate('testTemplate'))
      ).toEqual(mockTemplate);
      expect(results).toEqual([mockTemplate]);
      expect(connector.get).toHaveBeenCalledTimes(1);
    });

    it.each([
      SiteContextActions.LANGUAGE_CHANGE,
      AuthActions.LOGIN,
      AuthActions.LOGOUT,
    ])('should invalidate cached templates on %s', async (type) => {
      await firstValueFrom(service.getPageTemplate('testTemplate'));
      await firstValueFrom(service.getPageTemplate('other'));
      connector.get.mockReturnValue(of({ ...mockTemplate, name: 'Updated' }));

      actions$.next({ type });

      expect(connector.get).toHaveBeenCalledTimes(2);
      expect(
        await firstValueFrom(service.getPageTemplate('testTemplate'))
      ).toEqual({ ...mockTemplate, name: 'Updated' });
      await firstValueFrom(service.getPageTemplate('other'));
      expect(connector.get).toHaveBeenCalledTimes(4);
    });

    it('should refresh existing subscribers and share the new request', () => {
      const updatedTemplate = { ...mockTemplate, name: 'Updated' };
      connector.get
        .mockReturnValueOnce(of(mockTemplate))
        .mockReturnValue(of(updatedTemplate));
      const firstResults: (CustomPageTemplate | null)[] = [];
      const secondResults: (CustomPageTemplate | null)[] = [];
      subscriptions.add(
        service.getPageTemplate('testTemplate').subscribe((value) => {
          firstResults.push(value);
        })
      );
      subscriptions.add(
        service.getPageTemplate('testTemplate').subscribe((value) => {
          secondResults.push(value);
        })
      );

      actions$.next({ type: SiteContextActions.LANGUAGE_CHANGE });

      expect(firstResults).toEqual([mockTemplate, updatedTemplate]);
      expect(secondResults).toEqual(firstResults);
      expect(connector.get).toHaveBeenCalledTimes(2);
    });

    it('should cancel the old request before starting the refreshed request', () => {
      const oldResponse$ = new Subject<CustomPageTemplate>();
      const newResponse$ = new Subject<CustomPageTemplate>();
      const oldRequestUnsubscribed = vi.fn();
      const oldRequest$ = new Observable<CustomPageTemplate>((subscriber) => {
        const subscription = oldResponse$.subscribe(subscriber);
        return () => {
          oldRequestUnsubscribed();
          subscription.unsubscribe();
        };
      });
      connector.get.mockReturnValueOnce(oldRequest$).mockImplementation(() => {
        expect(oldRequestUnsubscribed).toHaveBeenCalledTimes(1);
        return newResponse$;
      });
      const results: (CustomPageTemplate | null)[] = [];
      subscriptions.add(
        service.getPageTemplate('testTemplate').subscribe((value) => {
          results.push(value);
        })
      );

      actions$.next({ type: SiteContextActions.LANGUAGE_CHANGE });
      oldResponse$.next({ ...mockTemplate, name: 'Stale' });
      newResponse$.next(mockTemplate);

      expect(oldRequestUnsubscribed).toHaveBeenCalledTimes(1);
      expect(results).toEqual([mockTemplate]);
      expect(connector.get).toHaveBeenCalledTimes(2);
      oldResponse$.complete();
      newResponse$.complete();
    });

    it('should preserve the cache for unrelated actions', async () => {
      await firstValueFrom(service.getPageTemplate('testTemplate'));

      actions$.next({ type: CmsActions.LOAD_CMS_PAGE_DATA_SUCCESS });

      await firstValueFrom(service.getPageTemplate('testTemplate'));
      expect(connector.get).toHaveBeenCalledTimes(1);
    });
  });

  describe('getPageTemplateSections', () => {
    it('should refresh sections and shell from the same template request', () => {
      const updatedSections: CustomSection[] = [
        { name: 'main', sectionItems: [] },
      ];
      connector.get
        .mockReturnValueOnce(of(mockTemplate))
        .mockReturnValue(
          of({
            ...mockTemplate,
            sections: updatedSections,
            shellTemplate: 'NewShell',
          })
        );
      const sections: CustomSection[][] = [];
      const shells: string[] = [];
      subscriptions.add(
        service.getPageTemplateSections('testTemplate').subscribe((value) => {
          sections.push(value);
        })
      );
      subscriptions.add(
        service.getShellTemplate('testTemplate').subscribe((value) => {
          shells.push(value);
        })
      );

      actions$.next({ type: SiteContextActions.LANGUAGE_CHANGE });

      expect(sections).toEqual([mockSections, updatedSections]);
      expect(shells).toEqual(['ShellComponent', 'NewShell']);
      expect(connector.get).toHaveBeenCalledTimes(2);
    });

    it('should return empty sections for a missing template', async () => {
      connector.get.mockReturnValue(of(null));

      expect(
        await firstValueFrom(service.getPageTemplateSections('missing'))
      ).toEqual([]);
    });
    it('should return sections from the template', async () => {
      const result = await firstValueFrom(
        service.getPageTemplateSections('testTemplate')
      );
      expect(result).toEqual(mockSections);
    });

    it('should return empty array when template has no sections', async () => {
      connector.get.mockReturnValue(
        of({ ...mockTemplate, sections: undefined })
      );
      const result = await firstValueFrom(
        service.getPageTemplateSections('testTemplate')
      );
      expect(result).toEqual([]);
    });
  });

  describe('getShellTemplate', () => {
    it('should return an empty shell for a missing template', async () => {
      connector.get.mockReturnValue(of(null));

      expect(await firstValueFrom(service.getShellTemplate('missing'))).toBe(
        ''
      );
    });
    it('should return shellTemplate from the template', async () => {
      const result = await firstValueFrom(
        service.getShellTemplate('testTemplate')
      );
      expect(result).toBe('ShellComponent');
    });

    it('should return empty string when template has no shellTemplate', async () => {
      connector.get.mockReturnValue(
        of({ ...mockTemplate, shellTemplate: undefined })
      );
      const result = await firstValueFrom(
        service.getShellTemplate('testTemplate')
      );
      expect(result).toBe('');
    });
  });
});
