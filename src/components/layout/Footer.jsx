import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="pt-section-gap pb-20 bg-background border-t border-outline-variant/10">
      <div className="max-w-container-max mx-auto px-margin-desktop flex flex-col md:flex-row justify-between items-start gap-12">
        <div className="max-w-xs">
          <div className="font-headline-md text-headline-md font-bold text-primary mb-4">Sylva</div>
          <p className="font-body-md text-on-surface-variant/70 leading-relaxed">
            Advancing the frontier of biological intelligence through luminous, explainable AI models.
          </p>
        </div>
        <div className="flex flex-wrap gap-16">
          <div>
            <h5 className="font-label-sm text-primary uppercase tracking-widest mb-6">Platform</h5>
            <ul className="space-y-4">
              <li><Link to="/analysis" className="text-on-surface-variant hover:text-aurora-blue transition-colors">Analysis Studio</Link></li>
              <li><Link to="/compare" className="text-on-surface-variant hover:text-aurora-blue transition-colors">Compare Tool</Link></li>
              <li><Link to="/insights" className="text-on-surface-variant hover:text-aurora-blue transition-colors">Model Insights</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="font-label-sm text-primary uppercase tracking-widest mb-6">Ethical Framework</h5>
            <ul className="space-y-4">
              <li><a href="#" className="text-on-surface-variant hover:text-aurora-blue transition-colors">Explainability</a></li>
              <li><a href="#" className="text-on-surface-variant hover:text-aurora-blue transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-on-surface-variant hover:text-aurora-blue transition-colors">Security</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-label-sm text-primary uppercase tracking-widest mb-6">Resources</h5>
            <ul className="space-y-4">
              <li><a href="#" className="text-on-surface-variant hover:text-aurora-blue transition-colors">Documentation</a></li>
              <li><a href="#" className="text-on-surface-variant hover:text-aurora-blue transition-colors">API Reference</a></li>
              <li><a href="#" className="text-on-surface-variant hover:text-aurora-blue transition-colors">Community</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="max-w-container-max mx-auto px-margin-desktop mt-20 pt-8 border-t border-outline-variant/10 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-body-md text-on-surface-variant/60">© 2024 Sylva AI. Luminous Intelligence.</p>
        <div className="flex gap-8">
          <a href="#" className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors">brand_family</a>
          <a href="#" className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors">share</a>
          <a href="#" className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors">language</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
