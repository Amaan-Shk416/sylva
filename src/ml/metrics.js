/**
 * metrics.js — Sylva Phase 3.5
 *
 * Performance evaluation metrics for the custom KNN classifier.
 *
 * Pure JavaScript. No React, JSX, hooks, context, or browser APIs.
 *
 * Architecture decisions:
 * - Metrics computed ONLY on testing data predictions.
 * - Confusion Matrix: 3x3 array (Rows=Actual, Columns=Predicted).
 *   Class order: setosa, versicolor, virginica.
 * - Global Metric: Accuracy.
 * - Per-class Metrics: Precision, Recall, F1 Score, Support.
 * - Averages: Macro Average, Weighted Average.
 * - Zero Division: Returns 0 instead of NaN or throwing exceptions.
 * - Immutability: Inputs are treated as read-only. Returned labels are shallow copies.
 */

const CLASS_ORDER = ['setosa', 'versicolor', 'virginica'];

/**
 * Helper to get the index of a class in the standard order.
 * @param {string} className
 * @returns {number}
 */
function getClassIndex(className) {
  const index = CLASS_ORDER.indexOf(className);
  if (index === -1) {
    throw new Error(`[Sylva/metrics] Unknown class name encountered: ${className}`);
  }
  return index;
}

/**
 * Calculates a comprehensive suite of classification metrics.
 *
 * @param {Array<string>} actualLabels - The true class labels from the testing dataset.
 * @param {Array<string>} predictedLabels - The predicted class labels from the classifier.
 * @returns {Object} Comprehensive metrics object.
 */
export function calculateMetrics(actualLabels, predictedLabels) {
  if (!Array.isArray(actualLabels) || !Array.isArray(predictedLabels)) {
    throw new Error('[Sylva/metrics] Inputs must be arrays.');
  }

  if (actualLabels.length !== predictedLabels.length) {
    throw new Error('[Sylva/metrics] Length of actual and predicted labels must match.');
  }

  const totalPredictions = actualLabels.length;

  // 1. Initialize Confusion Matrix (3x3 array)
  // Rows: Actual, Columns: Predicted
  const confusionMatrix = [
    [0, 0, 0], // setosa
    [0, 0, 0], // versicolor
    [0, 0, 0]  // virginica
  ];

  let correctPredictions = 0;

  // Populate Confusion Matrix and Accuracy counts
  for (let i = 0; i < totalPredictions; i++) {
    const actual = actualLabels[i];
    const predicted = predictedLabels[i];

    const actualIdx = getClassIndex(actual);
    const predictedIdx = getClassIndex(predicted);

    confusionMatrix[actualIdx][predictedIdx]++;

    if (actual === predicted) {
      correctPredictions++;
    }
  }

  // 2. Accuracy
  const accuracy = totalPredictions === 0 ? 0 : correctPredictions / totalPredictions;

  // 3. Per Class Metrics
  const perClass = {};
  
  for (let i = 0; i < CLASS_ORDER.length; i++) {
    const cls = CLASS_ORDER[i];
    
    const tp = confusionMatrix[i][i];
    let fp = 0;
    let fn = 0;

    for (let j = 0; j < CLASS_ORDER.length; j++) {
      if (i !== j) {
        fp += confusionMatrix[j][i]; // Actual is j, Predicted is i
        fn += confusionMatrix[i][j]; // Actual is i, Predicted is j
      }
    }

    const precision = (tp + fp) === 0 ? 0 : tp / (tp + fp);
    const recall = (tp + fn) === 0 ? 0 : tp / (tp + fn);
    const f1 = (precision + recall) === 0 ? 0 : (2 * precision * recall) / (precision + recall);
    const support = tp + fn;

    perClass[cls] = {
      precision,
      recall,
      f1,
      support
    };
  }

  // 4. Macro Average
  let macroPrecision = 0;
  let macroRecall = 0;
  let macroF1 = 0;

  for (const cls of CLASS_ORDER) {
    macroPrecision += perClass[cls].precision;
    macroRecall += perClass[cls].recall;
    macroF1 += perClass[cls].f1;
  }

  const numClasses = CLASS_ORDER.length;
  const macroAverage = {
    precision: macroPrecision / numClasses,
    recall: macroRecall / numClasses,
    f1: macroF1 / numClasses
  };

  // 5. Weighted Average
  let weightedPrecision = 0;
  let weightedRecall = 0;
  let weightedF1 = 0;
  let totalSupport = 0;

  for (const cls of CLASS_ORDER) {
    totalSupport += perClass[cls].support;
  }

  for (const cls of CLASS_ORDER) {
    const weight = totalSupport === 0 ? 0 : perClass[cls].support / totalSupport;
    weightedPrecision += perClass[cls].precision * weight;
    weightedRecall += perClass[cls].recall * weight;
    weightedF1 += perClass[cls].f1 * weight;
  }

  const weightedAverage = {
    precision: weightedPrecision,
    recall: weightedRecall,
    f1: weightedF1
  };

  // 6. Return Structured Output
  // Using spread syntax to ensure returned label arrays are isolated copies.
  return {
    accuracy,
    confusionMatrix,
    perClass,
    macroAverage,
    weightedAverage,
    actualLabels: [...actualLabels],
    predictedLabels: [...predictedLabels]
  };
}
