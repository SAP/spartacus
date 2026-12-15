import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterState } from '@angular/router';
import { NgSelectModule } from '@ng-select/ng-select';
import {
  GlobalMessageService,
  GlobalMessageType,
  I18nTestingModule,
  RoutingService,
  TranslatePipe,
} from '@spartacus/core';
import {
  CommonConfigurator,
  ConfiguratorModelUtils,
} from '@spartacus/product-configurator/common';
import {
  KeyboardFocusService,
  LAUNCH_CALLER,
  LaunchDialogService,
} from '@spartacus/storefront';
import {
  MockFeatureTogglesController,
  provideMockFeatureToggles,
} from 'core-libs/core/src/features-config/feature-toggles/testing';
import { cold } from 'jasmine-marbles';
import { EMPTY, NEVER, Observable, Subject, of } from 'rxjs';
import { CommonConfiguratorTestUtilsService } from '../../../common/testing/common-configurator-test-utils.service';
import { ConfiguratorCommonsService } from '../../core/facade/configurator-commons.service';
import { ConfiguratorGroupsService } from '../../core/facade/configurator-groups.service';
import { Configurator } from '../../core/model/configurator.model';
import { ConfiguratorExpertModeService } from '../../core/services/configurator-expert-mode.service';
import * as ConfigurationTestData from '../../testing/configurator-test-data';
import { productConfiguration } from '../../testing/configurator-test-data';
import { ConfiguratorTestUtils } from '../../testing/configurator-test-utils';
import { ConfiguratorMessageConfig } from '../config/configurator-message.config';
import { ConfiguratorGroupComponent } from '../group';
import { ConfiguratorFormComponent } from './configurator-form.component';

@Component({
  selector: 'cx-configurator-group',
  template: '',
  imports: [I18nTestingModule, ReactiveFormsModule, NgSelectModule],
})
class MockConfiguratorGroupComponent {
  @Input() group: Configurator.Group;
  @Input() owner: CommonConfigurator.Owner;
  @Input() isNavigationToGroupEnabled = true;
  @Input() isPricingAsync?: boolean;
}

const PRODUCT_CODE = 'CONF_LAPTOP';
const CONFIGURATOR_ROUTE = 'configureCPQCONFIGURATOR';
const CONFIG_ID_TEMPLATE = 'abcd';

const mockRouterState: any = {
  state: {
    params: {
      entityKey: PRODUCT_CODE,
      ownerType: CommonConfigurator.OwnerType.PRODUCT,
    },
    semanticRoute: CONFIGURATOR_ROUTE,
    queryParams: {},
  },
};

const MOCK_ROUTER_STATE_WITH_TEMPLATE: any = {
  state: {
    ...mockRouterState.state,
    queryParams: { configIdTemplate: CONFIG_ID_TEMPLATE },
  },
};

const OWNER = ConfiguratorModelUtils.createOwner(
  CommonConfigurator.OwnerType.PRODUCT,
  PRODUCT_CODE
);

const groups = ConfigurationTestData.productConfiguration.groups;

const configRead: Configurator.Configuration = {
  ...ConfiguratorTestUtils.createConfiguration('a', OWNER),
  consistent: true,
  complete: true,
  productCode: PRODUCT_CODE,
  groups: groups,
};

const configRead2: Configurator.Configuration = {
  ...ConfiguratorTestUtils.createConfiguration('b', OWNER),
  consistent: true,
  complete: true,
  productCode: PRODUCT_CODE,
  groups: groups,
};

let routerStateObservable: Observable<RouterState> = EMPTY;
let configurationCreateObservable: Observable<Configurator.Configuration> =
  EMPTY;
let currentGroupObservable: Observable<string> = EMPTY;
let isConfigurationLoadingObservable: Observable<boolean> = EMPTY;
let hasPendingChangesObservable: Observable<boolean> = of(false);
let waitingTime: number | undefined = 1000;

class MockRoutingService {
  getRouterState(): Observable<RouterState> {
    return routerStateObservable;
  }
}

class MockConfiguratorCommonsService {
  getOrCreateConfiguration(): Observable<Configurator.Configuration> {
    return configurationCreateObservable;
  }

  getConfiguration(): Observable<Configurator.Configuration> {
    return configurationCreateObservable;
  }

  removeConfiguration(): void {}

  updateConfiguration(): void {}

  isConfigurationLoading(): Observable<boolean> {
    return isConfigurationLoadingObservable;
  }

  hasConflicts(): Observable<boolean> {
    return hasConfigurationConflictsObservable;
  }

  hasPendingChanges(): Observable<boolean> {
    return hasPendingChangesObservable;
  }

  checkConflictSolverDialog(): void {}
}

class MockMessageConfig {
  productConfigurator = {
    updateConfigurationMessage: {
      waitingTime: waitingTime,
    },
  };
}

class MockConfiguratorGroupsService {
  getCurrentGroup(): Observable<string> {
    return currentGroupObservable;
  }

  getNextGroup(): Observable<string> {
    return of('');
  }

  getPreviousGroup(): Observable<string> {
    return of('');
  }

  isGroupVisited(): Observable<boolean> {
    return of(true);
  }

  subscribeToUpdateConfiguration() {}

  setGroupStatusVisited(): void {}

  navigateToConflictSolver(): void {}

  navigateToFirstAttributeGroup(): void {}

  navigateToFirstIncompleteGroup(): void {}

  navigateToContainerRow(): void {}

  isConflictGroupType() {}
}

class MockConfiguratorExpertModeService {
  setExpModeRequested(): void {}

  getExpModeRequested() {}

  setExpModeActive(): void {}

  getExpModeActive() {}
}

class MockLaunchDialogService {
  openDialogAndSubscribe() {}
}

class MockGlobalMessageService {
  add(): void {}

  remove(): void {}
}

function checkConfigurationObs(
  routerMarbels: string,
  configurationServiceMarbels: string,
  expectedMarbels: string
) {
  routerStateObservable = cold(routerMarbels, {
    a: mockRouterState,
    b: MOCK_ROUTER_STATE_WITH_TEMPLATE,
  });
  configurationCreateObservable = cold(configurationServiceMarbels, {
    x: configRead,
    y: configRead2,
  });

  const fixture = TestBed.createComponent(ConfiguratorFormComponent);
  const component = fixture.componentInstance;
  expect(component.configuration$).toBeObservable(
    cold(expectedMarbels, { x: configRead, y: configRead2 })
  );
}

function checkCurrentGroupObs(
  routerMarbels: string,
  groupMarbels: string,
  expectedMarbels: string
) {
  routerStateObservable = cold(routerMarbels, {
    a: mockRouterState,
  });
  currentGroupObservable = cold(groupMarbels, {
    u: groups[0],
    v: groups[1],
  });
  const fixture = TestBed.createComponent(ConfiguratorFormComponent);
  const component = fixture.componentInstance;
  expect(component.currentGroup$).toBeObservable(
    cold(expectedMarbels, {
      u: groups[0],
      v: groups[1],
    })
  );
}

function createComponentWithoutData(): ConfiguratorFormComponent {
  fixture = TestBed.createComponent(ConfiguratorFormComponent);
  component = fixture.componentInstance;
  htmlElem = fixture.nativeElement;
  component.currentGroup$ = NEVER;
  component.configuration$ = NEVER;
  fixture.detectChanges();
  return component;
}

let configuration: Configurator.Configuration;

const group: Configurator.Group = structuredClone(
  productConfiguration.groups[0]
);

function createComponentWithData(): ConfiguratorFormComponent {
  fixture = TestBed.createComponent(ConfiguratorFormComponent);
  component = fixture.componentInstance;
  htmlElem = fixture.nativeElement;
  component.currentGroup$ = of(group);
  component.configuration$ = of(configuration);
  fixture.detectChanges();
  return component;
}

function mockRouterStateWithQueryParams(queryParams: {}): Observable<RouterState> {
  return of({
    ...mockRouterState,
    state: {
      ...mockRouterState.state,
      queryParams: queryParams,
    },
  });
}

let configuratorCommonsService: ConfiguratorCommonsService;
let globalMessageService: GlobalMessageService;
let configuratorGroupsService: ConfiguratorGroupsService;
let launchDialogService: LaunchDialogService;
let fixture: ComponentFixture<ConfiguratorFormComponent>;
let component: ConfiguratorFormComponent;
let htmlElem: HTMLElement;
let configExpertModeService: ConfiguratorExpertModeService;
let hasConfigurationConflictsObservable: Observable<boolean> = EMPTY;
let keyboardFocusService: KeyboardFocusService;
let featureToggles: MockFeatureTogglesController;

describe('ConfiguratorFormComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, NgSelectModule, ConfiguratorFormComponent],
      providers: [
        {
          provide: RoutingService,
          useClass: MockRoutingService,
        },
        { provide: GlobalMessageService, useClass: MockGlobalMessageService },
        {
          provide: ConfiguratorCommonsService,
          useClass: MockConfiguratorCommonsService,
        },
        {
          provide: ConfiguratorGroupsService,
          useClass: MockConfiguratorGroupsService,
        },
        {
          provide: ConfiguratorExpertModeService,
          useClass: MockConfiguratorExpertModeService,
        },
        {
          provide: LaunchDialogService,
          useClass: MockLaunchDialogService,
        },
        {
          provide: ConfiguratorMessageConfig,
          useClass: MockMessageConfig,
        },
        ...provideMockFeatureToggles({
          productConfiguratorCPQContainer: false,
        }),
      ],
    })
      .overrideComponent(ConfiguratorFormComponent, {
        remove: {
          imports: [TranslatePipe, ConfiguratorGroupComponent],
        },
        add: {
          imports: [MockConfiguratorGroupComponent, I18nTestingModule],
        },
      })
      .overrideComponent(ConfiguratorFormComponent, {
        set: { changeDetection: ChangeDetectionStrategy.Default },
      })
      .compileComponents();
  });

  beforeEach(() => {
    featureToggles = TestBed.inject(MockFeatureTogglesController);
    featureToggles.set('productConfiguratorCPQContainer', false);

    configuratorGroupsService = TestBed.inject(ConfiguratorGroupsService);

    vi.spyOn(configuratorGroupsService, 'setGroupStatusVisited');
    vi.spyOn(configuratorGroupsService, 'navigateToConflictSolver');
    vi.spyOn(configuratorGroupsService, 'navigateToFirstIncompleteGroup');
    vi.spyOn(configuratorGroupsService, 'navigateToContainerRow');

    configuratorCommonsService = TestBed.inject(ConfiguratorCommonsService);
    vi.spyOn(configuratorCommonsService, 'isConfigurationLoading');
    vi.spyOn(configuratorCommonsService, 'getOrCreateConfiguration');
    vi.spyOn(configuratorCommonsService, 'getConfiguration');
    vi.spyOn(configuratorCommonsService, 'checkConflictSolverDialog');

    globalMessageService = TestBed.inject(GlobalMessageService);
    vi.spyOn(globalMessageService, 'add');
    vi.spyOn(globalMessageService, 'remove');

    isConfigurationLoadingObservable = of(false);
    hasPendingChangesObservable = of(false);
    waitingTime = 1000;

    configExpertModeService = TestBed.inject(ConfiguratorExpertModeService);
    vi.spyOn(configExpertModeService, 'setExpModeRequested');

    hasConfigurationConflictsObservable = of(false);

    launchDialogService = TestBed.inject(LaunchDialogService);
    vi.spyOn(launchDialogService, 'openDialogAndSubscribe');
    keyboardFocusService = TestBed.inject(KeyboardFocusService);
    vi.spyOn(keyboardFocusService, 'clear');
    configuration = structuredClone(productConfiguration);
  });

  describe('resolve issues navigation', () => {
    it('should go to neither conflict solver nor first incomplete group', () => {
      routerStateObservable = of({
        ...mockRouterState,
      });

      createComponentWithData().ngOnInit();

      expect(
        configuratorGroupsService.navigateToConflictSolver
      ).toHaveBeenCalledTimes(0);
      expect(
        configuratorGroupsService.navigateToFirstIncompleteGroup
      ).toHaveBeenCalledTimes(0);
    });

    it('should go to conflict solver in case the router requires this - has conflicts', () => {
      routerStateObservable = mockRouterStateWithQueryParams({
        resolveIssues: 'true',
      });

      hasConfigurationConflictsObservable = of(true);
      createComponentWithData();

      expect(
        configuratorGroupsService.navigateToConflictSolver
      ).toHaveBeenCalledTimes(1);
      expect(
        configuratorGroupsService.navigateToFirstIncompleteGroup
      ).toHaveBeenCalledTimes(0);
    });

    it('should go to first incomplete group in case the router requires this - has conflicts, but should be skipped', () => {
      routerStateObservable = mockRouterStateWithQueryParams({
        resolveIssues: 'true',
        skipConflicts: 'true',
      });
      hasConfigurationConflictsObservable = of(true);
      createComponentWithData();
      expect(
        configuratorGroupsService.navigateToConflictSolver
      ).toHaveBeenCalledTimes(0);
      expect(
        configuratorGroupsService.navigateToFirstIncompleteGroup
      ).toHaveBeenCalledTimes(1);
    });

    it('should go to first incomplete group in case the router requires this - has no conflicts', () => {
      routerStateObservable = mockRouterStateWithQueryParams({
        resolveIssues: 'true',
      });
      createComponentWithData();

      expect(
        configuratorGroupsService.navigateToConflictSolver
      ).toHaveBeenCalledTimes(0);
      expect(
        configuratorGroupsService.navigateToFirstIncompleteGroup
      ).toHaveBeenCalledTimes(1);
    });

    it('should not call setExpMode method', () => {
      (routerStateObservable = mockRouterStateWithQueryParams({
        expMode: 'false',
      })),
        createComponentWithData().ngOnInit();
      expect(configExpertModeService.setExpModeRequested).toHaveBeenCalledTimes(
        0
      );
    });
  });

  it('should reset persisted focus when UI is opened without resolve issue mode', () => {
    routerStateObservable = mockRouterStateWithQueryParams({
      resolveIssues: 'false',
    });
    createComponentWithData();
    expect(keyboardFocusService.clear).toHaveBeenCalledTimes(1);
  });

  it('should not navigate to a bundle line item if no row id is provided', () => {
    routerStateObservable = mockRouterStateWithQueryParams({});
    createComponentWithData();
    expect(
      configuratorGroupsService.navigateToContainerRow
    ).not.toHaveBeenCalled();
  });

  it('should not navigate to a bundle line item in resolve issues mode', () => {
    routerStateObservable = mockRouterStateWithQueryParams({
      resolveIssues: 'true',
      rowId: 'row-1',
    });
    createComponentWithData();
    expect(
      configuratorGroupsService.navigateToContainerRow
    ).not.toHaveBeenCalled();
  });

  it('should navigate to the bundle line item when a row id is provided and productConfiguratorCPQContainer is enabled', () => {
    featureToggles.set('productConfiguratorCPQContainer', true);
    routerStateObservable = mockRouterStateWithQueryParams({
      rowId: 'row-1',
    });
    createComponentWithData();
    expect(
      configuratorGroupsService.navigateToContainerRow
    ).toHaveBeenCalledWith(
      expect.objectContaining({
        id: PRODUCT_CODE,
        type: CommonConfigurator.OwnerType.PRODUCT,
      }),
      'row-1'
    );
  });

  it('should not navigate to a bundle line item when productConfiguratorCPQContainer is disabled', () => {
    routerStateObservable = mockRouterStateWithQueryParams({
      rowId: 'row-1',
    });
    createComponentWithData();
    expect(
      configuratorGroupsService.navigateToContainerRow
    ).not.toHaveBeenCalled();
  });

  describe('Rendering', () => {
    it('should render ghost view if no data is present', () => {
      createComponentWithoutData();

      CommonConfiguratorTestUtilsService.expectNumberOfElements(
        expect,
        htmlElem,
        '.cx-ghost-attribute',
        6
      );
      CommonConfiguratorTestUtilsService.expectElementNotPresent(
        expect,
        htmlElem,
        'cx-configurator-group'
      );
    });

    it('should render configuration form', () => {
      createComponentWithData();

      CommonConfiguratorTestUtilsService.expectElementPresent(
        expect,
        htmlElem,
        'cx-configurator-group'
      );
      CommonConfiguratorTestUtilsService.expectElementNotPresent(
        expect,
        htmlElem,
        '.cx-ghost-attribute'
      );
    });
  });

  describe('configuration$ observable', () => {
    it('should emit twice if router emits faster than commons service', () => {
      checkConfigurationObs('aa', '---xy', '----xy');
    });

    it('should emit 3 times if both services emit fast', () => {
      checkConfigurationObs('aa', 'xy', 'xxy');
    });

    it('should emit 4 times if router pauses between emissions', () => {
      checkConfigurationObs('a---a', 'xy', 'xy--xy');
    });

    it('should forward configuration template ID to facade service', () => {
      checkConfigurationObs('b', 'x', 'x');
      expect(
        configuratorCommonsService.getOrCreateConfiguration
      ).toHaveBeenCalledWith(OWNER, CONFIG_ID_TEMPLATE);
    });
  });

  describe('currentGroup$ observable', () => {
    it('should only get the minimum needed 2 emissions of current groups if group service emits slowly', () => {
      checkCurrentGroupObs('aa', '---uv', '----uv');
    });

    it('should get 4 emissions of current groups if configurations service emits fast', () => {
      checkCurrentGroupObs('a---a', '--uv', '--uv--uv');
    });

    it('should get the maximum 8 emissions of current groups if router and config service emit slowly', () => {
      checkCurrentGroupObs('a-----a', 'uv', 'uv----uv');
    });
  });

  describe('isNavigationToGroupEnabled()', () => {
    beforeEach(() => {
      component = createComponentWithoutData();
    });

    it('should return true in case immediateConflictResolution is set to false', () => {
      expect(component.isNavigationToGroupEnabled(configuration)).toBe(true);
    });

    it('should return false in case immediateConflictResolution is set to true', () => {
      configuration.immediateConflictResolution = true;
      expect(component.isNavigationToGroupEnabled(configuration)).toBe(false);
    });
  });

  describe('ngOnInit()', () => {
    beforeEach(() => {
      vi.useFakeTimers();
    });
    afterEach(() => {
      vi.useRealTimers();
    });
    it('should call getConfiguration in order to prepare conflict check', () => {
      routerStateObservable = mockRouterStateWithQueryParams({});
      createComponentWithData();
      expect(configuratorCommonsService.getConfiguration).toHaveBeenCalledTimes(
        1
      );
    });

    it('should call checkConflictSolverDialog on facade in order to launch conflict check', () => {
      routerStateObservable = mockRouterStateWithQueryParams({});
      configurationCreateObservable = of(configRead);
      createComponentWithData();
      expect(
        configuratorCommonsService.checkConflictSolverDialog
      ).toHaveBeenCalledTimes(1);
    });

    it('should launch the restart config dialog with data if requested and when the config is not new', async () => {
      routerStateObservable = mockRouterStateWithQueryParams({
        displayRestartDialog: 'true',
      });
      const config: Configurator.Configuration = structuredClone(configRead);
      config.interactionState.newConfiguration = false;
      configurationCreateObservable = of(config);
      createComponentWithData();
      await vi.advanceTimersByTimeAsync(0);
      expect(launchDialogService.openDialogAndSubscribe).toHaveBeenCalledWith(
        LAUNCH_CALLER.CONFIGURATOR_RESTART_DIALOG,
        undefined,
        { owner: config.owner }
      );
    });

    it('should NOT launch the restart config dialog if not requested and not a new config', async () => {
      routerStateObservable = mockRouterStateWithQueryParams({});
      const config: Configurator.Configuration = structuredClone(configRead);
      config.interactionState.newConfiguration = false;
      configurationCreateObservable = of(config);
      createComponentWithData();
      await vi.advanceTimersByTimeAsync(0);
      expect(launchDialogService.openDialogAndSubscribe).not.toHaveBeenCalled();
    });

    it('should NOT launch the restart config dialog if requested but a new config', async () => {
      routerStateObservable = mockRouterStateWithQueryParams({
        displayRestartDialog: 'true',
      });
      const config: Configurator.Configuration = structuredClone(configRead);
      config.interactionState.newConfiguration = true;
      configurationCreateObservable = of(config);
      createComponentWithData();
      await vi.advanceTimersByTimeAsync(0);
      expect(launchDialogService.openDialogAndSubscribe).not.toHaveBeenCalled();
    });
  });

  describe('listenForConflictResolution()', () => {
    beforeEach(() => {
      routerStateObservable = of(mockRouterState);
    });
    it('should raise message in case a conflict has been resolved', () => {
      hasConfigurationConflictsObservable = of(true, false);
      createComponentWithData();
      expect(globalMessageService.add).toHaveBeenCalledTimes(1);
    });

    it('should not raise a message in case the configuration has no issues (as we skipped the first submission)', () => {
      hasConfigurationConflictsObservable = of(false);
      createComponentWithData();
      expect(globalMessageService.add).toHaveBeenCalledTimes(0);
    });

    it('should only emit on status changes', () => {
      hasConfigurationConflictsObservable = of(
        true,
        true,
        true,
        false,
        false,
        false
      );
      createComponentWithData();
      expect(globalMessageService.add).toHaveBeenCalledTimes(1);
    });

    it('should emit on every status change from conflicting to non-conflicting', () => {
      hasConfigurationConflictsObservable = of(
        false,
        true,
        false,
        true,
        false,
        true,
        false
      );
      createComponentWithData();
      expect(globalMessageService.add).toHaveBeenCalledTimes(3);
    });
  });

  describe('displayConflictResolvedMessage()', () => {
    it('should call global message service', () => {
      createComponentWithoutData();
      component['displayConflictResolvedMessage']();
      expect(globalMessageService.add).toHaveBeenCalledTimes(1);
      expect(globalMessageService.add).toHaveBeenCalledWith(
        { key: 'configurator.header.conflictsResolved' },
        GlobalMessageType.MSG_TYPE_CONFIRMATION
      );
    });
  });

  describe('listenForPendingChanges()', () => {
    beforeEach(() => {
      vi.useFakeTimers();
      routerStateObservable = of(mockRouterState);
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    it('should not show update message if pending changes is false', () => {
      hasPendingChangesObservable = of(false);
      createComponentWithData();
      expect(globalMessageService.add).not.toHaveBeenCalled();
    });

    it('should show update message after delay time if pending changes is true', async () => {
      hasPendingChangesObservable = of(true);
      createComponentWithData();
      expect(globalMessageService.add).not.toHaveBeenCalled();
      await vi.advanceTimersByTimeAsync(2000);
      expect(globalMessageService.add).toHaveBeenCalledTimes(1);
      expect(globalMessageService.add).toHaveBeenCalledWith(
        { key: 'configurator.header.updateMessage' },
        GlobalMessageType.MSG_TYPE_INFO
      );
    });

    it('should show update message after default delay time if pending changes is true and no delay time configured', async () => {
      const messageConfig = TestBed.inject(ConfiguratorMessageConfig);
      messageConfig.productConfigurator = {
        updateConfigurationMessage: { waitingTime: undefined },
      };
      hasPendingChangesObservable = of(true);
      createComponentWithData();
      await vi.advanceTimersByTimeAsync(2000);
      expect(globalMessageService.add).toHaveBeenCalledTimes(1);
    });

    it('should not show update message if pending changes is true but delay time not reached', async () => {
      hasPendingChangesObservable = of(true);
      createComponentWithData();
      await vi.advanceTimersByTimeAsync(500);
      expect(globalMessageService.add).not.toHaveBeenCalled();
    });

    it('should remove update message immediately when pending changes turns false', async () => {
      const pendingChanges$ = new Subject<boolean>();
      hasPendingChangesObservable = pendingChanges$.asObservable();
      createComponentWithData();
      pendingChanges$.next(true);
      await vi.advanceTimersByTimeAsync(2000);
      expect(globalMessageService.add).toHaveBeenCalledTimes(1);
      pendingChanges$.next(false);
      expect(globalMessageService.remove).toHaveBeenCalledWith(
        GlobalMessageType.MSG_TYPE_INFO
      );
    });
  });

  describe('displayUpdateMessage()', () => {
    it('should call global message service only once', () => {
      createComponentWithoutData();
      component['displayUpdateMessage']();
      component['displayUpdateMessage']();
      expect(globalMessageService.add).toHaveBeenCalledTimes(1);
      expect(globalMessageService.add).toHaveBeenCalledWith(
        { key: 'configurator.header.updateMessage' },
        GlobalMessageType.MSG_TYPE_INFO
      );
    });
  });

  describe('removeUpdateMessage()', () => {
    it('should call global message service only when message is visible', () => {
      createComponentWithoutData();
      component['removeUpdateMessage']();
      expect(globalMessageService.remove).not.toHaveBeenCalled();
      component['displayUpdateMessage']();
      component['removeUpdateMessage']();
      expect(globalMessageService.remove).toHaveBeenCalledWith(
        GlobalMessageType.MSG_TYPE_INFO
      );
    });
  });
});
