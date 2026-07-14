/**
 * knn.js — Sylva Phase 3.4
 *
 * Custom K-Nearest Neighbors (KNN) classifier for the Iris dataset.
 *
 * Pure JavaScript. No React, JSX, hooks, context, or browser APIs.
 *
 * Architecture decisions:
 * - K = 5 (Fixed)
 * - Distance Metric: Euclidean Distance
 * - Prediction compares the sample ONLY against the training dataset.
 * - Voting: Simple majority.
 * - Tie-breaking: Class whose nearest neighbor has the smallest distance.
 * - Confidence: (winning votes / K) * 100
 * - Immutability: The training dataset and input sample are never modified.
 */

import { FEATURE_NAMES } from './dataset.js';

export const K = 5;

/**
 * Computes the Euclidean distance between two samples based ONLY on the
 * four biometric features.
 *
 * @param {Object} sampleA 
 * @param {Object} sampleB 
 * @returns {number} The Euclidean distance.
 */
function euclideanDistance(sampleA, sampleB) {
  let sumSquaredDiffs = 0;
  for (const feature of FEATURE_NAMES) {
    const diff = sampleA[feature] - sampleB[feature];
    sumSquaredDiffs += diff * diff;
  }
  return Math.sqrt(sumSquaredDiffs);
}

/**
 * Predicts the species of a single scaled sample using K-Nearest Neighbors.
 *
 * @param {Object} sample - The scaled sample to predict.
 * @param {Array<Object>} trainingData - The scaled training dataset.
 * @returns {Object} A structured prediction object for Explainable AI.
 */
export function predict(sample, trainingData) {
  if (!Array.isArray(trainingData) || trainingData.length === 0) {
    throw new Error('[Sylva/knn] predict() requires a non-empty training dataset.');
  }

  // 1. Calculate Euclidean distance to all training samples
  // We use map to avoid mutating the original trainingData array.
  const distances = trainingData.map((trainSample, index) => {
    return {
      sample: trainSample,
      distance: euclideanDistance(sample, trainSample),
      index: index
    };
  });

  // 2. Sort distances in ascending order
  distances.sort((a, b) => a.distance - b.distance);

  // 3. Select the nearest K neighbors
  // If trainingData has fewer than K samples (unlikely), take as many as possible.
  const effectiveK = Math.min(K, distances.length);
  const nearestNeighbors = distances.slice(0, effectiveK);

  // 4. Voting Strategy: Simple majority voting
  const voteCounts = {
    setosa: 0,
    versicolor: 0,
    virginica: 0
  };
  for (const neighbor of nearestNeighbors) {
    const species = neighbor.sample.species;
    voteCounts[species] = (voteCounts[species] || 0) + 1;
  }

  // 5. Determine majority and handle tie-breaking
  let maxVotes = -1;
  let candidates = [];

  for (const [species, votes] of Object.entries(voteCounts)) {
    if (votes > maxVotes) {
      maxVotes = votes;
      candidates = [species];
    } else if (votes === maxVotes) {
      candidates.push(species);
    }
  }

  let winningSpecies = null;

  if (candidates.length === 1) {
    winningSpecies = candidates[0];
  } else {
    // Tie breaking: choose the class whose nearest neighbor has the smallest distance.
    // Because nearestNeighbors is already sorted by distance ascending, the first
    // neighbor we encounter whose species is in the candidates list is the winner.
    for (const neighbor of nearestNeighbors) {
      if (candidates.includes(neighbor.sample.species)) {
        winningSpecies = neighbor.sample.species;
        break;
      }
    }
  }

  // 6. Calculate Confidence
  // Confidence is percentage of votes the winning class received among the K neighbors.
  const confidence = (maxVotes / effectiveK) * 100;

  // Construct ranking array of objects sorted by confidence descending
  const ranking = Object.entries(voteCounts)
    .map(([species, votes]) => ({
      prediction: species,
      confidence: (votes / effectiveK) * 100
    }))
    .sort((a, b) => b.confidence - a.confidence);

  // 7. Return structured prediction result
  return {
    prediction: winningSpecies,
    confidence: confidence,
    votes: voteCounts,
    neighbors: nearestNeighbors,
    ranking: ranking
  };
}

