/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
  inject,
} from '@angular/core';
import {
  FeatureToggles,
  GlobalMessageService,
  GlobalMessageType,
} from '@spartacus/core';
import {
  ConfiguratorRouter,
  ConfiguratorRouterExtractorService,
} from '@spartacus/product-configurator/common';
import {
  KeyboardFocusService,
  LAUNCH_CALLER,
  LaunchDialogService,
} from '@spartacus/storefront';
import { Observable, Subscription, of } from 'rxjs';
import {
  delay,
  distinctUntilChanged,
  filter,
  skip,
  switchMap,
  take,
} from 'rxjs/operators';
import { ConfiguratorCommonsService } from '../../core/facade/configurator-commons.service';
import { ConfiguratorGroupsService } from '../../core/facade/configurator-groups.service';
import { Configurator } from '../../core/model/configurator.model';
import { ConfiguratorExpertModeService } from '../../core/services/configurator-expert-mode.service';
import { ConfiguratorMessageConfig } from '../config/configurator-message.config';
import { ConfiguratorGroupComponent } from '../group/configurator-group.component';

@Component({
  selector: 'cx-configurator-form',
  templateUrl: './configurator-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgIf, ConfiguratorGroupComponent, NgFor, AsyncPipe],
})
export class ConfiguratorFormComponent implements OnInit, OnDestroy {
  protected subscription = new Subscription();
  protected updateMessageVisible = false;

  protected keyboardFocusService = inject(KeyboardFocusService);
  private featureToggles = inject(FeatureToggles);
  protected configuratorMessageConfig = inject(ConfiguratorMessageConfig);

  routerData$: Observable<ConfiguratorRouter.Data> =
    this.configRouterExtractorService.extractRouterData();

  configuration$: Observable<Configurator.Configuration> =
    this.routerData$.pipe(
      filter(
        (routerData) =>
          routerData.pageType === ConfiguratorRouter.PageType.CONFIGURATION
      ),
      switchMap((routerData) => {
        return this.configuratorCommonsService.getOrCreateConfiguration(
          routerData.owner,
          routerData.configIdTemplate
        );
      })
    );

  currentGroup$: Observable<Configurator.Group> = this.routerData$.pipe(
    switchMap((routerData) =>
      this.configuratorGroupsService.getCurrentGroup(routerData.owner)
    )
  );

  constructor(
    protected configuratorCommonsService: ConfiguratorCommonsService,
    protected configuratorGroupsService: ConfiguratorGroupsService,
    protected configRouterExtractorService: ConfiguratorRouterExtractorService,
    protected configExpertModeService: ConfiguratorExpertModeService,
    protected launchDialogService: LaunchDialogService,
    protected globalMessageService: GlobalMessageService
  ) {}

  ngOnDestroy(): void {
    this.removeUpdateMessage();
    this.subscription.unsubscribe();
  }

  protected listenForPendingChanges(): void {
    this.subscription.add(
      this.routerData$
        .pipe(
          switchMap((routerData) =>
            this.configuratorCommonsService.hasPendingChanges(routerData.owner)
          ),
          distinctUntilChanged(),
          switchMap((hasPendingChanges) =>
            hasPendingChanges
              ? of(true).pipe(
                  delay(
                    this.configuratorMessageConfig.productConfigurator
                      ?.updateConfigurationMessage?.waitingTime || 1000
                  )
                )
              : of(false)
          )
        )
        .subscribe((showUpdateMessage) => {
          if (showUpdateMessage) {
            this.displayUpdateMessage();
          } else {
            this.removeUpdateMessage();
          }
        })
    );
  }

  protected displayUpdateMessage(): void {
    if (this.updateMessageVisible) {
      return;
    }
    this.globalMessageService.add(
      { key: 'configurator.header.updateMessage' },
      GlobalMessageType.MSG_TYPE_INFO
    );
    this.updateMessageVisible = true;
  }

  protected removeUpdateMessage(): void {
    if (!this.updateMessageVisible) {
      return;
    }
    this.globalMessageService.remove(GlobalMessageType.MSG_TYPE_INFO);
    this.updateMessageVisible = false;
  }

  protected listenForConflictResolution(): void {
    this.subscription.add(
      this.routerData$
        .pipe(
          switchMap((routerData) =>
            this.configuratorCommonsService.hasConflicts(routerData.owner)
          ),
          distinctUntilChanged(), // we are interested only in status changes
          skip(1), // we skip the very first emission to avoid the change fron undefined -> no conflicts
          filter((hasConflicts) => !hasConflicts)
        )
        .subscribe(() => this.displayConflictResolvedMessage())
    );
  }

  protected displayConflictResolvedMessage(): void {
    this.globalMessageService.add(
      { key: 'configurator.header.conflictsResolved' },
      GlobalMessageType.MSG_TYPE_CONFIRMATION
    );
  }

  ngOnInit(): void {
    this.listenForPendingChanges();
    this.listenForConflictResolution();

    this.routerData$
      .pipe(
        switchMap((routerData) => {
          return this.configuratorCommonsService.getConfiguration(
            routerData.owner
          );
        }),
        take(1)
      )
      .subscribe((configuration) => {
        this.configuratorCommonsService.checkConflictSolverDialog(
          configuration.owner
        );
      });

    this.routerData$
      .pipe(
        filter((routingData) => routingData.displayRestartDialog === true),
        switchMap((routerData) => {
          return this.configuratorCommonsService.getConfiguration(
            routerData.owner
          );
        }),
        take(1),
        filter(
          (configuration) =>
            configuration.interactionState.newConfiguration === false
        ),
        delay(0) // Delay because we first want the form to react on data changes
      )
      .subscribe((configuration) => {
        this.launchDialogService.openDialogAndSubscribe(
          LAUNCH_CALLER.CONFIGURATOR_RESTART_DIALOG,
          undefined,
          { owner: configuration.owner }
        );
      });

    this.routerData$.pipe(take(1)).subscribe((routingData) => {
      // Resolving issues (overview or cart banner): navigate to conflicts or the
      // first incomplete group. Bundle line deep links use rowId only.
      if (routingData.resolveIssues) {
        this.configuratorCommonsService
          .hasConflicts(routingData.owner)
          .pipe(take(1))
          .subscribe((hasConflicts) => {
            if (hasConflicts && !routingData.skipConflicts) {
              this.configuratorGroupsService.navigateToConflictSolver(
                routingData.owner
              );

              //Only check for Incomplete group when there are no conflicts or conflicts should be skipped
            } else {
              this.configuratorGroupsService.navigateToFirstIncompleteGroup(
                routingData.owner
              );
            }
          });
      } else if (
        routingData.rowId &&
        this.featureToggles.productConfiguratorCPQContainer
      ) {
        // Clear persisted focus before entering the configurator UI
        this.keyboardFocusService.clear();
        this.configuratorGroupsService.navigateToContainerRow(
          routingData.owner,
          routingData.rowId
        );
      } else {
        this.keyboardFocusService.clear();
      }

      if (routingData.expMode) {
        this.configExpertModeService?.setExpModeRequested(routingData.expMode);
      }
    });
  }

  /**
   * Verifies whether the navigation to a conflict group is enabled.
   * @param configuration Current configuration
   * @returns {boolean} Returns 'true' if the navigation to a conflict group is enabled, otherwise 'false'.
   */
  isNavigationToGroupEnabled(
    configuration: Configurator.Configuration
  ): boolean {
    return !configuration.immediateConflictResolution;
  }

  /**
   * Checks if conflict solver dialog is active
   * @param configuration
   * @returns Conflict solver dialog active?
   */
  isDialogActive(configuration: Configurator.Configuration): boolean {
    return configuration.interactionState.showConflictSolverDialog ?? false;
  }
}
