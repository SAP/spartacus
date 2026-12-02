import { ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { I18nTestingModule } from '@spartacus/core';
import {
  MockFeatureTogglesController,
  provideMockFeatureToggles,
} from 'core-libs/core/src/features-config/feature-toggles/testing';
import { IconComponent, IconTestingModule } from '@spartacus/storefront';
import { CommonConfiguratorTestUtilsService } from '../../../common/testing/common-configurator-test-utils.service';
import { Configurator } from '../../core/model/configurator.model';
import { ConfiguratorTestUtils } from '../../testing/configurator-test-utils';
import { ConfiguratorConflictSuggestionComponent } from './configurator-conflict-suggestion.component';

describe('ConfigurationConflictSuggestionComponent', () => {
  let component: ConfiguratorConflictSuggestionComponent;
  let fixture: ComponentFixture<ConfiguratorConflictSuggestionComponent>;
  let htmlElem: HTMLElement;
  let featureToggles: MockFeatureTogglesController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [I18nTestingModule, ConfiguratorConflictSuggestionComponent],
      providers: [
        ...provideMockFeatureToggles({
          productConfiguratorAlertRestyling: true,
        }),
      ],
    })
      .overrideComponent(ConfiguratorConflictSuggestionComponent, {
        remove: { imports: [IconComponent] },
        add: { imports: [IconTestingModule] },
      })
      .overrideComponent(ConfiguratorConflictSuggestionComponent, {
        set: {
          changeDetection: ChangeDetectionStrategy.Default,
        },
      })
      .compileComponents();
  });

  beforeEach(() => {
    featureToggles = TestBed.inject(MockFeatureTogglesController);
    featureToggles.set('productConfiguratorAlertRestyling', true);
    fixture = TestBed.createComponent(ConfiguratorConflictSuggestionComponent);
    component = fixture.componentInstance;
    htmlElem = fixture.nativeElement;
  });

  it('should create component', () => {
    expect(component).toBeDefined();
  });

  it('should return true for conflict group with at least one attribute', () => {
    const conflictGroup1: Configurator.Group = {
      ...ConfiguratorTestUtils.createGroup('1'),
      groupType: Configurator.GroupType.CONFLICT_GROUP,
    };
    expect(component.displayConflictSuggestion(conflictGroup1)).toBe(false);
    const conflictGroup2 = {
      ...ConfiguratorTestUtils.createGroup('2'),
      groupType: Configurator.GroupType.CONFLICT_GROUP,
      attributes: [{ name: '1' }],
    };
    expect(component.displayConflictSuggestion(conflictGroup2)).toBe(true);
    const conflictGroup3 = {
      ...ConfiguratorTestUtils.createGroup('3'),

      groupType: Configurator.GroupType.CONFLICT_GROUP,
      attributes: [{ name: '1' }, { name: '2' }],
    };
    expect(component.displayConflictSuggestion(conflictGroup3)).toBe(true);
    const group = {
      ...ConfiguratorTestUtils.createGroup('4'),
      groupType: Configurator.GroupType.ATTRIBUTE_GROUP,
    };
    expect(component.displayConflictSuggestion(group)).toBe(false);
  });

  describe('productConfiguratorAlertRestyling', () => {
    it('should render Spartacus alert markup when enabled', () => {
      const conflictGroup = {
        ...ConfiguratorTestUtils.createGroup('1'),
        groupType: Configurator.GroupType.CONFLICT_GROUP,
        attributes: [{ name: 'attribute_01', label: 'attribute_label_01' }],
      };
      component.currentGroup = conflictGroup;
      component.attribute = conflictGroup.attributes[0];
      featureToggles.set('productConfiguratorAlertRestyling', true);
      fixture.detectChanges();
      CommonConfiguratorTestUtilsService.expectElementPresent(
        expect,
        htmlElem,
        '.alert.alert-info'
      );
    });

    it('should render legacy markup when disabled', () => {
      const conflictGroup = {
        ...ConfiguratorTestUtils.createGroup('1'),
        groupType: Configurator.GroupType.CONFLICT_GROUP,
        attributes: [{ name: 'attribute_01', label: 'attribute_label_01' }],
      };
      component.currentGroup = conflictGroup;
      component.attribute = conflictGroup.attributes[0];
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
        '.cx-title'
      );
    });
  });

  describe('Accessibility with productConfiguratorAlertRestyling enabled', () => {
    beforeEach(() => {
      featureToggles.set('productConfiguratorAlertRestyling', true);
      const conflictGroup = {
        ...ConfiguratorTestUtils.createGroup('1'),

        groupType: Configurator.GroupType.CONFLICT_GROUP,
        attributes: [
          { name: 'attribute_01', label: 'attribute_label_01' },
          { name: 'attribute_02', label: 'attribute_label_02' },
        ],
      };
      component.currentGroup = conflictGroup;
      component.suggestionNumber = 1;
      component.attribute = conflictGroup.attributes[0];
      fixture.detectChanges();
    });

    it("should contain cx-icon element with 'aria-hidden' attribute that removes cx-icon element from the accessibility tree", () => {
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

    it("should contain div element with class name 'cx-title' and 'aria-label' attribute that defines an accessible name to label the current element", () => {
      CommonConfiguratorTestUtilsService.expectElementContainsA11y(
        expect,
        htmlElem,
        'div',
        'cx-title',
        0,
        'aria-label',
        'configurator.conflict.suggestionTitle number:2 configurator.conflict.suggestionText attribute:' +
          component.attribute.label
      );
    });

    it("should contain span element 'aria-hidden' attribute that removes span element from the accessibility tree", () => {
      const suggestionContent = htmlElem.querySelector(
        '.cx-suggestion-content'
      );
      expect(suggestionContent).toBeTruthy();
      CommonConfiguratorTestUtilsService.expectElementContainsA11y(
        expect,
        suggestionContent as HTMLElement,
        'span',
        undefined,
        0,
        'aria-hidden',
        'true',
        'configurator.conflict.suggestionTitle number:2'
      );
    });

    it("should contain span element 'aria-hidden' attribute that hides span content with suggestion text from the accessibility tree", () => {
      const suggestionContent = htmlElem.querySelector(
        '.cx-suggestion-content'
      );
      expect(suggestionContent).toBeTruthy();
      CommonConfiguratorTestUtilsService.expectElementContainsA11y(
        expect,
        suggestionContent as HTMLElement,
        'span',
        undefined,
        1,
        'aria-hidden',
        'true',
        'configurator.conflict.suggestionText attribute:' +
          component.attribute.label
      );
    });
  });
});
