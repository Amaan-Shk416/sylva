import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

const PageContainer = ({ children }) => {
  return (
    <div className="bg-warm-ivory text-on-background selection:bg-aurora-blue/20 font-body-md overflow-x-hidden min-h-screen flex flex-col">
      {/* Aurora Background Glows */}
      <div className="fixed inset-0 overflow-hidden -z-10">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-aurora-blue aurora-glow"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-lavender-mist aurora-glow"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-ocean-teal/10 aurora-glow"></div>
      </div>
      
      <Navbar />
      
      <main className="flex-1">
        {children}
      </main>

      <Footer />
    </div>
  );
};

export default PageContainer;
