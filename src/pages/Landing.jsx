import React, { useEffect } from 'react';
import PageContainer from '../components/layout/PageContainer';
import Button from '../components/ui/Button';

const Landing = () => {
  // Setup subtle scroll interactions as per original script
  useEffect(() => {
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-10');
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll('.scroll-animate');
    elements.forEach(el => observer.observe(el));

    return () => {
      elements.forEach(el => observer.unobserve(el));
    };
  }, []);

  return (
    <PageContainer>
      {/* Hero Section */}
      <section className="min-h-screen pt-40 pb-20 flex flex-col items-center justify-center text-center px-margin-mobile md:px-margin-desktop relative">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/5 border border-primary/10 mb-8">
          <span className="w-2 h-2 rounded-full bg-aurora-blue animate-pulse"></span>
          <span className="text-label-sm font-label-sm uppercase tracking-widest text-primary">Intelligence Redefined</span>
        </div>
        <h1 className="font-display-lg text-display-lg md:text-[80px] text-primary mb-6 max-w-[900px] leading-[0.95]">
          Where Nature Meets <span className="text-gradient">Intelligence</span>.
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-[600px] mb-12 scroll-animate transition-all duration-700 opacity-0 translate-y-10">
          Experience AI that breathes. Sylva transforms complex biological data into clear, explainable insights with luminous precision.
        </p>
        <div className="flex flex-col md:flex-row gap-4">
          <Button variant="primary">Launch Analysis</Button>
          <Button variant="secondary" className="scroll-animate transition-all duration-700 opacity-0 translate-y-10">View Insights</Button>
        </div>
        <div className="mt-20 w-full max-w-[1000px] relative">
          <div className="absolute -inset-4 bg-gradient-to-t from-warm-ivory via-transparent to-transparent z-10"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto overflow-hidden">
        <div className="text-center mb-20">
          <h2 className="font-headline-lg text-headline-lg text-primary mb-4 scroll-animate transition-all duration-700 opacity-0 translate-y-10">Intelligence You Can Understand</h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-xl mx-auto scroll-animate transition-all duration-700 opacity-0 translate-y-10">Our models aren't black boxes. They are luminous windows into the logic of nature.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="glass-panel p-8 rounded-[32px] hover:shadow-2xl transition-all duration-500 group border border-white/40 scroll-animate opacity-0 translate-y-10">
            <div className="w-14 h-14 rounded-2xl bg-aurora-blue/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-aurora-blue text-3xl">query_stats</span>
            </div>
            <h3 className="font-headline-md text-headline-md text-primary mb-4">Explainable Predictions</h3>
            <p className="font-body-md text-on-surface-variant leading-relaxed scroll-animate transition-all duration-700 opacity-0 translate-y-10">
              Trace every decision. We provide step-by-step logic trails for every AI output, ensuring transparency in biological analysis.
            </p>
          </div>
          <div className="glass-panel p-8 rounded-[32px] hover:shadow-2xl transition-all duration-500 group border border-white/40 mt-8 md:mt-0 scroll-animate opacity-0 translate-y-10">
            <div className="w-14 h-14 rounded-2xl bg-ocean-teal/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-ocean-teal text-3xl">verified_user</span>
            </div>
            <h3 className="font-headline-md text-headline-md text-primary mb-4">Confidence Insights</h3>
            <p className="font-body-md text-on-surface-variant leading-relaxed scroll-animate transition-all duration-700 opacity-0 translate-y-10">
              Know the certainty. Our confidence scoring uses multi-vector analysis to define the reliability of every prediction.
            </p>
          </div>
          <div className="glass-panel p-8 rounded-[32px] hover:shadow-2xl transition-all duration-500 group border border-white/40 scroll-animate opacity-0 translate-y-10">
            <div className="w-14 h-14 rounded-2xl bg-lavender-mist/40 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-primary text-3xl">compare_arrows</span>
            </div>
            <h3 className="font-headline-md text-headline-md text-primary mb-4">Compare &amp; Discover</h3>
            <p className="font-body-md text-on-surface-variant leading-relaxed scroll-animate transition-all duration-700 opacity-0 translate-y-10">
              Side-by-side analysis of model performance across disparate datasets, revealing hidden patterns in specimen clusters.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-section-gap bg-surface-container-low/50 relative overflow-hidden">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <h2 className="font-headline-lg text-headline-lg text-primary text-center mb-24 scroll-animate transition-all duration-700 opacity-0 translate-y-10">From Measurement to Understanding</h2>
          <div className="relative flex flex-col md:flex-row justify-between items-start gap-12 md:gap-4">
            <div className="hidden md:block absolute top-12 left-20 right-20 h-px bg-gradient-to-r from-aurora-blue/0 via-outline-variant/30 to-aurora-blue/0"></div>
            <div className="flex-1 flex flex-col items-center text-center group relative z-10">
              <div className="w-24 h-24 rounded-full bg-white shadow-xl flex items-center justify-center mb-8 group-hover:ring-4 ring-aurora-blue/20 transition-all">
                <span className="font-label-sm text-headline-md text-aurora-blue">01</span>
              </div>
              <h4 className="font-headline-md text-headline-md text-primary mb-4">Adjust Measurements</h4>
              <p className="font-body-md text-on-surface-variant max-w-[280px] scroll-animate transition-all duration-700 opacity-0 translate-y-10">Input precise biometric data into our fluid analysis interface.</p>
            </div>
            <div className="flex-1 flex flex-col items-center text-center group relative z-10">
              <div className="w-24 h-24 rounded-full bg-white shadow-xl flex items-center justify-center mb-8 group-hover:ring-4 ring-ocean-teal/20 transition-all">
                <span className="font-label-sm text-headline-md text-ocean-teal">02</span>
              </div>
              <h4 className="font-headline-md text-headline-md text-primary mb-4">AI Analysis</h4>
              <p className="font-body-md text-on-surface-variant max-w-[280px] scroll-animate transition-all duration-700 opacity-0 translate-y-10">Our custom KNN engine processes data against verified sample sets.</p>
            </div>
            <div className="flex-1 flex flex-col items-center text-center group relative z-10">
              <div className="w-24 h-24 rounded-full bg-white shadow-xl flex items-center justify-center mb-8 group-hover:ring-4 ring-lavender-mist/50 transition-all">
                <span className="font-label-sm text-headline-md text-primary">03</span>
              </div>
              <h4 className="font-headline-md text-headline-md text-primary mb-4">Understand Result</h4>
              <p className="font-body-md text-on-surface-variant max-w-[280px] scroll-animate transition-all duration-700 opacity-0 translate-y-10">Receive explainable insights with actionable biological conclusions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Preview */}
      <section className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-headline-lg text-headline-lg text-primary mb-4 scroll-animate transition-all duration-700 opacity-0 translate-y-10">See Sylva in Action</h2>
        </div>
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-4 glass-panel p-8 rounded-[32px] border border-white/60 scroll-animate transition-all duration-700 opacity-0 translate-y-10">
            <h4 className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-8">Analysis Studio</h4>
            <div className="space-y-8 mb-12">
              <div>
                <div className="flex justify-between mb-4">
                  <span className="font-body-md text-primary font-medium">Sepal Length</span>
                  <span className="font-label-sm text-aurora-blue">5.1 cm</span>
                </div>
                <input className="w-full h-1 bg-surface-variant rounded-full appearance-none cursor-pointer accent-aurora-blue" type="range" />
              </div>
              <div>
                <div className="flex justify-between mb-4">
                  <span className="font-body-md text-primary font-medium">Petal Width</span>
                  <span className="font-label-sm text-aurora-blue">1.4 cm</span>
                </div>
                <input className="w-full h-1 bg-surface-variant rounded-full appearance-none cursor-pointer accent-aurora-blue" type="range" />
              </div>
            </div>
            <Button variant="full">
              <span className="material-symbols-outlined">auto_awesome</span>
              Run Prediction
            </Button>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-8">
            <div className="grid md:grid-cols-2 gap-8 flex-1">
              <div className="glass-panel p-8 rounded-[32px] flex flex-col justify-between border-t-4 border-t-ocean-teal scroll-animate transition-all duration-700 opacity-0 translate-y-10">
                <div>
                  <span className="px-3 py-1 bg-ocean-teal/10 text-ocean-teal rounded-full font-label-sm text-[10px] uppercase tracking-widest">Active Result</span>
                  <h3 className="font-display-lg text-[48px] text-primary mt-4">Iris Setosa</h3>
                </div>
                <div className="mt-8">
                  <div className="flex items-end justify-between mb-2">
                    <span className="font-body-md text-on-surface-variant">Confidence Level</span>
                    <span className="font-headline-md text-ocean-teal">98.2%</span>
                  </div>
                  <div className="w-full h-3 bg-surface-container rounded-full overflow-hidden">
                    <div className="h-full bg-ocean-teal w-[98.2%] rounded-full shadow-[0_0_12px_rgba(13,148,136,0.3)]"></div>
                  </div>
                </div>
              </div>
              <div className="glass-panel p-8 rounded-[32px] scroll-animate transition-all duration-700 opacity-0 translate-y-10">
                <h5 className="font-headline-md text-body-md font-bold mb-6">Probability Index</h5>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 rounded-xl bg-white/40">
                    <span className="font-body-md">Iris Setosa</span>
                    <span className="font-label-sm font-bold text-ocean-teal">0.982</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-xl hover:bg-white/40 transition-colors">
                    <span className="font-body-md">Iris Versicolor</span>
                    <span className="font-label-sm text-on-surface-variant">0.012</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-xl hover:bg-white/40 transition-colors">
                    <span className="font-body-md">Iris Virginica</span>
                    <span className="font-label-sm text-on-surface-variant">0.006</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="glass-panel p-8 rounded-[32px] bg-gradient-to-br from-white/60 to-lavender-mist/20 scroll-animate transition-all duration-700 opacity-0 translate-y-10">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-on-primary">psychology</span>
                </div>
                <div>
                  <h5 className="font-headline-md text-body-md mb-2">AI Botanical Analyst</h5>
                  <p className="font-body-md text-on-surface-variant leading-relaxed italic scroll-animate transition-all duration-700 opacity-0 translate-y-10">
                    "The classification is primarily driven by the significant ratio of petal width to sepal length, a marker consistent with 94% of the Setosa training cluster. Local density analysis confirms zero overlap with the Versicolor manifold."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Sylva? */}
      <section className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="font-headline-lg text-headline-lg text-primary mb-8 leading-tight scroll-animate transition-all duration-700 opacity-0 translate-y-10">Built for Understanding, Not Just Prediction</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 leading-relaxed scroll-animate transition-all duration-700 opacity-0 translate-y-10">
              Most AI systems operate in silence. Sylva is different. We've built an engine that prioritizes the 'Why' as much as the 'What'. By using custom-weighted K-Nearest Neighbor algorithms, we map unknown specimens into a luminous mathematical space where every relationship is visible.
            </p>
            <div className="flex items-center gap-6">
              <div className="flex -space-x-3">
                <div className="w-12 h-12 rounded-full border-2 border-white bg-surface-dim overflow-hidden">
                  <img className="w-full h-full object-cover" alt="Scientist" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJb0HMv2Rc1VEkwYukNA2txafLc2MkxSt68kBRFeMFRP-XfI_n7uIMFLBrNPfD8C9Fnzqy1nDXXOwKmUcDLbZCjUSEdKQza6QllzQa1nrTnwF9whOdSbev4qel76xoHXJVUyW2-GJd315tMQKVILpE8IimaPKuOAAuanUR43mmNp1DHeYGU3kd0O_RD29Biv4nbY2npW1w-KgYuHLXC1Fp25__P0IMPuzPDODW7zpd7XFQXHI_ZN_FCAuitzkKzptkBGh1Zees75I" />
                </div>
                <div className="w-12 h-12 rounded-full border-2 border-white bg-surface-dim overflow-hidden">
                  <img className="w-full h-full object-cover" alt="Analyst" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9NKcmnQYkp7Rvu0yPgzmVoyiEco8XRL7Ly7TXUKA-WqFVYujiGw2_VOb_mcdetajKUFGbznoDT-m9tlkz8cCm_aTau5X6xHfE1syirvDbP6Ip2c0-dxi_34N3-8tFTrYDvIgFu0WGy2lFF1Sgg0neq6TWVvsKLowMi63U8vfqp9SRhcr7SF1X4yDYEDAaprTysm0c4nbqggQcXfND0wAPlLec0PiLSHt-WxH1OikchANaRz3bVWhScR1lDICOLhX4Ga7ohvWny3g" />
                </div>
                <div className="w-12 h-12 rounded-full border-2 border-white bg-surface-dim overflow-hidden flex items-center justify-center bg-primary text-on-primary font-label-sm">
                  +4
                </div>
              </div>
              <span className="font-body-md text-on-surface-variant">Trusted by global botanical researchers.</span>
            </div>
          </div>
          <div className="grid gap-6">
            <div className="glass-panel p-10 rounded-[32px] border-l-4 border-l-aurora-blue flex justify-between items-center group scroll-animate transition-all duration-700 opacity-0 translate-y-10">
              <div>
                <p className="font-label-sm text-on-surface-variant uppercase tracking-widest mb-2 scroll-animate transition-all duration-700 opacity-0 translate-y-10">Dataset Size</p>
                <h4 className="font-display-lg text-headline-lg text-primary">150 Samples</h4>
              </div>
              <span className="material-symbols-outlined text-4xl text-aurora-blue/20 group-hover:text-aurora-blue transition-colors">database</span>
            </div>
            <div className="glass-panel p-10 rounded-[32px] border-l-4 border-l-ocean-teal flex justify-between items-center group scroll-animate transition-all duration-700 opacity-0 translate-y-10">
              <div>
                <p className="font-label-sm text-on-surface-variant uppercase tracking-widest mb-2 scroll-animate transition-all duration-700 opacity-0 translate-y-10">Classified Variety</p>
                <h4 className="font-display-lg text-headline-lg text-primary">3 Species</h4>
              </div>
              <span className="material-symbols-outlined text-4xl text-ocean-teal/20 group-hover:text-ocean-teal transition-colors">category</span>
            </div>
            <div className="glass-panel p-10 rounded-[32px] border-l-4 border-l-primary flex justify-between items-center group scroll-animate transition-all duration-700 opacity-0 translate-y-10">
              <div>
                <p className="font-label-sm text-on-surface-variant uppercase tracking-widest mb-2 scroll-animate transition-all duration-700 opacity-0 translate-y-10">Core Algorithm</p>
                <h4 className="font-display-lg text-headline-lg text-primary">Custom KNN</h4>
              </div>
              <span className="material-symbols-outlined text-4xl text-primary/20 group-hover:text-primary transition-colors">hub</span>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-section-gap px-margin-mobile md:px-margin-desktop">
        <div
          className="max-w-container-max mx-auto relative group rounded-[64px] shadow-2xl overflow-hidden cta-gradient"
        >
          <div className="py-24 px-8 md:px-20 text-center flex flex-col items-center">
            <h2 className="font-display-lg text-headline-lg md:text-[56px] text-on-primary mb-8 max-w-2xl leading-tight scroll-animate transition-all duration-700 opacity-0 translate-y-10">Ready to Explore the Luminous World of AI?</h2>
            <Button variant="white" className="mb-16">Launch Analysis Studio</Button>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="px-5 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md flex items-center gap-2">
                <span className="material-symbols-outlined text-on-primary text-lg">verified</span>
                <span className="text-on-primary font-body-md">Explainable AI</span>
              </div>
              <div className="px-5 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md flex items-center gap-2">
                <span className="material-symbols-outlined text-on-primary text-lg">shield</span>
                <span className="text-on-primary font-body-md">Client-side Privacy</span>
              </div>
              <div className="px-5 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md flex items-center gap-2">
                <span className="material-symbols-outlined text-on-primary text-lg">settings_suggest</span>
                <span className="text-on-primary font-body-md">Custom KNN Engine</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageContainer>
  );
};

export default Landing;
