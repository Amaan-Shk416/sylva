import React from 'react';

const Badge = ({ children, color = 'primary', className = '', ...props }) => {
  const baseClasses = "font-label-sm text-label-sm px-3 py-1 rounded-full uppercase tracking-widest inline-block";
  
  const colorMap = {
    primary: "bg-primary/10 text-primary",
    secondary: "bg-secondary/10 text-secondary",
    aurora: "bg-aurora-blue/10 text-aurora-blue",
    ocean: "bg-ocean-teal/10 text-ocean-teal",
    lavender: "bg-lavender-mist/40 text-primary",
  };

  const colorClass = colorMap[color] || colorMap.primary;

  return (
    <span className={`${baseClasses} ${colorClass} ${className}`} {...props}>
      {children}
    </span>
  );
};

export default Badge;
