/**
 * model.js — Sylva Phase 3.6
 *
 * Model Wrapper for orchestrating the KNN machine learning pipeline.
 *
 * This module is the single public entry point into the ML engine.
 * Pure JavaScript. No React, JSX, hooks, context, or browser APIs.
 */

import { getDataset } from './dataset.js';
import { splitDataset } from './split.js';
import { createScaler } from './scaler.js';
import { predict as knnPredict } from './knn.js';
import { calculateMetrics } from './metrics.js';

/**
 * Factory function that creates a new independent model instance.
 *
 * @returns {Object} A Model Wrapper instance with public API methods.
 */
export function createModel() {
  // Internal private state
  let _trainingData = null;
  let _testingData = null;
  let _scaledTrainingData = null;
  let _scaledTestingData = null;
  let _scaler = null;
  let _metrics = null;
  let _predictions = null;
  let _isInitialized = false;

  /**
   * Helper to ensure the model is initialized before allowing access to its API.
   * Throws an error if called before initialize().
   */
  function assertInitialized() {
    if (!_isInitialized) {
      throw new Error('[Sylva/model] Model has not been initialized.');
    }
  }

  return {
    /**
     * Executes the complete ML pipeline.
     * Rebuilds the pipeline and replaces stored state if called multiple times.
     */
    initialize() {
      // 1. Load dataset
      const rawDataset = getDataset();

      // 2. Split dataset
      const split = splitDataset(rawDataset);
      _trainingData = split.trainingData;
      _testingData = split.testingData;

      // 3. Create StandardScaler
      _scaler = createScaler();

      // 4. Fit scaler on training data
      _scaler.fit(_trainingData);

      // 5. Scale training data
      _scaledTrainingData = _scaler.transform(_trainingData);

      // 6. Scale testing data
      _scaledTestingData = _scaler.transform(_testingData);

      // 7. Predict every testing sample
      const predictedLabels = [];
      const actualLabels = [];
      _predictions = [];

      for (let i = 0; i < _scaledTestingData.length; i++) {
        const testSample = _scaledTestingData[i];
        const rawSample = _testingData[i]; // get true label from raw unscaled
        
        const result = knnPredict(testSample, _scaledTrainingData);
        _predictions.push(result);
        
        predictedLabels.push(result.prediction);
        actualLabels.push(rawSample.species);
      }

      // 8. Calculate metrics
      _metrics = calculateMetrics(actualLabels, predictedLabels);

      // 9. Store everything internally
      // (State is naturally updated by assigning to the closure variables above)

      // 10. Mark model as initialized
      _isInitialized = true;
    },

    /**
     * Predicts the class for a raw input sample.
     *
     * @param {Object} sample - Raw unscaled feature values.
     * @returns {Object} The complete KNN prediction object.
     */
    predict(sample) {
      assertInitialized();
      
      // Scale the input sample using the stored StandardScaler.
      // transform() expects an array and returns an array.
      const scaledSampleArray = _scaler.transform([sample]);
      const scaledSample = scaledSampleArray[0];

      // Run KNN prediction using the scaled training dataset
      // Returns { prediction, confidence, votes, neighbors }
      const result = knnPredict(scaledSample, _scaledTrainingData);
      return result;
    },

    /**
     * Returns the precomputed evaluation metrics.
     *
     * @returns {Object} A deep defensive copy of the metrics object.
     */
    getMetrics() {
      assertInitialized();
      // Returns a deep copy to ensure absolute immutability of nested objects/arrays.
      return JSON.parse(JSON.stringify(_metrics));
    },

    /**
     * Returns information about the dataset sizes.
     *
     * @returns {Object} Object containing sample counts.
     */
    getDatasetInfo() {
      assertInitialized();
      return {
        totalSamples: _trainingData.length + _testingData.length,
        trainingSamples: _trainingData.length,
        testingSamples: _testingData.length
      };
    },

    /**
     * Indicates whether the model has successfully initialized.
     *
     * @returns {boolean} True if initialized, false otherwise.
     */
    isInitialized() {
      return _isInitialized;
    }
  };
}
