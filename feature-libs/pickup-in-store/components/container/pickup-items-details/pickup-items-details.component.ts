/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { AsyncPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
  model,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { CmsPickupItemDetails, TranslatePipe, UrlPipe } from '@spartacus/core';
import { DeliveryPointOfService } from '@spartacus/pickup-in-store/root';
import {
  CmsComponentData,
  ICON_TYPE,
  IconComponent,
  MediaComponent,
} from '@spartacus/storefront';
import { Observable } from 'rxjs';
import { take, tap } from 'rxjs/operators';
import { StoreAddressComponent } from '../../presentational/store/store-address/store-address.component';
import { StoreScheduleComponent } from '../../presentational/store/store-schedule/store-schedule.component';
import { DeliveryPointsService } from '../../services/delivery-points.service';

@Component({
  selector: 'cx-pick-up-in-store-items-details',
  templateUrl: './pickup-items-details.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    StoreAddressComponent,
    StoreScheduleComponent,
    RouterLink,
    IconComponent,
    MediaComponent,
    AsyncPipe,
    TranslatePipe,
    UrlPipe,
  ],
})
export class PickUpItemsDetailsComponent implements OnInit {
  protected component =
    inject<CmsComponentData<CmsPickupItemDetails>>(CmsComponentData);
  protected deliveryPointsService = inject(DeliveryPointsService);

  readonly showEdit = model<boolean>();
  readonly itemsDetails = model<Observable<Array<DeliveryPointOfService>>>();
  readonly ICON_TYPE = ICON_TYPE;

  protected context: string;
  ngOnInit() {
    this.component.data$
      .pipe(
        tap((data: CmsPickupItemDetails) => {
          this.showEdit.set(data.showEdit);
          this.context = data.context;
          this.itemsDetails.set(
            data.context === 'order'
              ? this.deliveryPointsService.getDeliveryPointsOfServiceFromOrder()
              : this.deliveryPointsService.getDeliveryPointsOfServiceFromCart()
          );
        }),
        take(1)
      )
      .subscribe();
  }
}
