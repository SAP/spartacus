/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  _CdkPrivateStyleLoader,
  _VisuallyHiddenLoader,
} from '@angular/cdk/private';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it, vi } from 'vitest';
import { ConfiguratorCdkPrivateStyleLoader } from './configurator-cdk-private-style-loader';

describe('ConfiguratorCdkPrivateStyleLoader', () => {
  function configureLoader(): _CdkPrivateStyleLoader {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: _CdkPrivateStyleLoader,
          useClass: ConfiguratorCdkPrivateStyleLoader,
        },
      ],
    });
    return TestBed.inject(_CdkPrivateStyleLoader);
  }

  it('should not load CDK overlay structural styles', () => {
    const overlayStyleLoader = class OverlayStyleLoader {
      static ɵcmp = {
        styles: ['.cdk-overlay-container { position: fixed; }'],
      };
    };

    const loader = configureLoader();
    const loadSpy = vi.spyOn(_CdkPrivateStyleLoader.prototype, 'load');

    loader.load(overlayStyleLoader);

    expect(loadSpy).not.toHaveBeenCalled();

    loadSpy.mockRestore();
  });

  it('should match overlay loaders via styles containing .cdk-overlay-container', () => {
    const overlayStyleLoader = class OverlayStyleLoader {
      static ɵcmp = {
        styles: [
          '.other { color: red; }',
          '.cdk-overlay-container { position: fixed; }',
        ],
      };
    };

    const loader = configureLoader();
    const loadSpy = vi.spyOn(_CdkPrivateStyleLoader.prototype, 'load');

    loader.load(overlayStyleLoader);

    expect(loadSpy).not.toHaveBeenCalled();

    loadSpy.mockRestore();
  });

  it('should treat missing styles as a non-overlay loader and delegate to the parent', () => {
    const loaderWithoutStyles = class LoaderWithoutStyles {
      static ɵcmp = {};
    };

    const loader = configureLoader();

    expect(() => loader.load(loaderWithoutStyles)).toThrow();
  });

  it('should treat explicit undefined styles as a non-overlay loader', () => {
    const loaderWithUndefinedStyles = class LoaderWithUndefinedStyles {
      static ɵcmp = {
        styles: undefined,
      };
    };

    const loader = configureLoader();

    expect(() => loader.load(loaderWithUndefinedStyles)).toThrow();
  });

  it('should run the parent loader for real non-overlay CDK style components', () => {
    const loader = configureLoader();

    expect(() => loader.load(_VisuallyHiddenLoader)).not.toThrow();
    expect(() => loader.load(_VisuallyHiddenLoader)).not.toThrow();
  });
});
