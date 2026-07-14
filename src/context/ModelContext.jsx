import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { createModel } from '../ml/model.js';

const ModelContext = createContext(null);

export const IRIS_SPECIES_LABELS = ['Setosa', 'Versicolor', 'Virginica'];

const DEFAULT_MODEL_INFO = {
  algorithm: 'Custom KNN',
  k: 5,
  dataset: 'Iris Dataset',
  trainTestSplit: '80 / 20',
  trainingSamples: 120,
  testingSamples: 30,
};

export const useModel = () => {
  const context = useContext(ModelContext);
  if (!context) {
    throw new Error('useModel must be used within a ModelProvider');
  }
  return context;
};

export const ModelProvider = ({ children }) => {
  // --- Legacy State (Preserved for backwards compatibility) ---
  const [modelState, setModelState] = useState({
    isInitialized: false,
    trainingData: null,
    testingData: null,
    scaler: null,
    metrics: {
      accuracy: 0,
      precision: 0,
      recall: 0,
      f1Score: 0
    },
    confusionMatrix: null
  });

  const [predictionState, setPredictionState] = useState({
    sliderValues: {
      sepalLength: 5.1,
      sepalWidth: 3.5,
      petalLength: 1.4,
      petalWidth: 0.2,
    },
    result: null,
    status: {
      isDirty: false,
      error: null,
    },
  });

  // Helper to standardize specimen shape
  const createComparisonSpecimen = (sliderValues) => ({
    sliderValues,
    result: null,
    status: {
      isDirty: false,
      error: null,
    },
  });

  const [comparisonState, setComparisonState] = useState({
    specimenA: createComparisonSpecimen({
      sepalLength: 5.1,
      sepalWidth: 3.5,
      petalLength: 1.4,
      petalWidth: 0.2,
    }),
    specimenB: createComparisonSpecimen({
      sepalLength: 4.9,
      sepalWidth: 3.1,
      petalLength: 1.5,
      petalWidth: 0.1,
    }),
  });

  // --- Phase 3.8 ML Engine Integration ---

  // 1. Store exactly one model instance inside Context
  const modelRef = useRef(null);
  if (!modelRef.current) {
    modelRef.current = createModel();
  }

  // 2. New Clean Context API States
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState(null);
  const [metrics, setMetrics] = useState(null);
  const [datasetInfo, setDatasetInfo] = useState(null);
  const [modelInfo] = useState(DEFAULT_MODEL_INFO);
  const [modelMetrics, setModelMetrics] = useState(null);

  // TODO: Remove once application fully migrates to predictionState.result
  const [currentPrediction, setCurrentPrediction] = useState(null);
  const [currentConfidence, setCurrentConfidence] = useState(null);
  const [currentVotes, setCurrentVotes] = useState(null);
  const [currentNeighbors, setCurrentNeighbors] = useState(null);

  // 3. Initialize once during application startup
  useEffect(() => {
    try {
      const model = modelRef.current;
      if (!model.isInitialized()) {
        model.initialize();
      }
      
      const loadedMetrics = model.getMetrics();
      const loadedDatasetInfo = model.getDatasetInfo();

      // Load metrics and datasetInfo once after initialization
      setMetrics(loadedMetrics);
      setDatasetInfo(loadedDatasetInfo);
      setIsReady(true);
      setError(null);

      // Populate immutable evaluation metrics for Phase 6.1
      // model.getMetrics() returns normalized values (0 to 1). Convert to percentages.
      const accuracy = loadedMetrics.accuracy * 100;
      const precision = loadedMetrics.macroAverage.precision * 100;
      const recall = loadedMetrics.macroAverage.recall * 100;
      const f1 = loadedMetrics.macroAverage.f1 * 100;

      setModelMetrics({
        accuracy,
        precision,
        recall,
        f1,
        confusionMatrix: {
          labels: IRIS_SPECIES_LABELS,
          matrix: loadedMetrics.confusionMatrix,
        },
      });

      // Synchronize with legacy modelState
      setModelState(prev => ({
        ...prev,
        isInitialized: true,
        metrics: loadedMetrics,
        confusionMatrix: loadedMetrics.confusionMatrix
      }));

    } catch (err) {
      console.error("[Sylva/Context] ML Model initialization failed", err);
      setIsReady(false);
      setError(err.message || String(err));
    }
  }, []);

  // Shared prediction implementation used by both predict() and compare()
  const runPrediction = (specimenState) => {
    if (!modelRef.current || !modelRef.current.isInitialized()) {
      return {
        ...specimenState,
        result: null,
        status: { isDirty: false, error: 'Model is not ready' },
      };
    }
    try {
      const result = modelRef.current.predict(specimenState.sliderValues);
      return {
        ...specimenState,
        result,
        status: { isDirty: false, error: null },
      };
    } catch (err) {
      console.error('[Sylva/Context] Prediction failed', err);
      return {
        ...specimenState,
        result: null,
        status: { isDirty: false, error: err.message || String(err) },
      };
    }
  };

  // 4. Context prediction function — reads sliderValues directly from closure.
  // predict() is a plain function (not memoized), so it always captures the
  // latest predictionState on each render. No ref is needed.
  const predict = () => {
    const nextState = runPrediction(predictionState);
    setPredictionState(nextState);

    // TODO: Remove once application fully migrates to predictionState.result
    if (nextState.result) {
      setCurrentPrediction(nextState.result.prediction);
      setCurrentConfidence(nextState.result.confidence);
      setCurrentVotes(nextState.result.votes);
      setCurrentNeighbors(nextState.result.neighbors);
    }
  };

  // 5. Generic Update Helper for Sliders.
  // Single atomic update: slider value + result invalidation + dirty flag.
  const updateSliderValue = (feature, value) => {
    setPredictionState((prev) => ({
      ...prev,
      sliderValues: { ...prev.sliderValues, [feature]: value },
      result: null,
      status: { isDirty: true, error: null },
    }));
  };

  const updateComparisonSlider = (specimen, feature, value) => {
    setComparisonState((prev) => ({
      specimenA: {
        ...prev.specimenA,
        sliderValues: specimen === 'specimenA' ? { ...prev.specimenA.sliderValues, [feature]: value } : prev.specimenA.sliderValues,
        result: null,
        status: { isDirty: true, error: null },
      },
      specimenB: {
        ...prev.specimenB,
        sliderValues: specimen === 'specimenB' ? { ...prev.specimenB.sliderValues, [feature]: value } : prev.specimenB.sliderValues,
        result: null,
        status: { isDirty: true, error: null },
      },
    }));
  };

  const compare = () => {
    setComparisonState((prev) => ({
      specimenA: runPrediction(prev.specimenA),
      specimenB: runPrediction(prev.specimenB),
    }));
  };

  const value = {
    // Legacy API
    modelState,
    setModelState,
    predictionState,
    setPredictionState,
    comparisonState,
    setComparisonState,

    // New Clean ML API
    isReady,
    error,
    metrics,
    datasetInfo,
    modelInfo,
    modelMetrics,
    predict,
    currentPrediction,
    currentConfidence,
    currentVotes,
    currentNeighbors,
    updateSliderValue,
    updateComparisonSlider,
    compare
  };

  return (
    <ModelContext.Provider value={value}>
      {children}
    </ModelContext.Provider>
  );
};
