import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ModelProvider } from './context/ModelContext';

import Landing from './pages/Landing';
import Analysis from './pages/Analysis';
import Compare from './pages/Compare';
import Insights from './pages/Insights';

function App() {
  return (
    <ModelProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/analysis" element={<Analysis />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/insights" element={<Insights />} />
        </Routes>
      </Router>
    </ModelProvider>
  );
}

export default App;
