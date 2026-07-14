import React, { useState } from 'react';
import PageContainer from '../components/layout/PageContainer';
import Button from '../components/ui/Button';
import { useModel } from '../context/ModelContext';
import { FEATURE_CONFIG } from '../constants/featureConfig';
import { formatSpeciesName } from '../utils/formatSpeciesName';
import { generateComparisonSummary } from '../utils/comparisonSummaryGenerator';
import { generateTraitComparison, PLACEHOLDER_TRAIT_COMPARISON } from '../utils/traitComparisonGenerator';

const Compare = () => {
  const { comparisonState, updateComparisonSlider, compare } = useModel();
  const [editingState, setEditingState] = useState({ specimen: null, field: null, value: '' });

  const commitEdit = (specimen, feature) => {
    const parsed = parseFloat(editingState.value);
    if (!isNaN(parsed)) {
      const config = FEATURE_CONFIG.find((f) => f.key === feature);
      const clamped = Math.min(config.max, Math.max(config.min, parsed));
      updateComparisonSlider(specimen, feature, parseFloat(clamped.toFixed(1)));
    }
    setEditingState({ specimen: null, field: null, value: '' });
  };

  const comparisonSummary =
    comparisonState.specimenA.result && comparisonState.specimenB.result
      ? generateComparisonSummary({
          specimenA: comparisonState.specimenA,
          specimenB: comparisonState.specimenB,
        })
      : null;

  const traitRows = comparisonSummary
    ? generateTraitComparison(
        comparisonState.specimenA.sliderValues,
        comparisonState.specimenB.sliderValues,
        comparisonSummary.metadata.dominantDifference
      )
    : PLACEHOLDER_TRAIT_COMPARISON;

  return (
    <PageContainer>
      <main className="flex-grow pt-[120px] pb-section-gap px-gutter max-w-container-max mx-auto w-full relative z-10">
        {/* Header */}
        <header className="mb-margin-desktop text-center max-w-3xl mx-auto">
          <span className="font-label-sm text-label-sm text-aurora-blue tracking-widest uppercase block mb-4">Compare Studio</span>
          <h1 className="font-display-lg text-display-lg text-primary mb-6">Compare Two Iris Specimens</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Explore how small changes in flower measurements influence the AI's decision by comparing two specimens side by side.
          </p>
        </header>

        {/* Three Column Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr_1fr] gap-6 lg:gap-8 items-stretch">
          
          {/* Column 1: Flower A */}
          <div className="bg-surface-container-lowest/90 backdrop-blur-xl border border-outline-variant/20 rounded-[24px] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-outline-variant/10">
              <h2 className="font-headline-md text-headline-md text-primary">Flower A</h2>
              <span className="font-label-sm text-label-sm text-on-surface-variant bg-surface-variant/50 px-3 py-1 rounded-full">Baseline</span>
            </div>
            
            <div className="space-y-6 flex-grow">
              {/* Sliders */}
              {FEATURE_CONFIG.map(({ key, label, min, max, step }) => {
                const isEditing = editingState.specimen === 'specimenA' && editingState.field === key;
                const displayValue = isEditing ? editingState.value : comparisonState.specimenA.sliderValues[key].toFixed(1);
                return (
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
                          value={displayValue}
                          onChange={(e) => setEditingState({ specimen: 'specimenA', field: key, value: e.target.value })}
                          onBlur={() => commitEdit('specimenA', key)}
                          onKeyDown={(e) => { if (e.key === 'Enter') e.target.blur(); }}
                        />
                        <span className="font-label-sm text-label-sm text-on-surface-variant font-medium">cm</span>
                      </div>
                    </div>
                    <input
                      type="range"
                      className="w-full h-1 bg-surface-variant rounded-full appearance-none accent-primary"
                      min={min}
                      max={max}
                      step={step}
                      value={comparisonState.specimenA.sliderValues[key]}
                      onChange={(e) => updateComparisonSlider('specimenA', key, parseFloat(e.target.value))}
                    />
                  </div>
                );
              })}
            </div>
            
            {/* Prediction Card */}
            <div className="mt-8 bg-surface-bright rounded-xl p-5 border border-outline-variant/20 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-ocean-teal"></div>
              <p className="font-label-sm text-label-sm text-on-surface-variant mb-1 uppercase tracking-wider">AI Prediction</p>
              <div className="flex items-end justify-between">
                <div>
                  <span className="font-headline-md text-headline-md text-primary block mb-1">
                    {comparisonState.specimenA.result ? formatSpeciesName(comparisonState.specimenA.result.prediction) : 'Iris Setosa'}
                  </span>
                  <div className="flex items-center gap-2 text-ocean-teal">
                    <span className="material-symbols-outlined text-[16px]">check_circle</span>
                    <span className="font-body-md text-body-md font-medium">
                      {comparisonState.specimenA.result ? comparisonState.specimenA.result.confidence.toFixed(1) : '98.2'}% Confidence
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: AI Comparison Summary */}
          <div className="bg-surface-container-lowest/95 backdrop-blur-2xl border border-outline-variant/30 rounded-[24px] p-8 shadow-[0_12px_40px_rgb(0,0,0,0.06)] flex flex-col relative z-20 transform lg:scale-105">
            <div className="mb-6">
              <h2 className="font-headline-lg text-headline-lg text-primary mb-2">
                {comparisonSummary?.heading ?? 'AI Comparison Summary'}
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant">Understanding how the two specimens compare.</p>
            </div>
            <div className="bg-lavender-mist/10 rounded-xl p-6 border border-lavender-mist/20 mb-8">
              <p className="font-body-lg text-body-lg text-primary leading-relaxed">
                {comparisonSummary?.summary ?? 'Both flowers belong to Iris Setosa, however Flower B more closely matches the typical species profile due to its petal measurements, resulting in a higher confidence score.'}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-auto">
              {/* Compact Card 1 */}
              <div className="bg-surface-bright rounded-xl p-4 border border-outline-variant/10">
                <span className="font-label-sm text-label-sm text-on-surface-variant block mb-2 uppercase">Prediction Diff</span>
                <div className="flex items-center justify-between">
                  <span className="font-body-md text-body-md text-primary">Flower A</span>
                  <span className="material-symbols-outlined text-aurora-blue text-[18px]">arrow_right_alt</span>
                  <span className="font-body-md text-body-md text-primary font-medium">+1.3%</span>
                </div>
              </div>
              {/* Compact Card 2 */}
              <div className="bg-surface-bright rounded-xl p-4 border border-outline-variant/10">
                <span className="font-label-sm text-label-sm text-on-surface-variant block mb-2 uppercase">Key Variance</span>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-ocean-teal text-[18px]">straighten</span>
                  <span className="font-body-md text-body-md text-primary">Petal Length</span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 3: Flower B */}
          <div className="bg-surface-container-lowest/90 backdrop-blur-xl border border-outline-variant/20 rounded-[24px] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-outline-variant/10">
              <h2 className="font-headline-md text-headline-md text-primary">Flower B</h2>
              <span className="font-label-sm text-label-sm text-aurora-blue bg-aurora-blue/10 px-3 py-1 rounded-full">Variant</span>
            </div>
            
            <div className="space-y-6 flex-grow">
              {/* Sliders */}
              {FEATURE_CONFIG.map(({ key, label, min, max, step }) => {
                const isEditing = editingState.specimen === 'specimenB' && editingState.field === key;
                const displayValue = isEditing ? editingState.value : comparisonState.specimenB.sliderValues[key].toFixed(1);
                return (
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
                          value={displayValue}
                          onChange={(e) => setEditingState({ specimen: 'specimenB', field: key, value: e.target.value })}
                          onBlur={() => commitEdit('specimenB', key)}
                          onKeyDown={(e) => { if (e.key === 'Enter') e.target.blur(); }}
                        />
                        <span className="font-label-sm text-label-sm text-on-surface-variant font-medium">cm</span>
                      </div>
                    </div>
                    <input
                      type="range"
                      className="w-full h-1 bg-surface-variant rounded-full appearance-none accent-primary"
                      min={min}
                      max={max}
                      step={step}
                      value={comparisonState.specimenB.sliderValues[key]}
                      onChange={(e) => updateComparisonSlider('specimenB', key, parseFloat(e.target.value))}
                    />
                  </div>
                );
              })}
            </div>
            
            {/* Prediction Card */}
            <div className="mt-8 bg-surface-bright rounded-xl p-5 border border-outline-variant/20 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-ocean-teal"></div>
              <p className="font-label-sm text-label-sm text-on-surface-variant mb-1 uppercase tracking-wider">AI Prediction</p>
              <div className="flex items-end justify-between">
                <div>
                  <span className="font-headline-md text-headline-md text-primary block mb-1">
                    {comparisonState.specimenB.result ? formatSpeciesName(comparisonState.specimenB.result.prediction) : 'Iris Setosa'}
                  </span>
                  <div className="flex items-center gap-2 text-ocean-teal">
                    <span className="material-symbols-outlined text-[16px]">check_circle</span>
                    <span className="font-body-md text-body-md font-medium">
                      {comparisonState.specimenB.result ? comparisonState.specimenB.result.confidence.toFixed(1) : '99.5'}% Confidence
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
        </div>

        {/* Action Area */}
        <div className="flex justify-center mt-16 mb-24">
          <button
            onClick={compare}
            className="bg-primary text-on-primary rounded-xl px-10 py-4 font-body-lg text-body-lg shadow-[0_8px_20px_rgb(0,0,0,0.12)] hover:shadow-[0_12px_24px_rgb(0,0,0,0.2)] hover:-translate-y-0.5 transition-all duration-300 ease-in-out flex items-center gap-3"
          >
            <span className="material-symbols-outlined">compare_arrows</span>
            Compare Specimens
          </button>
        </div>

        {/* Trait Comparison Table */}
        <div className="max-w-4xl mx-auto">
          <h3 className="font-headline-lg text-headline-lg text-primary mb-8 text-center">Trait Comparison</h3>
          <div className="bg-surface-container-lowest/80 backdrop-blur-md border border-outline-variant/20 rounded-[24px] overflow-hidden shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant/20 bg-surface-bright/50">
                  <th className="py-5 px-6 font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Measurement</th>
                  <th className="py-5 px-6 font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Flower A</th>
                  <th className="py-5 px-6 font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Flower B</th>
                  <th className="py-5 px-6 font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Difference</th>
                </tr>
              </thead>
              <tbody className="font-body-md text-body-md text-primary">
                {traitRows.map((row, index) => (
                  <tr
                    key={row.key}
                    className={`hover:bg-surface-bright/50 transition-colors ${index < traitRows.length - 1 ? 'border-b border-outline-variant/10' : ''}`}
                  >
                    <td className="py-5 px-6 font-medium">{row.label}</td>
                    <td className={`py-5 px-6 ${row.valueA > row.valueB ? 'bg-aurora-blue/5 text-aurora-blue font-semibold' : ''}`}>
                      {row.valueA.toFixed(1)} cm
                    </td>
                    <td className={`py-5 px-6 ${row.valueB > row.valueA ? 'bg-aurora-blue/5 text-aurora-blue font-semibold' : ''}`}>
                      {row.valueB.toFixed(1)} cm
                    </td>
                    <td className="py-5 px-6 text-on-surface-variant">
                      {row.difference.toFixed(1)} cm
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </PageContainer>
  );
};

export default Compare;
