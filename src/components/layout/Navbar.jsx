import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  const getLinkClass = (path) => {
    const baseClass = "font-body-md transition-colors ";
    if (location.pathname === path) {
      return baseClass + "text-primary font-medium border-b border-aurora-blue pb-1";
    }
    return baseClass + "text-on-surface-variant/70 hover:text-primary";
  };

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[calc(100%-40px)] max-w-container-max z-50 flex justify-between items-center px-8 py-3 rounded-full bg-surface-container-lowest/60 backdrop-blur-xl border border-surface-variant/20 shadow-sm">
      <div className="flex-1 flex justify-start">
        <Link to="/" className="font-headline-md text-headline-md font-bold tracking-tighter text-primary">
          Sylva
        </Link>
      </div>
      <div className="hidden md:flex items-center gap-8">
        <Link to="/" className={getLinkClass('/')}>Home</Link>
        <Link to="/analysis" className={getLinkClass('/analysis')}>Analysis Studio</Link>
        <Link to="/compare" className={getLinkClass('/compare')}>Compare Studio</Link>
        <Link to="/insights" className={getLinkClass('/insights')}>Model Insights</Link>
      </div>
      <div className="flex-1 flex justify-end">
        {/* Placeholder for symmetry to ensure true centering of the middle div */}
      </div>
    </nav>
  );
};

export default Navbar;
