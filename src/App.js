import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navigation from './components/Navigation/Navigation';
import './styles/App.css';

// Only import existing components
const Home = lazy(() => import('./pages/Home'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const UploadDocuments = lazy(() => import('./pages/UploadDocuments'));

// Create simple fallback
const LoadingFallback = () => (
  <div style={{ 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    height: '100vh' 
  }}>
    <div>Loading HealthGuard AI...</div>
  </div>
);

function App() {
  return (
    <Router>
      <div className="app">
        <Navigation />
        <Suspense fallback={<LoadingFallback />}>
          <div className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/upload" element={<UploadDocuments />} />
              {/* Temporarily redirect other routes to Dashboard */}
              <Route path="/insights" element={<Dashboard />} />
              <Route path="/medications" element={<Dashboard />} />
              <Route path="/appointments" element={<Dashboard />} />
            </Routes>
          </div>
        </Suspense>
        <Toaster position="top-right" />
      </div>
    </Router>
  );
}

export default App;