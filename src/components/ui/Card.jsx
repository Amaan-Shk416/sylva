import React from 'react';

const Card = ({ children, className = '', variant = 'glass', ...props }) => {
  const hasPadding = className.split(' ').some(c => c.startsWith('p-') || c.startsWith('px-') || c.startsWith('py-'));
  const hasRadius = className.split(' ').some(c => c.startsWith('rounded-'));
  
  const baseClasses = `${hasRadius ? '' : 'rounded-[24px]'} ${hasPadding ? '' : 'p-8'}`.trim();
  
  const variants = {
    glass: "glass-card",
    panel: "glass-panel",
    solid: "bg-surface-bright border border-outline-variant/10 shadow-sm",
    glow: "bg-surface-container-lowest/90 backdrop-blur-xl border border-outline-variant/20 shadow-[0_8px_30px_rgb(0,0,0,0.04)]",
  };

  const variantClass = variants[variant] || variants.glass;

  return (
    <div className={`${baseClasses} ${variantClass} ${className}`.trim()} {...props}>
      {children}
    </div>
  );
};

export default Card;
