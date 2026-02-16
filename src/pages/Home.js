import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <div className="hero">
        <h1>Welcome to HealthGuard AI</h1>
        <p>Your intelligent health companion for proactive health management</p>
        <div className="cta-buttons">
          <button className="primary-btn">Get Started</button>
          <button className="secondary-btn">Learn More</button>
        </div>
      </div>
      
      <div className="features">
        <div className="feature-card">
          <h3>📊 Health Dashboard</h3>
          <p>Track your health metrics with beautiful visualizations</p>
        </div>
        <div className="feature-card">
          <h3>🔍 AI Analysis</h3>
          <p>Get intelligent insights from your medical documents</p>
        </div>
        <div className="feature-card">
          <h3>⚠️ Smart Alerts</h3>
          <p>Receive timely alerts about potential health risks</p>
        </div>
      </div>
    </div>
  );
};

export default Home;