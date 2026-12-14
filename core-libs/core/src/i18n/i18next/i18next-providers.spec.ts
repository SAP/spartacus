import { APP_INITIALIZER } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { of, Subject } from 'rxjs';
import { ConfigInitializerService } from '../../config/config-initializer/config-initializer.service';
import { I18nConfig } from '../config/i18n-config';
import { I18nextInitializer } from './i18next-initializer';
import { i18nextProviders } from './i18next-providers';

class MockConfigInitializerService implements Partial<ConfigInitializerService> {
  getStable() {
    return of({ i18n: {} });
  }
}

class MockI18nextInitializer implements Partial<I18nextInitializer> {
  initialize() {
    return Promise.resolve({});
  }
}

describe('i18nextProviders', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: ConfigInitializerService,
          useClass: MockConfigInitializerService,
        },
        {
          provide: I18nextInitializer,
          useClass: MockI18nextInitializer,
        },
        i18nextProviders,
      ],
    });
  });
  describe('APP_INITIALIZER', () => {
    it('should initialize `i18next` ONLY after the `i18n` config is stable', async () => {
      const configInitializerService = TestBed.inject(ConfigInitializerService);
      const i18nextInitializer = TestBed.inject(I18nextInitializer);

      const mockStableConfig$ = new Subject<I18nConfig>();
      vi.spyOn(configInitializerService, 'getStable').mockReturnValue(
        mockStableConfig$
      );
      vi.spyOn(i18nextInitializer, 'initialize');

      const appInitializers = TestBed.inject(APP_INITIALIZER);
      TestBed.runInInjectionContext(() => appInitializers[0]());

      expect(configInitializerService.getStable).toHaveBeenCalledWith('i18n');
      expect(i18nextInitializer.initialize).not.toHaveBeenCalled();

      mockStableConfig$.next({ i18n: {} });
      mockStableConfig$.complete();

      await new Promise((resolve) => setTimeout(resolve, 0));
      expect(i18nextInitializer.initialize).toHaveBeenCalled();
    });

    it('should resolve its promise only after `i18next` is initialized', async () => {
      const configInitializerService = TestBed.inject(ConfigInitializerService);
      const i18nextInitializer = TestBed.inject(I18nextInitializer);
      const appInitializers = TestBed.inject(APP_INITIALIZER);

      let mockResolveI18nextInitialize: Function | undefined;
      vi.spyOn(i18nextInitializer, 'initialize').mockReturnValue(
        new Promise((resolve) => {
          mockResolveI18nextInitialize = resolve;
        })
      );
      vi.spyOn(configInitializerService, 'getStable');

      let appInitializerResolved = false;
      (
        TestBed.runInInjectionContext(() =>
          appInitializers[0]()
        ) as Promise<any>
      ).then(() => {
        appInitializerResolved = true;
      });

      expect(appInitializerResolved).toBe(false);
      mockResolveI18nextInitialize?.();
      await new Promise((resolve) => setTimeout(resolve, 0));
      expect(appInitializerResolved).toBe(true);
    });
  });
});
