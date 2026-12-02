import { ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IconComponent, IconTestingModule } from '@spartacus/storefront';
import {
  MockFeatureTogglesController,
  provideMockFeatureToggles,
} from 'core-libs/core/src/features-config/feature-toggles/testing';
import { CommonConfiguratorTestUtilsService } from '../../../common/testing/common-configurator-test-utils.service';
import { Configurator } from '../../core/model/configurator.model';
import { ConfiguratorTestUtils } from '../../testing/configurator-test-utils';
import { ConfiguratorConflictDescriptionComponent } from './configurator-conflict-description.component';

describe('ConfigurationConflictDescriptionComponent', () => {
  let component: ConfiguratorConflictDescriptionComponent;
  let fixture: ComponentFixture<ConfiguratorConflictDescriptionComponent>;
  let htmlElem: HTMLElement;
  let featureToggles: MockFeatureTogglesController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfiguratorConflictDescriptionComponent],
      providers: [
        ...provideMockFeatureToggles({
          productConfiguratorAlertRestyling: true,
        }),
      ],
    })
      .overrideComponent(ConfiguratorConflictDescriptionComponent, {
        remove: { imports: [IconComponent] },
        add: { imports: [IconTestingModule] },
      })
      .overrideComponent(ConfiguratorConflictDescriptionComponent, {
        set: {
          changeDetection: ChangeDetectionStrategy.Default,
        },
      })
      .compileComponents();
  });

  beforeEach(() => {
    featureToggles = TestBed.inject(MockFeatureTogglesController);
    featureToggles.set('productConfiguratorAlertRestyling', true);
    fixture = TestBed.createComponent(ConfiguratorConflictDescriptionComponent);
    component = fixture.componentInstance;
    htmlElem = fixture.nativeElement;
  });
  it('should create component', () => {
    expect(component).toBeDefined();
  });

  it('should return true for conflict group', () => {
    const conflictGroup: Configurator.Group = {
      ...ConfiguratorTestUtils.createGroup('1'),
      groupType: Configurator.GroupType.CONFLICT_GROUP,
    };
    expect(component.displayConflictDescription(conflictGroup)).toBe(true);
    const group: Configurator.Group = {
      ...ConfiguratorTestUtils.createGroup('2'),
      groupType: Configurator.GroupType.ATTRIBUTE_GROUP,
    };
    expect(component.displayConflictDescription(group)).toBe(false);
  });

  describe('productConfiguratorAlertRestyling', () => {
    beforeEach(() => {
      component.currentGroup = {
        ...ConfiguratorTestUtils.createGroup('1'),
        groupType: Configurator.GroupType.CONFLICT_GROUP,
      };
    });

    it('should render Spartacus alert markup when enabled', () => {
      featureToggles.set('productConfiguratorAlertRestyling', true);
      fixture.detectChanges();
      CommonConfiguratorTestUtilsService.expectElementPresent(
        expect,
        htmlElem,
        '.alert.alert-warning'
      );
    });

    it('should render legacy markup when disabled', () => {
      featureToggles.set('productConfiguratorAlertRestyling', false);
      fixture.detectChanges();
      CommonConfiguratorTestUtilsService.expectElementNotPresent(
        expect,
        htmlElem,
        '.alert'
      );
      CommonConfiguratorTestUtilsService.expectElementPresent(
        expect,
        htmlElem,
        'cx-icon'
      );
    });
  });

  describe('Accessibility with productConfiguratorAlertRestyling enabled', () => {
    it("should contain cx-icon element with and 'aria-hidden' attribute that removes cx-icon element from the accessibility tree", () => {
      featureToggles.set('productConfiguratorAlertRestyling', true);
      component.currentGroup = {
        ...ConfiguratorTestUtils.createGroup('1'),
        groupType: Configurator.GroupType.CONFLICT_GROUP,
      };
      fixture.detectChanges();

      CommonConfiguratorTestUtilsService.expectElementContainsA11y(
        expect,
        htmlElem,
        'cx-icon',
        undefined,
        0,
        'aria-hidden',
        'true'
      );
    });
  });
});
