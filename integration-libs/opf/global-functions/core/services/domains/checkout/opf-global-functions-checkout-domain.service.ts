/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  ComponentRef,
  Injectable,
  NgZone,
  ViewContainerRef,
  inject,
} from '@angular/core';
import { ActiveCartFacade } from '@spartacus/cart/base/root';
import { RoutingService, WindowRef } from '@spartacus/core';
import {
  OpfErrorDialogOptions,
  OpfMetadataStoreService,
  OpfPage,
  defaultOpfErrorDialogOptions,
} from '@spartacus/opf/base/root';
import {
  OpfPaymentEventsService,
  OpfPaymentSessionData,
  OpfPaymentUpdateConfig,
} from '@spartacus/opf/payment/root';
import { LAUNCH_CALLER, LaunchDialogService } from '@spartacus/storefront';
import { Observable, firstValueFrom } from 'rxjs';
import { take } from 'rxjs/operators';
import { OpfGlobalFunctionsSharedService } from '../../opf-global-functions-shared.service';

@Injectable()
export class OpfGlobalFunctionsCheckoutDomainService {
  protected winRef = inject(WindowRef);
  protected ngZone = inject(NgZone);
  protected launchDialogService = inject(LaunchDialogService);
  protected opfMetadataStoreService = inject(OpfMetadataStoreService);
  protected opfPaymentEventsService = inject(OpfPaymentEventsService);
  protected routingService = inject(RoutingService);
  protected sharedService = inject(OpfGlobalFunctionsSharedService);
  protected activeCartFacade = inject(ActiveCartFacade);

  protected loaderSpinnerCpntRef: void | Observable<
    ComponentRef<any> | undefined
  >;

  startLoadIndicator(vcr?: ViewContainerRef): void {
    if (!vcr) {
      return;
    }
    this.ngZone.run(() => {
      if (this.loaderSpinnerCpntRef) {
        this.sharedService.stopLoaderSpinner(this.loaderSpinnerCpntRef);
      }
      this.loaderSpinnerCpntRef = this.sharedService.startLoaderSpinner(vcr);
    });
  }

  stopLoadIndicator(): void {
    this.ngZone.run(() => {
      this.sharedService.stopLoaderSpinner(this.loaderSpinnerCpntRef);
    });
  }

  throwPaymentError(
    vcr?: ViewContainerRef,
    opfErrorDialogOptions: OpfErrorDialogOptions = defaultOpfErrorDialogOptions
  ): void {
    if (!vcr) {
      return;
    }
    this.ngZone.run(() => {
      const dialog = this.launchDialogService.openDialog(
        LAUNCH_CALLER.OPF_ERROR,
        undefined,
        vcr,
        opfErrorDialogOptions
      );

      if (dialog) {
        dialog.pipe(take(1)).subscribe();
      }
    });
  }

  reinitiatePaymentForm(paymentOptionId?: number): Promise<boolean> {
    return this.ngZone.run(() => {
      this.opfPaymentEventsService.emitReinitiatePaymentEvent(paymentOptionId);
      return Promise.resolve(true);
    });
  }

  handle3DSRedirect(
    threeDsURL: string,
    paymentSessionId?: string
  ): Promise<void> {
    return this.ngZone.run(async () => {
      const finalPaymentSessionId =
        this.sharedService.requirePaymentSessionId(paymentSessionId);

      if (!threeDsURL) {
        return Promise.reject(new Error('threeDsURL is required'));
      }

      const returnPath = this.routingService.getFullUrl({
        cxRoute: OpfPage.RESULT_PAGE,
      });

      const opfPaymentCartId = await firstValueFrom(
        this.activeCartFacade.takeActiveCartId().pipe(take(1))
      );

      this.opfMetadataStoreService.updateOpfMetadata({
        opfPaymentSessionId: finalPaymentSessionId,
        opfPaymentCartId,
        is3DSRedirect: true,
        opf3DSRedirectReturnPath: returnPath,
      });

      if (this.winRef.nativeWindow) {
        this.winRef.nativeWindow.location.href = threeDsURL;
      }
      return Promise.resolve();
    });
  }

  updatePaymentTransaction(
    updatePaymentConfig: OpfPaymentUpdateConfig
  ): Promise<OpfPaymentSessionData> {
    return this.sharedService.updatePaymentTransaction(updatePaymentConfig);
  }
}
