/**
 * explanationGenerator.js — Sylva Phase 4.5
 *
 * Deterministic rule-based engine to explain KNN predictions in clear educational language.
 * Pure JavaScript. No side effects.
 */

const getConfidenceDescriptor = (confidence) => {
  if (confidence >= 80) return 'high';
  if (confidence >= 60) return 'moderate';
  return 'low';
};

const getRankingContext = (ranking, confidence) => {
  if (!ranking || ranking.length < 2) return '';
  const second = ranking[1];
  
  if (confidence >= 80 && second.confidence <= 20) {
    return 'The linear separation from other classes is highly robust within these specific coordinate boundaries.';
  } else if (second.confidence > 0) {
    return `While Iris ${second.prediction.charAt(0).toUpperCase() + second.prediction.slice(1)} was also considered plausible (at ${second.confidence.toFixed(1)}%), the dominant characteristics favor the primary prediction.`;
  }
  return 'The measurements effectively eliminate other classes.';
};

const SPECIES_EXPLANATIONS = {
  setosa: {
    primary: (measurements, descriptor) => 
      `The model's ${descriptor} confidence stems primarily from the significant ratio of sepal width relative to petal dimensions. In this specific specimen, the prominent sepal width of ${measurements.sepalWidth.toFixed(1)} cm against a minimal petal length of ${measurements.petalLength.toFixed(1)} cm is a defining structural signature.`,
    secondary: (measurements, confidence, rankingContext) => 
      `Furthermore, the petal width of ${measurements.petalWidth.toFixed(1)} cm effectively distinguishes it. ${rankingContext} This leads to the ${confidence >= 95 ? 'near-certain ' : ''}${confidence.toFixed(1)}% probability.`
  },
  versicolor: {
    primary: (measurements, descriptor) => 
      `The model's ${descriptor} confidence is largely driven by the balanced proportions of the petals. A petal length of ${measurements.petalLength.toFixed(1)} cm and petal width of ${measurements.petalWidth.toFixed(1)} cm sit squarely in the middle ranges, which is a key biometric marker for Iris Versicolor.`,
    secondary: (measurements, confidence, rankingContext) => 
      `Additionally, the sepal measurements (length: ${measurements.sepalLength.toFixed(1)} cm, width: ${measurements.sepalWidth.toFixed(1)} cm) corroborate this finding. ${rankingContext} This specific combination yields a ${confidence.toFixed(1)}% probability for this classification.`
  },
  virginica: {
    primary: (measurements, descriptor) => 
      `The model's ${descriptor} confidence is primarily indicated by the extended petal dimensions. The significant petal length of ${measurements.petalLength.toFixed(1)} cm and broad petal width of ${measurements.petalWidth.toFixed(1)} cm are dominant structural traits characteristic of Iris Virginica.`,
    secondary: (measurements, confidence, rankingContext) => 
      `The relatively large sepal length of ${measurements.sepalLength.toFixed(1)} cm further solidifies this classification. ${rankingContext} This results in a calculated probability of ${confidence.toFixed(1)}%.`
  }
};

export function generateBotanicalExplanation({ prediction, confidence, ranking, sliderValues }) {
  if (!prediction || !SPECIES_EXPLANATIONS[prediction]) {
    return {
      primary: "Unable to generate primary explanation for this prediction.",
      secondary: "Unable to generate secondary corroboration."
    };
  }
  
  const template = SPECIES_EXPLANATIONS[prediction];
  const descriptor = getConfidenceDescriptor(confidence);
  const rankingContext = getRankingContext(ranking, confidence);
  
  return {
    primary: template.primary(sliderValues, descriptor),
    secondary: template.secondary(sliderValues, confidence, rankingContext)
  };
}
