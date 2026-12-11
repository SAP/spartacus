/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */

import { Config } from '../../config/config-tokens';
import { FeaturesConfig } from '../config/features-config';
import { FeatureToggleExpression } from '../feature-toggles';

function isFeatureConfig(config: Config): config is Required<FeaturesConfig> {
  return typeof config === 'object' && !!config.features;
}

export function isFeatureEnabled(
  config: Config,
  feature: FeatureToggleExpression | 'disableConfigUpdates'
): boolean {
  if (isFeatureConfig(config)) {
    const featureConfig = feature.startsWith('!')
      ? config.features[feature.substring(1)]
      : config.features[feature];

    const result = featureConfig === true;

    return feature.startsWith('!') ? !result : result;
  }
  return false;
}
