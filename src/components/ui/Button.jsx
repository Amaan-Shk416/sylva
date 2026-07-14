import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseClasses = "px-10 py-4 rounded-2xl font-headline-md text-body-md transition-all";
  
  const variants = {
    primary: "bg-primary text-on-primary shadow-xl shadow-primary/20 hover:shadow-primary/30",
    secondary: "glass-panel text-primary border-outline-variant/30 hover:bg-white/60",
    white: "bg-white text-primary hover:scale-105 active:scale-95 shadow-xl shadow-white/10",
    full: "w-full bg-primary text-on-primary hover:bg-primary/90 active:scale-95 flex items-center justify-center gap-2"
  };

  const variantClass = variants[variant] || variants.primary;

  return (
    <button className={`${baseClasses} ${variantClass} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default Button;
