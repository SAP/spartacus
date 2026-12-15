/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { AsyncPipe, DOCUMENT } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
  OnDestroy,
} from '@angular/core';
import {
  FeatureToggles,
  TranslatePipe,
  useFeatureStyles,
} from '@spartacus/core';
import { ConfiguratorRouterExtractorService } from '@spartacus/product-configurator/common';
import { SpinnerComponent } from '@spartacus/storefront';
import { Observable, of } from 'rxjs';
import { delay, distinctUntilChanged, switchMap } from 'rxjs/operators';
import { ConfiguratorCommonsService } from '../../core/facade/configurator-commons.service';
import { ConfiguratorMessageConfig } from '../config/configurator-message.config';

@Component({
  selector: 'cx-configurator-update-message',
  templateUrl: './configurator-update-message.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SpinnerComponent, AsyncPipe, TranslatePipe],
})
export class ConfiguratorUpdateMessageComponent
  implements AfterViewInit, OnDestroy
{
  protected static readonly HEADER_ELEMENT_ID = 'cx-header';

  /**
   * When true, the storefront header is not visible and the update banner is
   * pinned to the viewport top (same visual goal as scrolling past the header).
   */
  pinToViewportTop = false;

  private headerIntersectionObserver?: IntersectionObserver;

  private featureToggles = inject(FeatureToggles);
  protected changeDetectorRef = inject(ChangeDetectorRef);
  protected document = inject(DOCUMENT);

  hasPendingChanges$: Observable<boolean> = this.configRouterExtractorService
    .extractRouterData()
    .pipe(
      switchMap((routerData) =>
        this.configuratorCommonsService.hasPendingChanges(routerData.owner)
      ),
      distinctUntilChanged(), // avoid subsequent emissions of the same value from the source observable
      switchMap((hasPendingChanges) => {
        const messageConfig =
          this.config.productConfigurator?.updateConfigurationMessage;
        const showDelayMs = messageConfig?.waitingTime ?? 1000;
        const hideDelayMs =
          messageConfig?.hideWaitingTime ?? messageConfig?.waitingTime ?? 1000;

        return of(hasPendingChanges).pipe(
          delay(hasPendingChanges ? showDelayMs : hideDelayMs)
        );
      })
    );

  constructor(
    protected configuratorCommonsService: ConfiguratorCommonsService,
    protected configRouterExtractorService: ConfiguratorRouterExtractorService,
    protected config: ConfiguratorMessageConfig
  ) {
    useFeatureStyles('productConfiguratorUpdateMsg');
  }

  ngAfterViewInit(): void {
    if (
      !this.featureToggles.productConfiguratorUpdateMsg ||
      typeof IntersectionObserver === 'undefined'
    ) {
      return;
    }

    const header = this.document.getElementById(
      ConfiguratorUpdateMessageComponent.HEADER_ELEMENT_ID
    );
    if (!header) {
      return;
    }

    this.headerIntersectionObserver = new IntersectionObserver(
      ([entry]) => {
        const pinToViewportTop = !entry?.isIntersecting;
        if (pinToViewportTop === this.pinToViewportTop) {
          return;
        }
        this.pinToViewportTop = pinToViewportTop;
        this.changeDetectorRef.markForCheck();
      },
      { threshold: 0 }
    );
    this.headerIntersectionObserver.observe(header);
  }

  ngOnDestroy(): void {
    this.headerIntersectionObserver?.disconnect();
  }
}
