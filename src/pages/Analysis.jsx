import React, { useState } from 'react';
import PageContainer from '../components/layout/PageContainer';
import { useModel } from '../context/ModelContext';
import { generateBotanicalExplanation } from '../utils/explanationGenerator';
import { SPECIES_INFO, PLACEHOLDER_SPECIES } from '../data/speciesInfo';
import { FEATURE_CONFIG } from '../constants/featureConfig';
import { formatSpeciesName } from '../utils/formatSpeciesName';

const Analysis = () => {
  const { predictionState, updateSliderValue, predict } = useModel();
  const { sliderValues } = predictionState;

  // Local reference to the latest prediction result.
  const result = predictionState.result;

  // Presentation formatting variables
  const displayConfidence = result ? result.confidence.toFixed(1) : null;
  const displaySpecies = result ? formatSpeciesName(result.prediction) : null;

  const PLACEHOLDER_RANKING = [
    { prediction: 'setosa', confidence: 99.4 },
    { prediction: 'versicolor', confidence: 0.5 },
    { prediction: 'virginica', confidence: 0.1 }
  ];

  // Consume ranking directly from result, falling back to PLACEHOLDER_RANKING
  const ranking = result?.ranking || PLACEHOLDER_RANKING;

  // Generate dynamic explanation or fallback to existing placeholder text
  const explanation = result ? generateBotanicalExplanation({
    prediction: result.prediction,
    confidence: result.confidence,
    ranking: result.ranking,
    sliderValues
  }) : {
    primary: "The model's high confidence stems primarily from the significant ratio of sepal width relative to petal dimensions. In this specific specimen, the prominent sepal width of 3.5 cm against a minimal petal length of 1.4 cm is a defining structural signature.",
    secondary: "Furthermore, the petal width of 0.2 cm effectively eliminates other classes. The linear separation between Setosa and other species is highly robust within these specific coordinate boundaries, leading to the near-certain 99.4% probability."
  };

  // Resolve static botanical knowledge
  const speciesInfo = result
    ? (SPECIES_INFO[result.prediction] ?? PLACEHOLDER_SPECIES)
    : PLACEHOLDER_SPECIES;

  // Temporary local editing state — lives only while the user is typing.
  // Must never be stored in or derived from ModelContext.
  const [editingField, setEditingField] = useState(null); // key of the field being typed
  const [editingValue, setEditingValue] = useState('');   // raw string while typing

  // Commit handler: parse → clamp → update Context, or discard on invalid input.
  const commitEdit = (feature) => {
    const parsed = parseFloat(editingValue);
    if (!isNaN(parsed)) {
      const config = FEATURE_CONFIG.find((f) => f.key === feature);
      const clamped = Math.min(config.max, Math.max(config.min, parsed));
      updateSliderValue(feature, parseFloat(clamped.toFixed(1)));
    }
    // On NaN (e.g. ".", "-", ""), discard the edit and restore the Context value.
    setEditingField(null);
    setEditingValue('');
  };

  return (
    <PageContainer>
      <main className="pt-[120px] pb-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        {/* Header Section */}
        <header className="mb-16 max-w-3xl">
          <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest mb-4 block" style={{ color: 'rgb(0, 145, 255)' }}>
            Analysis Studio
          </span>
          <h1 className="font-display-lg text-display-lg text-primary mb-6">Explore an Iris Specimen</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed max-w-2xl">
            Adjust the flower’s measurements and let Sylva explain how the model reaches its prediction.
          </p>
        </header>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          {/* Left Column: Controls */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card p-8">
              <h2 className="font-headline-md text-headline-md text-primary mb-8 flex items-center">
                <span className="material-symbols-outlined mr-3 text-on-surface-variant">tune</span>
                Flower Measurements
              </h2>
              <div className="space-y-8">
                {/* Hybrid Sliders — rendered from FEATURE_CONFIG (single source of truth) */}
                {FEATURE_CONFIG.map(({ key, label, min, max, step }) => (
                  <div key={key} className="space-y-3">
                    <div className="flex justify-between items-center">
                      <label className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">{label}</label>
                      <div className="flex items-center gap-1">
                        <input
                          type="number"
                          className="no-spinner w-14 text-right font-label-sm text-label-sm text-primary font-bold bg-transparent border-b border-outline-variant focus:border-aurora-blue focus:outline-none transition-colors"
                          step={step}
                          min={min}
                          max={max}
                          value={editingField === key ? editingValue : sliderValues[key].toFixed(1)}
                          onChange={(e) => { setEditingField(key); setEditingValue(e.target.value); }}
                          onBlur={() => commitEdit(key)}
                          onKeyDown={(e) => { if (e.key === 'Enter') e.target.blur(); }}
                        />
                        <span className="font-label-sm text-label-sm text-on-surface-variant">cm</span>
                      </div>
                    </div>
                    <input
                      type="range"
                      min={min}
                      max={max}
                      step={step}
                      value={sliderValues[key]}
                      onChange={(e) => updateSliderValue(key, parseFloat(e.target.value))}
                      style={{ accentColor: 'rgb(0, 153, 255)' }}
                    />
                  </div>
                ))}
              </div>
              <div className="mt-12 pt-8 border-t border-surface-variant/50">
                <button className="w-full bg-primary text-on-primary py-4 px-6 rounded-xl font-headline-md text-body-md font-medium hover:bg-inverse-surface transition-colors duration-300 flex justify-center items-center" onClick={predict}>
                  <span className="material-symbols-outlined mr-2">play_arrow</span>
                  Run Prediction
                </button>
                <p className="text-center font-body-md text-[13px] text-outline mt-4">Predictions are generated only when you click the button.</p>
              </div>
            </div>
          </div>

          {/* Right Column: AI Results */}
          <div className="lg:col-span-7 space-y-6">
            {/* Prediction Focus Card */}
            <div className="glass-card p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-aurora-blue/5 rounded-full blur-3xl -mr-16 -mt-16"></div>
              <div className="flex items-start justify-between relative z-10">
                <div>
                  <span className="font-label-sm text-label-sm text-aurora-blue bg-aurora-blue/10 px-3 py-1 rounded-full uppercase tracking-widest mb-4 inline-block">Primary Prediction</span>
                  <h3 className="font-headline-lg text-headline-lg text-primary mb-2">{displaySpecies ?? 'Iris Setosa'}</h3>
                  <div className="flex items-center space-x-2">
                    <span className="material-symbols-outlined text-moss-green">check_circle</span>
                    <span className="font-body-lg text-body-lg text-on-surface-variant">High Confidence</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-display-lg text-[56px] text-primary tracking-tighter leading-none">
                    {displayConfidence ?? '99.4'}<span className="text-headline-md text-outline">%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Species Ranking */}
            <div className="glass-card p-8">
              <h4 className="font-label-sm text-label-sm text-secondary uppercase tracking-widest mb-6">Confidence Distribution</h4>
              <div className="space-y-4">
                {ranking.map((item, index) => {
                  const isTop = index === 0;
                  return (
                    <div
                      key={item.prediction}
                      className={`flex items-center justify-between p-4 rounded-lg transition-colors border ${
                        isTop
                          ? 'bg-surface-container-low border-surface-variant/30'
                          : 'hover:bg-surface-container-low/50 border-transparent'
                      }`}
                    >
                      <span className={`font-body-md text-body-md ${isTop ? 'text-primary font-medium' : 'text-on-surface-variant'}`}>
                        {formatSpeciesName(item.prediction)}
                      </span>
                      <div className="flex items-center space-x-4">
                        <div className="w-48 h-1.5 bg-surface-variant rounded-full overflow-hidden">
                          <div
                            className={`h-full ${isTop ? 'bg-aurora-blue' : 'bg-outline'}`}
                            style={{ width: `${item.confidence}%` }}
                          ></div>
                        </div>
                        <span className={`font-label-sm text-label-sm w-12 text-right ${isTop ? 'text-primary' : 'text-on-surface-variant'}`}>
                          {item.confidence.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* AI Botanical Analyst */}
            <div className="glass-card p-8">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center mr-4">
                  <span className="material-symbols-outlined text-aurora-blue">psychology</span>
                </div>
                <div>
                  <h4 className="font-headline-md text-headline-md text-primary">AI Botanical Analyst</h4>
                  <p className="font-body-md text-[14px] text-on-surface-variant">Understanding why this prediction was made.</p>
                </div>
              </div>
              <div className="relative pl-12">
                <div className="ai-step-line"></div>
                <div className="mb-8 relative z-10">
                  <div className="absolute -left-12 w-6 h-6 rounded-full bg-surface border-2 border-aurora-blue flex items-center justify-center top-1">
                    <div className="w-2 h-2 rounded-full bg-aurora-blue"></div>
                  </div>
                  <span className="font-label-sm text-label-sm text-aurora-blue mb-2 block">Primary Marker Identified</span>
                  <p className="font-body-md text-body-md text-on-background leading-relaxed">
                    {explanation.primary}
                  </p>
                </div>
                <div className="relative z-10">
                  <div className="absolute -left-12 w-6 h-6 rounded-full bg-surface border-2 border-outline-variant flex items-center justify-center top-1">
                    <div className="w-2 h-2 rounded-full bg-outline-variant"></div>
                  </div>
                  <span className="font-label-sm text-label-sm text-secondary mb-2 block">Secondary Corroboration</span>
                  <p className="font-body-md text-body-md text-on-background leading-relaxed text-on-surface-variant">
                    {explanation.secondary}
                  </p>
                </div>
              </div>
            </div>

            {/* Species Information */}
            <div className="glass-card p-8">
              <h4 className="font-headline-md text-headline-md text-primary mb-6">Species Overview</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest mb-3 block">Characteristics</span>
                  <ul className="space-y-3">
                    {speciesInfo.characteristics.map((char) => (
                      <li key={char.icon} className="flex items-start">
                        <span className="material-symbols-outlined text-outline mr-2 text-[18px] mt-0.5">{char.icon}</span>
                        <span className="font-body-md text-body-md text-on-background">{char.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-surface-container-low p-6 rounded-xl border border-surface-variant/30">
                  <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest mb-3 block">Interesting Fact</span>
                  <p className="font-body-md text-body-md text-on-surface-variant italic">
                    {speciesInfo.interestingFact}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </PageContainer>
  );
};

export default Analysis;
