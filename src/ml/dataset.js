/**
 * dataset.js — Sylva Phase 3.1
 *
 * Pure JavaScript dataset loader for the UCI Iris dataset.
 * No React. No JSX. No hooks. No context. No ML logic.
 * No preprocessing. No normalization. No splitting.
 *
 * All 150 samples are loaded from src/data/iris.json via a static import.
 * After the first load the result is cached; subsequent calls return the
 * same reference without re-parsing.
 */

import rawData from '../data/iris.json';

// ─── Internal cache ───────────────────────────────────────────────────────────

/** @type {Array<{sepalLength:number,sepalWidth:number,petalLength:number,petalWidth:number,species:string}>|null} */
let _dataset = null;

// ─── Constants ────────────────────────────────────────────────────────────────

/**
 * The four biometric feature keys present in every sample, in canonical order.
 * @type {string[]}
 */
export const FEATURE_NAMES = ['sepalLength', 'sepalWidth', 'petalLength', 'petalWidth'];

// ─── Public API ───────────────────────────────────────────────────────────────

/**
 * Loads the Iris dataset from the embedded JSON file and caches it.
 * Safe to call multiple times — subsequent calls are instant (no re-parsing).
 *
 * @returns {Array<Object>} Array of 150 sample objects.
 * @throws {Error} If the imported data is not a non-empty array.
 */
export function loadDataset() {
  if (_dataset === null) {
    if (!Array.isArray(rawData) || rawData.length === 0) {
      throw new Error('[Sylva/dataset] iris.json did not produce a valid array.');
    }
    // Store the raw import as the internal cache — never exposed directly.
    _dataset = rawData;
  }

  // Return a shallow copy so callers cannot mutate the internal cache.
  // Each sample contains only primitives (numbers + string), so spread is sufficient.
  return _dataset.map(s => ({ ...s }));
}

/**
 * Returns the cached dataset. Calls loadDataset() automatically if not yet loaded.
 *
 * @returns {Array<Object>}
 */
export function getDataset() {
  // Delegates to loadDataset(), which already returns a copy.
  return loadDataset();
}

/**
 * Returns the total number of samples in the dataset.
 *
 * @returns {number}
 */
export function getDatasetSize() {
  return loadDataset().length;
}

/**
 * Returns the canonical list of feature names.
 * These are the four keys present on every sample object.
 *
 * @returns {string[]}
 */
export function getFeatureNames() {
  return [...FEATURE_NAMES];
}

/**
 * Returns the unique species labels found in the dataset, in the order they
 * first appear (canonical UCI order: setosa, versicolor, virginica).
 *
 * @returns {string[]}
 */
export function getSpeciesNames() {
  const seen = new Set();
  const order = [];
  for (const sample of loadDataset()) {
    if (!seen.has(sample.species)) {
      seen.add(sample.species);
      order.push(sample.species);
    }
  }
  return order;
}
