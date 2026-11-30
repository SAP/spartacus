/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { Injectable } from '@angular/core';
import { Actions, ofType } from '@ngrx/effects';
import {
  BehaviorSubject,
  defer,
  Observable,
  shareReplay,
  Subject,
  Subscription,
} from 'rxjs';
import { map, switchMap, takeUntil } from 'rxjs/operators';
import { AuthActions } from '../../auth/user-auth/store/actions/index';
import { SiteContextActions } from '../../site-context/store/actions/index';
import { CmsPageTemplateConnector } from '../connectors/page/cms-page-template.connector';
import { CustomPageTemplate, CustomSection } from '../model/page.model';
@Injectable({ providedIn: 'root' })
export class PageTemplateService {
  private readonly cache = new Map<
    string,
    Observable<CustomPageTemplate | null>
  >();

  private readonly refresh$ = new BehaviorSubject<void>(undefined);
  private readonly reset$ = new Subject<void>();
  private readonly subscription = new Subscription();

  constructor(
    protected connector: CmsPageTemplateConnector,
    protected actions$: Actions
  ) {
    this.subscription.add(
      this.actions$
        .pipe(
          ofType(
            SiteContextActions.LANGUAGE_CHANGE,
            AuthActions.LOGIN,
            AuthActions.LOGOUT
          )
        )
        .subscribe(() => {
          this.cache.clear();
          // Cancel old requests before notifying existing template subscribers.
          this.reset$.next();
          this.refresh$.next();
        })
    );
  }

  getPageTemplate(templateId: string): Observable<CustomPageTemplate | null> {
    return this.refresh$.pipe(
      switchMap(() => {
        let cached = this.cache.get(templateId);
        if (!cached) {
          cached = defer(() => this.connector.get(templateId)).pipe(
            takeUntil(this.reset$),
            shareReplay(1)
          );
          this.cache.set(templateId, cached);
        }
        return cached;
      })
    );
  }

  getPageTemplateSections(templateId: string): Observable<CustomSection[]> {
    return this.getPageTemplate(templateId).pipe(
      map((template) => template?.sections ?? [])
    );
  }

  getShellTemplate(templateId: string): Observable<string> {
    return this.getPageTemplate(templateId).pipe(
      map((template) => template?.shellTemplate ?? '')
    );
  }
}
