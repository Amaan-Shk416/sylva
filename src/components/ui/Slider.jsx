import React from 'react';

const Slider = ({ label, value, min, max, step = '0.1', color = 'primary', onChange, ...props }) => {
  return (
    <div className="space-y-3">
      <div className="flex justify-between items-end">
        <label className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">{label}</label>
        <span className="font-label-sm text-label-sm text-primary font-bold">{value}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        defaultValue={value}
        onChange={onChange}
        className={`w-full h-1 bg-surface-variant rounded-full appearance-none ${
          color === 'primary' ? 'accent-primary' : 'accent-aurora-blue'
        }`}
        {...props}
      />
    </div>
  );
};

export default Slider;
