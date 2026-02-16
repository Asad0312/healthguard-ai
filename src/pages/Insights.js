import React from 'react';
import './Insights.css';

const Insights = () => {
  const insights = [
    {
      id: 1,
      title: 'Heart Health Trend',
      description: 'Your cholesterol levels have improved by 15% over the last 3 months',
      type: 'positive',
      icon: '❤️',
      date: '2024-04-15'
    },
    {
      id: 2,
      title: 'Sleep Pattern Alert',
      description: 'Average sleep duration decreased by 1.5 hours this week',
      type: 'warning',
      icon: '😴',
      date: '2024-04-14'
    },
    {
      id: 3,
      title: 'Medication Effectiveness',
      description: 'Blood pressure medication showing optimal results',
      type: 'positive',
      icon: '💊',
      date: '2024-04-13'
    },
    {
      id: 4,
      title: 'Activity Level',
      description: 'Daily step count increased by 25% compared to last month',
      type: 'positive',
      icon: '🚶',
      date: '2024-04-12'
    }
  ];

  return (
    <div className="insights-container">
      <div className="insights-header">
        <h1>AI Health Insights</h1>
        <p>Personalized health analysis and recommendations</p>
      </div>

      <div className="insights-grid">
        {insights.map(insight => (
          <div key={insight.id} className={`insight-card ${insight.type}`}>
            <div className="insight-icon">{insight.icon}</div>
            <div className="insight-content">
              <h3>{insight.title}</h3>
              <p>{insight.description}</p>
              <span className="insight-date">{insight.date}</span>
            </div>
            <div className="insight-action">
              <button>View Details</button>
            </div>
          </div>
        ))}
      </div>

      <div className="ai-recommendations">
        <h2>AI Recommendations</h2>
        <div className="recommendation-card">
          <h3>💪 Exercise Plan</h3>
          <p>Based on your activity data, we recommend adding 15 minutes of cardio daily</p>
          <button className="primary-btn">View Plan</button>
        </div>
        <div className="recommendation-card">
          <h3>🥗 Diet Suggestions</h3>
          <p>Include more fiber-rich foods to help manage cholesterol levels</p>
          <button className="primary-btn">View Recipes</button>
        </div>
      </div>
    </div>
  );
};

export default Insights;