import React from 'react';
import PageContainer from '../components/layout/PageContainer';
import MetricCard from '../components/ui/MetricCard';
import { useModel, IRIS_SPECIES_LABELS } from '../context/ModelContext';

const PLACEHOLDER_INFO = {
  algorithm: 'Custom KNN',
  k: 5,
  dataset: 'Iris Dataset',
  trainTestSplit: '80 / 20',
  trainingSamples: 120,
  testingSamples: 30,
};

const PLACEHOLDER_METRICS = {
  accuracy: 98.2,
  precision: 98.5,
  recall: 97.9,
  f1: 98.2,
  confusionMatrix: {
    labels: IRIS_SPECIES_LABELS,
    matrix: [
      [10, 0, 0],
      [0, 9, 1],
      [0, 0, 10],
    ],
  },
};

const Insights = () => {
  const { modelMetrics, modelInfo } = useModel();

  const metrics = modelMetrics ?? PLACEHOLDER_METRICS;
  const info = modelInfo ?? PLACEHOLDER_INFO;

  return (
    <PageContainer>
      <main className="flex-grow pt-[120px] pb-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full flex flex-col gap-section-gap">
        {/* Header */}
        <header className="max-w-[800px]">
          <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest block mb-4" style={{ color: 'rgb(0, 163, 255)' }}>
            Model Insights
          </span>
          <h1 className="font-display-lg text-display-lg text-primary mb-6">
            Understanding the <span className="bg-gradient-to-r from-[#002D54] to-[#0099FF] bg-clip-text text-transparent">Intelligence</span>
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-[600px]">
            Explore how Sylva's machine learning model was evaluated, how it performs, and why its predictions can be trusted.
          </p>
        </header>

        {/* Section 1: Model Overview */}
        <section>
          <div className="glass-card rounded-[24px] p-8 md:p-12 ambient-shadow">
            <h2 className="font-headline-lg text-headline-lg text-primary mb-6">How Sylva Makes Decisions</h2>
            <p className="font-body-md text-body-md text-on-surface-variant mb-12 max-w-[700px]">
              Sylva employs a custom K-Nearest Neighbours (KNN) algorithm. Rather than relying on opaque deep learning, it determines a classification by finding the most similar historical examples to the current input, ensuring logical and traceable outcomes.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-between bg-surface-container-low rounded-xl p-6 md:p-8 border border-outline-variant/30 gap-6">
              <div className="flow-arrow relative px-4 py-3 bg-white rounded-lg border border-outline-variant/30 shadow-sm text-center min-w-[140px]">
                <span className="font-label-sm text-label-sm text-secondary block mb-1">01</span>
                <span className="font-medium text-primary">Measurements</span>
              </div>
              <div className="flow-arrow relative px-4 py-3 bg-white rounded-lg border border-outline-variant/30 shadow-sm text-center min-w-[140px]">
                <span className="font-label-sm text-label-sm text-secondary block mb-1">02</span>
                <span className="font-medium text-primary">Feature Scaling</span>
              </div>
              <div className="flow-arrow relative px-4 py-3 bg-white rounded-lg border border-outline-variant/30 shadow-sm text-center min-w-[140px]">
                <span className="font-label-sm text-label-sm text-secondary block mb-1">03</span>
                <span className="font-medium text-primary">Nearest Neighbours</span>
              </div>
              <div className="flow-arrow relative px-4 py-3 bg-white rounded-lg border border-outline-variant/30 shadow-sm text-center min-w-[140px]">
                <span className="font-label-sm text-label-sm text-secondary block mb-1">04</span>
                <span className="font-medium text-primary">Prediction</span>
              </div>
              <div className="relative px-4 py-3 bg-surface-container-high rounded-lg border border-outline-variant/40 shadow-sm text-center min-w-[140px]">
                <span className="font-label-sm text-label-sm text-secondary block mb-1">05</span>
                <span className="font-medium text-primary">Confidence</span>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Model Performance */}
        <section>
          <h2 className="font-headline-lg text-headline-lg text-primary mb-8">Model Performance</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <MetricCard
              title="Accuracy"
              value={`${metrics.accuracy.toFixed(1)}%`}
              description="High overall correctness."
              footer="Across all testing samples."
            />
            <MetricCard
              title="Precision"
              value={`${metrics.precision.toFixed(1)}%`}
              description="Reliable classification."
              footer="Minimal false positives."
            />
            <MetricCard
              title="Recall"
              value={`${metrics.recall.toFixed(1)}%`}
              description="Comprehensive detection."
              footer="Capturing all true positives."
            />
            <MetricCard
              title="F1 Score"
              value={`${metrics.f1.toFixed(1)}%`}
              description="Balanced performance."
              footer="Weighted harmonic mean."
            />
          </div>
        </section>

        {/* Section 3: Prediction Breakdown */}
        <section>
          <h2 className="font-headline-lg text-headline-lg text-primary mb-8">Prediction Breakdown</h2>
          <div className="glass-card rounded-[24px] p-8 md:p-12 ambient-shadow overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-outline-variant/30">
                    <th scope="col" className="py-4 px-6 font-label-sm text-secondary uppercase tracking-widest">Actual \ Predicted</th>
                    {metrics.confusionMatrix.labels.map((label) => (
                      <th scope="col" key={label} className="py-4 px-6 font-medium text-primary">
                        {label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="text-body-md">
                  {metrics.confusionMatrix.matrix.map((row, rIdx) => (
                    <tr
                      key={rIdx}
                      className={rIdx < metrics.confusionMatrix.matrix.length - 1 ? "border-b border-outline-variant/20" : ""}
                    >
                      <th scope="row" className="py-6 px-6 font-medium text-primary text-left">
                        {metrics.confusionMatrix.labels[rIdx]}
                      </th>
                      {row.map((val, cIdx) => {
                        const isDiagonal = rIdx === cIdx;
                        return (
                          <td
                            key={cIdx}
                            className={`py-6 px-6 ${
                              isDiagonal
                                ? 'bg-surface-container-low font-bold text-ocean-teal'
                                : 'text-on-surface-variant'
                            }`}
                          >
                            {val}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Section 4: Model Configuration */}
        <section>
          <h2 className="font-headline-lg text-headline-lg text-primary mb-8">Model Configuration</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-outline-variant/30 p-6 rounded-xl shadow-sm">
              <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest block mb-1">Algorithm</span>
              <div className="font-headline-md text-primary">{info.algorithm}</div>
            </div>
            <div className="bg-white border border-outline-variant/30 p-6 rounded-xl shadow-sm">
              <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest block mb-1">K Value</span>
              <div className="font-headline-md text-primary">{info.k}</div>
            </div>
            <div className="bg-white border border-outline-variant/30 p-6 rounded-xl shadow-sm">
              <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest block mb-1">Dataset</span>
              <div className="font-headline-md text-primary">{info.dataset}</div>
            </div>
            <div className="bg-white border border-outline-variant/30 p-6 rounded-xl shadow-sm">
              <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest block mb-1">Train/Test Split</span>
              <div className="font-headline-md text-primary">{info.trainTestSplit}</div>
            </div>
            <div className="bg-white border border-outline-variant/30 p-6 rounded-xl shadow-sm">
              <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest block mb-1">Training Samples</span>
              <div className="font-headline-md text-primary">{info.trainingSamples}</div>
            </div>
            <div className="bg-white border border-outline-variant/30 p-6 rounded-xl shadow-sm">
              <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest block mb-1">Testing Samples</span>
              <div className="font-headline-md text-primary">{info.testingSamples}</div>
            </div>
          </div>
        </section>

        {/* Section 5: Why You Can Trust Sylva */}
        <section>
          <h2 className="font-headline-lg text-headline-lg text-primary mb-8">Why You Can Trust Sylva</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex gap-6 items-start">
              <div className="bg-aurora-blue/10 p-3 rounded-lg text-aurora-blue">
                <span className="material-symbols-outlined">verified</span>
              </div>
              <div>
                <h3 className="font-headline-md text-primary mb-2">Confidence Scores</h3>
                <p className="text-body-md text-on-surface-variant">Visual indicators for every prediction provided in real-time.</p>
              </div>
            </div>
            <div className="flex gap-6 items-start">
              <div className="bg-aurora-blue/10 p-3 rounded-lg text-aurora-blue">
                <span className="material-symbols-outlined">chat_bubble</span>
              </div>
              <div>
                <h3 className="font-headline-md text-primary mb-2">Explainable Predictions</h3>
                <p className="text-body-md text-on-surface-variant">Natural language insights from the Botanical Analyst for clarity.</p>
              </div>
            </div>
            <div className="flex gap-6 items-start">
              <div className="bg-aurora-blue/10 p-3 rounded-lg text-aurora-blue">
                <span className="material-symbols-outlined">account_tree</span>
              </div>
              <div>
                <h3 className="font-headline-md text-primary mb-2">Custom KNN Engine</h3>
                <p className="text-body-md text-on-surface-variant">Traceable logic based on specimen similarity, not black-box math.</p>
              </div>
            </div>
            <div className="flex gap-6 items-start">
              <div className="bg-aurora-blue/10 p-3 rounded-lg text-aurora-blue">
                <span className="material-symbols-outlined">visibility</span>
              </div>
              <div>
                <h3 className="font-headline-md text-primary mb-2">Transparent Evaluation</h3>
                <p className="text-body-md text-on-surface-variant">Rigorous testing against verified datasets with public metrics.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Final CTA */}
        <section>
          <div className="glass-card rounded-[24px] p-12 md:p-16 ambient-shadow text-center">
            <h2 className="font-display-lg text-display-lg text-primary mb-6">Designed for Understanding</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-[600px] mx-auto">
              Sylva helps users understand machine learning rather than simply using it.
            </p>
            <button className="bg-primary text-on-primary rounded-[12px] px-8 py-4 font-medium hover:bg-primary-container transition-colors active:scale-95 duration-200 ease-in-out">
              Return to Analysis Studio
            </button>
          </div>
        </section>
      </main>
    </PageContainer>
  );
};

export default Insights;
