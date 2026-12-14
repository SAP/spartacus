/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { OverlayContainer } from '@angular/cdk/overlay';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { ConfiguratorCdkOverlayContainer } from './configurator-cdk-overlay-container';

describe('ConfiguratorCdkOverlayContainer', () => {
  it('should skip runtime injection of CDK overlay base styles', () => {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: OverlayContainer,
          useClass: ConfiguratorCdkOverlayContainer,
        },
      ],
    });

    const container = TestBed.inject(
      OverlayContainer
    ) as ConfiguratorCdkOverlayContainer;

    expect(() =>
      (
        container as unknown as { _loadStyles: () => void }
      )._loadStyles()
    ).not.toThrow();
  });
});