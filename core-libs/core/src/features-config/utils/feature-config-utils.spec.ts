import { FeaturesConfig, isFeatureEnabled } from '@spartacus/core';

describe('Feature Config Utils', () => {
  describe('isFeatureEnabled', () => {
    describe('feature enabled explicitly', () => {
      it('should return true if feature is enabled', () => {
        const config: FeaturesConfig = {
          features: {
            testFeature: true,
          },
        };
        expect(isFeatureEnabled(config, 'testFeature' as any)).toBeTruthy();
      });
      it('should return false if feature is disabled', () => {
        const config: FeaturesConfig = {
          features: {
            testFeature: false,
          },
        };
        expect(isFeatureEnabled(config, 'testFeature' as any)).toBeFalsy();
      });
      it('should return false if feature is enabled but negation is used', () => {
        const config: FeaturesConfig = {
          features: {
            testFeature: true,
          },
        };
        expect(isFeatureEnabled(config, '!testFeature' as any)).toBeFalsy();
      });
      it('should return true if feature is disabled but negation is used', () => {
        const config: FeaturesConfig = {
          features: {
            testFeature: false,
          },
        };
        expect(isFeatureEnabled(config, '!testFeature' as any)).toBeTruthy();
      });
      it('should return false if feature is not configured', () => {
        const config: FeaturesConfig = { features: {} };
        expect(isFeatureEnabled(config, 'testFeature' as any)).toBe(false);
      });
    });
  });
});
