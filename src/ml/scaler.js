/**
 * scaler.js — Sylva Phase 3.3
 *
 * A reusable StandardScaler for the four Iris biometric features.
 *
 * Standardisation formula (Z-score):
 *   z = (x - mean) / stdDev
 *
 * Where:
 *   mean   = arithmetic mean of the feature computed on the TRAINING set only
 *   stdDev = population standard deviation of the feature computed on the TRAINING set only
 *
 * Data Leakage Prevention:
 *   Parameters (mean, stdDev) are computed EXCLUSIVELY from the training
 *   dataset inside fit(). The testing dataset is NEVER seen during fitting.
 *   transform() only reads the already-stored parameters — never recomputes.
 *
 * Immutability:
 *   transform() always returns a brand-new array of brand-new sample objects.
 *   The input dataset (training or testing) is never mutated.
 *
 * Pure JavaScript. No React, JSX, hooks, context, or browser APIs.
 * No ML logic beyond feature standardisation.
 */

import { FEATURE_NAMES } from './dataset.js';

// Internal helpers ─────────────────────────────────────────────────────────────

/**
 * Computes the arithmetic mean of an array of numbers.
 *
 * @param {number[]} values
 * @returns {number}
 */
function computeMean(values) {
  if (values.length === 0) {
    throw new Error('[Sylva/scaler] Cannot compute mean of an empty array.');
  }
  const sum = values.reduce((acc, v) => acc + v, 0);
  return sum / values.length;
}

/**
 * Computes the population standard deviation of an array of numbers.
 *
 * Uses population std-dev (divides by N, not N-1) to match scikit-learn's
 * StandardScaler default behaviour.
 *
 * @param {number[]} values
 * @param {number}   mean  Pre-computed mean (avoids a redundant pass).
 * @returns {number}
 */
function computeStdDev(values, mean) {
  if (values.length === 0) {
    throw new Error('[Sylva/scaler] Cannot compute std dev of an empty array.');
  }
  const variance =
    values.reduce((acc, v) => acc + (v - mean) ** 2, 0) / values.length;
  return Math.sqrt(variance);
}

// StandardScaler ──────────────────────────────────────────────────────────────

/**
 * StandardScaler
 *
 * A stateful object that learns feature statistics from training data and
 * applies Z-score standardisation to any dataset using those stored statistics.
 *
 * Usage:
 *   const scaler = new StandardScaler();
 *   const scaledTraining = scaler.fitTransform(trainingData);
 *   const scaledTesting  = scaler.transform(testingData);
 *
 * The scaler retains its learned parameters between calls. Once fit() has been
 * called, transform() can be invoked any number of times on any dataset
 * (training, testing, or single user inputs wrapped in an array).
 */
export class StandardScaler {
  constructor() {
    /**
     * Stores the learned mean for each feature.
     * Keys match FEATURE_NAMES. Null until fit() is called.
     *
     * @type {Object.<string, number>|null}
     */
    this._means = null;

    /**
     * Stores the learned standard deviation for each feature.
     * Keys match FEATURE_NAMES. Null until fit() is called.
     *
     * @type {Object.<string, number>|null}
     */
    this._stdDevs = null;

    /**
     * True once fit() has completed successfully.
     * @type {boolean}
     */
    this._isFitted = false;
  }

  // fit ───────────────────────────────────────────────────────────────────────

  /**
   * Computes and stores the mean and standard deviation for each feature
   * using ONLY the provided training dataset.
   *
   * This method must be called before transform().
   * Calling fit() again replaces all previously stored parameters.
   *
   * @param {Array<Object>} trainingData
   *   Array of sample objects from splitDataset().
   *   Each object must contain the four numeric feature keys.
   * @returns {StandardScaler} Returns `this` for optional method chaining.
   * @throws {Error} If trainingData is empty or not an array.
   */
  fit(trainingData) {
    if (!Array.isArray(trainingData) || trainingData.length === 0) {
      throw new Error(
        '[Sylva/scaler] fit() requires a non-empty array of training samples.'
      );
    }

    const means   = {};
    const stdDevs = {};

    for (const feature of FEATURE_NAMES) {
      // Extract all values for this feature from the training set ONLY.
      // The testing dataset is never accessed here.
      const values = trainingData.map((sample) => {
        const v = sample[feature];
        if (typeof v !== 'number' || !Number.isFinite(v)) {
          throw new Error(
            `[Sylva/scaler] fit() found non-numeric value for feature "${feature}".`
          );
        }
        return v;
      });

      const mean   = computeMean(values);
      const stdDev = computeStdDev(values, mean);

      means[feature]   = mean;
      stdDevs[feature] = stdDev;
    }

    // Persist learned parameters.
    this._means    = means;
    this._stdDevs  = stdDevs;
    this._isFitted = true;

    return this; // Enables optional chaining: scaler.fit(train).transform(test)
  }

  // transform ─────────────────────────────────────────────────────────────────

  /**
   * Applies Z-score standardisation to every sample in `dataset` using the
   * parameters stored by fit().
   *
   *   z = (x - mean) / stdDev
   *
   * If stdDev === 0 for a feature (constant feature), z is set to 0 to avoid
   * division by zero — consistent with scikit-learn's handling.
   *
   * Immutability guarantee:
   *   - Returns a completely new array.
   *   - Every element is a completely new object (spread copy of the original
   *     sample, with numeric feature values replaced by scaled values).
   *   - The `species` label and any other non-feature fields are preserved.
   *   - The original `dataset` array and its objects are NEVER mutated.
   *
   * @param {Array<Object>} dataset
   *   Array of sample objects (training, testing, or live user input).
   * @returns {Array<Object>} A completely new array of scaled sample objects.
   * @throws {Error} If fit() has not been called first.
   * @throws {Error} If dataset is empty or not an array.
   */
  transform(dataset) {
    if (!this._isFitted) {
      throw new Error(
        '[Sylva/scaler] transform() called before fit(). ' +
          'Call fit() on training data first.'
      );
    }

    if (!Array.isArray(dataset) || dataset.length === 0) {
      throw new Error(
        '[Sylva/scaler] transform() requires a non-empty array of samples.'
      );
    }

    // Build a completely new array; each element is a completely new object.
    return dataset.map((sample) => {
      // Spread-copy preserves species, id, and any other non-feature fields.
      const scaled = { ...sample };

      for (const feature of FEATURE_NAMES) {
        const mean   = this._means[feature];
        const stdDev = this._stdDevs[feature];
        const raw    = sample[feature];

        // Guard against constant features (stdDev = 0) — return 0 vs NaN.
        scaled[feature] = stdDev === 0 ? 0 : (raw - mean) / stdDev;
      }

      return scaled;
    });
  }

  // fitTransform ──────────────────────────────────────────────────────────────

  /**
   * Convenience wrapper: calls fit(trainingData) then transform(trainingData)
   * in sequence and returns the scaled training dataset.
   *
   * Exactly equivalent to:
   *   scaler.fit(trainingData);
   *   return scaler.transform(trainingData);
   *
   * The stored parameters persist after this call so that transform() can later
   * be applied to the testing dataset or to live user inputs.
   *
   * @param {Array<Object>} trainingData Same contract as fit().
   * @returns {Array<Object>} Scaled training dataset (new array, new objects).
   */
  fitTransform(trainingData) {
    this.fit(trainingData);
    return this.transform(trainingData);
  }

  // Getters — read-only access to learned parameters ─────────────────────────

  /**
   * Returns a shallow copy of the stored means keyed by feature name.
   * Returns null if the scaler has not been fitted.
   *
   * @returns {Object.<string, number>|null}
   */
  get means() {
    return this._means ? { ...this._means } : null;
  }

  /**
   * Returns a shallow copy of the stored standard deviations keyed by feature name.
   * Returns null if the scaler has not been fitted.
   *
   * @returns {Object.<string, number>|null}
   */
  get stdDevs() {
    return this._stdDevs ? { ...this._stdDevs } : null;
  }

  /**
   * True if fit() has been successfully called at least once.
   * @returns {boolean}
   */
  get isFitted() {
    return this._isFitted;
  }
}

// Factory function ─────────────────────────────────────────────────────────────

/**
 * Returns a new, unfitted StandardScaler instance.
 * Convenience alternative to `new StandardScaler()`.
 *
 * @returns {StandardScaler}
 */
export function createScaler() {
  return new StandardScaler();
}
