/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { NgFor, NgIf } from '@angular/common';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  HostBinding,
  inject,
  Input,
  OnDestroy,
  OnInit,
  Renderer2,
} from '@angular/core';
import {
  CmsService,
  ContentSlotComponentData,
  ContentSlotData,
  DynamicAttributeService,
  FeatureToggles,
  isNotUndefined,
} from '@spartacus/core';
import { BehaviorSubject, Observable, of, Subscription } from 'rxjs';
import {
  distinctUntilChanged,
  filter,
  map,
  scan,
  startWith,
  switchMap,
  tap,
} from 'rxjs/operators';
import { IntersectionOptions } from '../../../layout/loading/intersection.model';
import { OutletDirective } from '../../outlet/outlet.directive';
import { ComponentWrapperDirective } from '../component/component-wrapper.directive';
import { PageSlotService } from './page-slot.service';

/**
 * The `PageSlotComponent` is used to render the CMS page slot and it's components.
 *
 * The Page slot host element will be supplemented with css classes so that the layout
 * can be fully controlled by customers:
 * - The page slot _position_ is added as a css class by default.
 * - The `cx-pending` is added for as long as the slot hasn't start loading.
 * - The `page-fold` style class is added for the page slot which is configured as the page fold.
 */
@Component({
  selector: 'cx-page-slot,[cx-page-slot]',
  templateUrl: './page-slot.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgIf, OutletDirective, NgFor, ComponentWrapperDirective],
})
export class PageSlotComponent implements OnInit, OnDestroy {
  private featureToggles = inject(FeatureToggles);
  /**
   * The position represents the unique key for a page slot on a single page, but can
   * be reused cross pages.
   *
   * The position is used to find the CMS components for the page slot. It is also
   * added as an additional CSS class so that layout can be applied.
   */
  @HostBinding('attr.position')
  @Input()
  set position(value: string | undefined) {
    this.position$.next(value);
  }
  get position(): string | undefined {
    return this.position$.value;
  }

  /**
   * Maintains css classes introduced by the host and adds additional classes.
   */
  @Input() @HostBinding() class: string;

  /**
   * Indicates that the page slot is the last page slot above the fold.
   */
  @HostBinding('class.page-fold') @Input() isPageFold = false;

  /**
   * Indicates that the components of the page slot haven't been loaded as long
   * as the isPending state is true.
   */
  @HostBinding('class.cx-pending') isPending = true;

  /**
   * Indicates that the page slot doesn't contain any components. This is no
   * longer used in spartacus, but kept for backwards compatibility.
   */
  @HostBinding('class.has-components') @Input() hasComponents = false;

  protected position$ = new BehaviorSubject<string | undefined>(undefined);

  components: ContentSlotComponentData[];

  /**
   * Monotonically increasing counter that advances each time a SmartEdit force
   * refresh is requested (see `CmsService.getForceRefresh`). It is folded into
   * the `*ngFor` `trackBy` key so that every component wrapper is destroyed and
   * recreated on a slot refresh, even when the component UIDs are unchanged
   * (e.g. after an invisible→visible toggle). Only active when the
   * `smartEditClearComponentStateAfterPageLoad` feature toggle is enabled.
   */
  protected forceRefreshTick = 0;

  protected forceRefreshTick$: Observable<number> = this.featureToggles
    .smartEditClearComponentStateAfterPageLoad
    ? this.cmsService.getForceRefresh().pipe(
        scan((n) => n + 1, 0),
        startWith(0)
      )
    : of(0);

  protected slot$: Observable<ContentSlotData> = this.featureToggles
    .smartEditClearComponentStateAfterPageLoad
    ? this.forceRefreshTick$.pipe(
        tap((tick) => (this.forceRefreshTick = tick)),
        switchMap(() =>
          this.position$.pipe(
            filter(isNotUndefined),
            switchMap((position) => this.cmsService.getContentSlot(position)),
            distinctUntilChanged(this.isDistinct.bind(this))
          )
        )
      )
    : this.position$.pipe(
        filter(isNotUndefined),
        switchMap((position) => this.cmsService.getContentSlot(position)),
        distinctUntilChanged(this.isDistinct.bind(this))
      );

  /** Observes the components for the given page slot. */
  components$: Observable<ContentSlotComponentData[]> = this.slot$.pipe(
    map((slot) => slot?.components ?? [])
  );

  protected subscription: Subscription = new Subscription();

  /** Keeps track of the pending components that must be loaded for the page slot */
  private pendingComponentCount = 0;

  /** Tracks the last used position, in case the page slot is used dynamically */
  private lastPosition: string;
  constructor(
    protected cmsService: CmsService,
    protected dynamicAttributeService: DynamicAttributeService,
    protected renderer: Renderer2,
    protected elementRef: ElementRef,
    protected cd: ChangeDetectorRef,
    protected pageSlotService: PageSlotService
  ) {}

  ngOnInit() {
    this.subscription.add(
      this.slot$.pipe(tap((slot) => this.decorate(slot))).subscribe((value) => {
        this.components = value?.components ?? [];
        this.cd.markForCheck();
      })
    );
  }

  protected decorate(slot: ContentSlotData): void {
    let cls = this.class || '';

    if (this.lastPosition && cls.indexOf(this.lastPosition) > -1) {
      cls = cls.replace(this.lastPosition, '');
    }
    if (this.position$.value) {
      cls += ` ${this.position$.value}`;
      this.lastPosition = this.position$.value;
    }

    // host bindings
    this.pending = slot?.components?.length || 0;
    this.hasComponents = slot?.components ? slot.components.length > 0 : false;
    if (cls && cls !== this.class) {
      this.class = cls;
      // manually set classes for when change detection will not update host binding
      this.renderer.setAttribute(
        this.elementRef.nativeElement,
        'class',
        this.class
      );
    }

    if (slot) {
      this.dynamicAttributeService.addAttributesToSlot(
        this.elementRef.nativeElement,
        this.renderer,
        slot
      );
    }
  }

  /**
   * Sets the pending count for the page slot components. Once all pending components are
   * loaded, the `isPending` flag is updated, so that the associated class can be updated
   */
  protected set pending(count: number) {
    this.pendingComponentCount = count;
    this.isPending = this.pendingComponentCount > 0;
  }

  protected get pending(): number {
    return this.pendingComponentCount;
  }

  /*
   * Is triggered when a component is added to the view. This is used to
   * update the pending count
   */
  isLoaded(loadState: boolean) {
    if (loadState) {
      this.pending--;
      this.cd.markForCheck();
    }
  }

  /**
   * `trackBy` function for the component `*ngFor`.
   *
   * By default components are tracked by their `uid` so Angular reuses the
   * existing views. When the `smartEditClearComponentStateAfterPageLoad`
   * feature toggle is enabled, the current `forceRefreshTick` is folded into
   * the key: after a SmartEdit slot refresh the tick advances, every key
   * changes, and Angular destroys and recreates each `ComponentWrapperDirective`.
   * This guarantees the wrapper re-subscribes to a fresh component data stream
   * even when the component UID is unchanged (invisible→visible toggle) —
   * CXSPA-14622.
   */
  trackComponent = (
    _index: number,
    component: ContentSlotComponentData
  ): string => {
    const uid = component.uid ?? component.flexType ?? '';
    return this.featureToggles.smartEditClearComponentStateAfterPageLoad
      ? `${uid}_${this.forceRefreshTick}`
      : uid;
  };

  /**
   * The `DeferLoadingStrategy` indicates whether the component should be
   * rendered instantly or whether it should be deferred.
   */
  getComponentDeferOptions(componentType: string): IntersectionOptions {
    return this.pageSlotService.getComponentDeferOptions(
      this.position,
      componentType
    );
  }

  protected isDistinct(
    old: ContentSlotData,
    current: ContentSlotData
  ): boolean {
    return Boolean(
      current.components &&
        old.components &&
        old.components.length === current.components.length &&
        !old.components.find(
          (el, index) => el.uid !== current.components?.[index].uid
        )
    );
  }

  ngOnDestroy() {
    this.subscription?.unsubscribe();
  }
}
