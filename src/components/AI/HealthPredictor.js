// components/AI/HealthPredictor.js
import React, { useState } from 'react';
import './HealthPredictor.css';

const HealthPredictor = () => {
  const [predictions, setPredictions] = useState([
    {
      id: 1,
      condition: 'Diabetes Risk',
      riskLevel: 'Medium',
      probability: '35%',
      timeline: 'Next 5 years',
      recommendations: ['Maintain healthy weight', 'Exercise regularly', 'Monitor blood sugar']
    },
    {
      id: 2,
      condition: 'Heart Disease',
      riskLevel: 'Low',
      probability: '15%',
      timeline: 'Next 10 years',
      recommendations: ['Reduce sodium intake', 'Regular cardio', 'Monitor BP']
    }
  ]);

  return (
    <div className="health-predictor">
      <h3>AI Health Predictions</h3>
      <div className="predictions-grid">
        {predictions.map(pred => (
          <div key={pred.id} className="prediction-card">
            <div className="prediction-header">
              <h4>{pred.condition}</h4>
              <span className={`risk-badge ${pred.riskLevel.toLowerCase()}`}>
                {pred.riskLevel} Risk
              </span>
            </div>
            <div className="prediction-probability">
              <div className="probability-circle">
                {pred.probability}
              </div>
              <span className="timeline">{pred.timeline}</span>
            </div>
            <div className="recommendations">
              <h5>Preventive Actions:</h5>
              <ul>
                {pred.recommendations.map((rec, idx) => (
                  <li key={idx}>✓ {rec}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};