/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  Directive,
  Input,
  TemplateRef,
  ViewContainerRef,
  inject,
} from '@angular/core';
import { FeaturesConfig } from '../config/features-config';
import {
  FeatureToggleExpression,
  FeatureToggles,
} from '../feature-toggles/feature-toggles-tokens';

@Directive({ selector: '[cxFeature]' })
export class FeatureDirective {
  protected templateRef = inject<TemplateRef<any>>(TemplateRef);
  protected viewContainer = inject(ViewContainerRef);
  private featureToggles = inject(FeatureToggles);
  private featuresConfig = inject(FeaturesConfig);

  private hasView = false;

  @Input() set cxFeature(feature: FeatureToggleExpression) {
    const enabled = this.isEnabled(feature);
    if (enabled && !this.hasView) {
      this.viewContainer.createEmbeddedView(this.templateRef);
      this.hasView = true;
    } else if (!enabled && this.hasView) {
      this.viewContainer.clear();
      this.hasView = false;
    }
  }

  /**
   * Named feature toggles are read from `FeatureToggles`. Other keys, such as
   * the permanent `consignmentTracking` option, are read from
   * `FeaturesConfig.features`.
   */
  protected isEnabled(feature: FeatureToggleExpression): boolean {
    const negated = feature.startsWith('!');
    const key = negated ? feature.substring(1) : feature;
    const value =
      key in this.featureToggles
        ? this.featureToggles[key as keyof FeatureToggles]
        : this.featuresConfig.features?.[key];
    const enabled = value === true;
    return negated ? !enabled : enabled;
  }
}
