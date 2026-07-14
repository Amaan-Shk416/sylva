/**
 * traitComparisonGenerator.js
 *
 * Canonical measurement comparison engine for Sylva.
 *
 * This module compares the four Iris measurements between
 * two specimens and generates structured comparison rows
 * for presentation.
 *
 * Responsibilities:
 * - measurement comparison
 * - absolute difference calculation
 * - dominant trait identification
 * - placeholder row generation
 *
 * This module intentionally contains:
 * - no React
 * - no Context
 * - no ML logic
 * - no rendering logic
 */

import { FEATURE_CONFIG } from '../constants/featureConfig';

/**
 * Generate structured comparison rows for the Trait Comparison Matrix.
 * Values remain numeric — all formatting (toFixed, units) belongs in the UI.
 *
 * @param {Object} sliderValuesA      - Measurement values for Flower A
 * @param {Object} sliderValuesB      - Measurement values for Flower B
 * @param {Object|null} dominantDifference - { key } from comparisonSummary metadata,
 *                                          or null when no comparison exists yet
 * @returns {Array} One row object per feature in biological order
 */
export function generateTraitComparison(sliderValuesA, sliderValuesB, dominantDifference) {
  return FEATURE_CONFIG.map(({ key, label }) => {
    const valueA = sliderValuesA[key];
    const valueB = sliderValuesB[key];
    const difference = Math.abs(valueA - valueB);
    const isDominant = key === dominantDifference?.key;
    return { key, label, valueA, valueB, difference, isDominant };
  });
}

// Default measurement values that mirror the locked Compare Studio mock design.
const PLACEHOLDER_SLIDER_VALUES_A = { sepalLength: 5.1, sepalWidth: 3.5, petalLength: 1.4, petalWidth: 0.2 };
const PLACEHOLDER_SLIDER_VALUES_B = { sepalLength: 4.9, sepalWidth: 3.1, petalLength: 1.5, petalWidth: 0.1 };

// Generated from default values with no dominant difference (null),
// so isDominant is false on every row. Dominant highlighting only appears
// after a real comparison has been performed via compare().
export const PLACEHOLDER_TRAIT_COMPARISON = generateTraitComparison(
  PLACEHOLDER_SLIDER_VALUES_A,
  PLACEHOLDER_SLIDER_VALUES_B,
  null
);
