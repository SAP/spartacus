/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { AsyncPipe } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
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

/**
 * Displays a persistent "update in progress" banner while a background
 * configuration update is pending.
 *
 * Unlike a `GlobalMessageService` message, it shows a loading spinner and its
 * visibility is bound to live state rather than being a one-shot notification:
 *
 * - Visible while `hasPendingChanges` is true, hidden the instant it turns false.
 * - Debounced: shown only if an update is still running after `waitingTime`
 *   (see {@link ConfiguratorMessageConfig}), so quick updates never flash it.
 * - Pins to the viewport top once its own position in the page scrolls away
 *   (see {@link pinToViewportTop}).
 */
@Component({
  selector: 'cx-configurator-update-message',
  templateUrl: './configurator-update-message.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SpinnerComponent, AsyncPipe, TranslatePipe],
})
export class ConfiguratorUpdateMessageComponent
  implements AfterViewInit, OnDestroy
{
  /**
   * When true, the banner's own position in the page (the top edge of the host
   * element) has scrolled above the viewport, so the banner is pinned to the
   * viewport top.
   */
  pinToViewportTop = false;

  private hostIntersectionObserver?: IntersectionObserver;

  private featureToggles = inject(FeatureToggles);
  protected changeDetectorRef = inject(ChangeDetectorRef);
  protected elementRef = inject<ElementRef<HTMLElement>>(ElementRef);

  hasPendingChanges$: Observable<boolean> = this.configRouterExtractorService
    .extractRouterData()
    .pipe(
      switchMap((routerData) =>
        this.configuratorCommonsService.hasPendingChanges(routerData.owner)
      ),
      distinctUntilChanged(), // avoid subsequent emissions of the same value from the source observable
      switchMap(
        (isLoading) =>
          isLoading
            ? of(isLoading).pipe(
                delay(
                  this.config.productConfigurator?.updateConfigurationMessage
                    ?.waitingTime || 1000
                )
              ) // delay information if it is loading
            : of(isLoading) // inform immediately if it's not loading anymore
      )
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

    // The host stays in the page flow (also with zero height while the banner
    // is pinned), so its top edge marks the banner's own position in the page.
    this.hostIntersectionObserver = new IntersectionObserver(
      ([entry]) => {
        const pinToViewportTop =
          !!entry &&
          entry.intersectionRatio < 1 &&
          entry.boundingClientRect.top < 0;
        if (pinToViewportTop === this.pinToViewportTop) {
          return;
        }
        this.pinToViewportTop = pinToViewportTop;
        this.changeDetectorRef.markForCheck();
      },
      { threshold: 1 }
    );
    this.hostIntersectionObserver.observe(this.elementRef.nativeElement);
  }

  ngOnDestroy(): void {
    this.hostIntersectionObserver?.disconnect();
  }
}
