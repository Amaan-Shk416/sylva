/**
 * split.js — Sylva Phase 3.2
 *
 * Deterministic train/test split for the Iris dataset.
 *
 * Implements:
 *   - A seeded Linear Congruential Generator (LCG) PRNG
 *   - An unbiased Fisher–Yates shuffle driven solely by the LCG
 *   - splitDataset() — 80/20 train/test split with a stable default seed
 *
 * Pure JavaScript. No React, JSX, hooks, context, or browser APIs.
 * No ML logic (no scaling, no distance calculations, no KNN).
 */

// ─── 1. Seeded LCG PRNG ──────────────────────────────────────────────────────

/**
 * Creates a stateful Linear Congruential Generator seeded with `seed`.
 *
 * LCG recurrence:  state = (a * state + c) mod m
 *
 * Constants (Numerical Recipes / widely cited LCG parameters):
 *   m = 2^32   — modulus; keeps arithmetic in 32-bit unsigned integer space
 *   a = 1664525  — multiplier chosen for good spectral test results
 *   c = 1013904223 — increment chosen to satisfy Hull-Dobell theorem (full period)
 *
 * These are the same constants used by many industry implementations
 * (e.g., Borland C++, Numerical Recipes) specifically because they yield
 * a full-period generator with well-distributed output.
 *
 * @param {number} seed - Integer seed (default 42)
 * @returns {function(): number} A zero-argument function returning a float in [0, 1)
 */
function createLCG(seed = 42) {
  const M = 0x100000000; // 2^32
  const A = 1664525;     // multiplier  (Numerical Recipes)
  const C = 1013904223;  // increment   (Numerical Recipes)

  // Mask to unsigned 32-bit integer range
  let state = seed >>> 0;

  /**
   * Advances the generator by one step and returns a float in [0, 1).
   * @returns {number}
   */
  return function next() {
    state = ((A * state + C) >>> 0); // >>> 0 keeps it unsigned 32-bit
    return state / M;
  };
}

// ─── 2. Fisher–Yates Shuffle ─────────────────────────────────────────────────

/**
 * Returns a new array that is a deterministically shuffled copy of `arr`.
 *
 * Uses the modern (Knuth / Fisher–Yates) algorithm:
 *   for i from n-1 down to 1:
 *       j = random integer in [0, i]
 *       swap arr[i] and arr[j]
 *
 * Properties:
 *   - Unbiased: every permutation is equally likely for a uniform PRNG
 *   - Non-mutating: operates on a shallow copy; the original is never touched
 *   - Deterministic: identical seed → identical shuffle every time
 *
 * @param {Array} arr - Source array (not mutated)
 * @param {function(): number} rng - Zero-argument function returning float in [0, 1)
 * @returns {Array} A new shuffled array
 */
function fisherYatesShuffle(arr, rng) {
  // Shallow-copy each element (samples are flat objects of primitives)
  const copy = arr.map(s => ({ ...s }));
  const n = copy.length;

  for (let i = n - 1; i > 0; i--) {
    // j is a uniformly random integer in [0, i]
    const j = Math.floor(rng() * (i + 1));
    // Swap copy[i] and copy[j]
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }

  return copy;
}

// ─── 3. Public Split API ─────────────────────────────────────────────────────

/** Default split configuration */
const DEFAULTS = {
  trainRatio: 0.8,
  seed: 42,
};

/**
 * Splits a dataset into training and testing subsets deterministically.
 *
 * Steps:
 *   1. Shallow-copy the incoming dataset so the caller's array is never mutated.
 *   2. Create a fresh LCG seeded with `options.seed`.
 *   3. Fisher–Yates shuffle the copy using that LCG.
 *   4. Slice into train (first 80%) and test (remaining 20%).
 *   5. Return both slices as independent arrays; no shared object references.
 *
 * Calling splitDataset() multiple times with the same seed always produces
 * the identical split because the LCG sequence is fully determined by its seed.
 *
 * @param {Array<Object>} dataset - Array of sample objects (e.g., from getDataset())
 * @param {{ trainRatio?: number, seed?: number }} [options={}]
 * @returns {{ trainingData: Array<Object>, testingData: Array<Object> }}
 */
export function splitDataset(dataset, options = {}) {
  const trainRatio = options.trainRatio ?? DEFAULTS.trainRatio;
  const seed       = options.seed       ?? DEFAULTS.seed;

  if (!Array.isArray(dataset) || dataset.length === 0) {
    throw new Error('[Sylva/split] dataset must be a non-empty array.');
  }

  if (trainRatio <= 0 || trainRatio >= 1) {
    throw new Error('[Sylva/split] trainRatio must be strictly between 0 and 1.');
  }

  // Step 1 + 2 + 3: create seeded RNG, shuffle a copy of the dataset
  const rng      = createLCG(seed);
  const shuffled = fisherYatesShuffle(dataset, rng);

  // Step 4: compute the split index
  const splitIndex = Math.round(shuffled.length * trainRatio);

  // Step 5: slice into two independent arrays
  // Array#slice already returns new arrays; elements are already copied objects
  // from fisherYatesShuffle, so both slices are fully independent.
  const trainingData = shuffled.slice(0, splitIndex);
  const testingData  = shuffled.slice(splitIndex);

  return { trainingData, testingData };
}

// Re-export constants so callers can reference the defaults without magic numbers
export const DEFAULT_TRAIN_RATIO = DEFAULTS.trainRatio;
export const DEFAULT_SEED        = DEFAULTS.seed;
