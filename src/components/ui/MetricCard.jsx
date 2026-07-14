import React from 'react';
import Card from './Card';

const MetricCard = ({ title, value, description, footer }) => {
  return (
    <Card variant="glass" className="p-6 rounded-xl ambient-shadow">
      <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest block mb-2">{title}</span>
      <div className="text-display-lg font-bold text-primary mb-2">{value}</div>
      <p className="text-body-md text-on-surface-variant mb-4">{description}</p>
      {footer && <span className="text-label-sm text-secondary">{footer}</span>}
    </Card>
  );
};

export default MetricCard;
