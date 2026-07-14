/**
 * comparisonSummaryGenerator.js
 *
 * Canonical comparison reasoning engine for Sylva.
 *
 * This module analyzes the relationship between two predicted
 * Iris specimens and generates deterministic educational
 * comparison summaries.
 *
 * Responsibilities:
 * - species relationship
 * - confidence comparison
 * - measurement comparison
 * - heading generation
 * - summary generation
 *
 * This module intentionally contains:
 * - no React
 * - no Context
 * - no ML logic
 * - no rendering logic
 */

import { FEATURE_CONFIG } from '../constants/featureConfig';
import { formatSpeciesName } from './formatSpeciesName';

// --- Comparison Rule Thresholds ---

// Confidence difference below which two predictions are considered "closely matched"
const CONFIDENCE_CLOSE_THRESHOLD = 10;

// Confidence difference above which a contrast is considered "strong"
const CONFIDENCE_STRONG_THRESHOLD = 30;

// Measurement difference below which specimens are considered "highly similar"
const MEASUREMENT_VERY_CLOSE_THRESHOLD = 0.2;

// Measurement difference below which variation is considered "subtle"
const MEASUREMENT_SUBTLE_THRESHOLD = 0.5;

// --- Private Helpers ---

const analyzeSpeciesRelationship = (resultA, resultB) => ({
  sameSpecies: resultA.prediction === resultB.prediction,
  speciesA: resultA.prediction,
  speciesB: resultB.prediction,
});

const analyzeConfidence = (resultA, resultB) => {
  const diff = Math.abs(resultA.confidence - resultB.confidence);
  const higherConfidenceSpecimen = resultA.confidence >= resultB.confidence ? 'A' : 'B';
  const isClose = diff < CONFIDENCE_CLOSE_THRESHOLD;
  return { diff, higherConfidenceSpecimen, isClose };
};

const findLargestDifference = (sliderValuesA, sliderValuesB) => {
  let largest = { key: null, label: null, diff: -1 };
  for (const { key, label } of FEATURE_CONFIG) {
    const diff = Math.abs(sliderValuesA[key] - sliderValuesB[key]);
    if (diff > largest.diff) {
      largest = { key, label, diff };
    }
  }
  return largest;
};

const generateHeading = (speciesRel, confidenceAnalysis, dominantDiff) => {
  if (!speciesRel.sameSpecies) {
    if (confidenceAnalysis.diff >= CONFIDENCE_STRONG_THRESHOLD) return 'Strong Classification Contrast';
    return 'Different Species Detected';
  }
  if (dominantDiff.diff < MEASUREMENT_VERY_CLOSE_THRESHOLD) return 'Highly Similar Specimens';
  if (dominantDiff.diff < MEASUREMENT_SUBTLE_THRESHOLD) return 'Subtle Morphological Differences';
  return 'Notable Measurement Variation';
};

const buildSummary = (speciesRel, confidenceAnalysis, dominantDiff) => {
  const nameA = formatSpeciesName(speciesRel.speciesA);
  const nameB = formatSpeciesName(speciesRel.speciesB);

  if (!speciesRel.sameSpecies) {
    const confPhrase = confidenceAnalysis.isClose
      ? 'with comparable confidence levels'
      : `with Flower ${confidenceAnalysis.higherConfidenceSpecimen} classified more decisively`;
    return `The two specimens belong to different species — ${nameA} and ${nameB} respectively — ${confPhrase}. The most distinguishing factor is ${dominantDiff.label}, which differs by ${dominantDiff.diff.toFixed(1)} cm between the two flowers, making it one of the strongest contributors to the different classifications.`;
  }

  if (dominantDiff.diff < MEASUREMENT_VERY_CLOSE_THRESHOLD) {
    return `Both flowers are classified as ${nameA} with very similar biometric profiles. The specimens share nearly identical measurements across all four features, resulting in closely matched confidence scores. This shows how consistently the model behaves when two specimens occupy the same morphological region.`;
  }

  const lowerConf = confidenceAnalysis.higherConfidenceSpecimen === 'A' ? 'B' : 'A';
  const confPhrase = confidenceAnalysis.isClose
    ? 'with closely matched confidence levels'
    : `with Flower ${confidenceAnalysis.higherConfidenceSpecimen} classified more decisively than Flower ${lowerConf}`;
  return `Both flowers belong to ${nameA}, ${confPhrase}. The largest measurement difference is ${dominantDiff.label} at ${dominantDiff.diff.toFixed(1)} cm. Despite this variation, both specimens remain firmly within the ${nameA} morphological boundary, illustrating how the model handles natural intra-species variation.`;
};

// --- Public API ---

export function generateComparisonSummary({ specimenA, specimenB }) {
  const resultA = specimenA.result;
  const resultB = specimenB.result;

  const speciesRel = analyzeSpeciesRelationship(resultA, resultB);
  const confidenceAnalysis = analyzeConfidence(resultA, resultB);
  const dominantDiff = findLargestDifference(specimenA.sliderValues, specimenB.sliderValues);

  const heading = generateHeading(speciesRel, confidenceAnalysis, dominantDiff);
  const summary = buildSummary(speciesRel, confidenceAnalysis, dominantDiff);

  return {
    heading,
    summary,
    metadata: {
      sameSpecies: speciesRel.sameSpecies,
      higherConfidenceSpecimen: confidenceAnalysis.higherConfidenceSpecimen,
      dominantDifference: dominantDiff,
    },
  };
}
