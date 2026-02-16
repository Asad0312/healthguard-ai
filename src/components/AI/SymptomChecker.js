// components/AI/SymptomChecker.js
import React, { useState } from 'react';
import './SymptomChecker.css';

const SymptomChecker = () => {
  const [symptoms, setSymptoms] = useState([]);
  const [aiResponse, setAiResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const commonSymptoms = [
    'Headache', 'Fever', 'Cough', 'Fatigue', 'Nausea',
    'Chest Pain', 'Shortness of Breath', 'Dizziness'
  ];

  const checkSymptoms = async () => {
    setLoading(true);
    // Simulate AI analysis
    setTimeout(() => {
      setAiResponse({
        possibleConditions: [
          { name: 'Common Cold', confidence: '75%' },
          { name: 'Flu', confidence: '60%' },
          { name: 'COVID-19', confidence: '40%' }
        ],
        recommendations: [
          'Rest and hydration',
          'Consult doctor if symptoms persist',
          'Monitor temperature regularly'
        ],
        urgency: 'Non-emergency'
      });
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="symptom-checker">
      <h3>AI Symptom Checker</h3>
      <div className="symptoms-selection">
        <h4>Select Symptoms:</h4>
        <div className="symptom-tags">
          {commonSymptoms.map(symptom => (
            <button
              key={symptom}
              className={`symptom-tag ${symptoms.includes(symptom) ? 'selected' : ''}`}
              onClick={() => {
                if (symptoms.includes(symptom)) {
                  setSymptoms(symptoms.filter(s => s !== symptom));
                } else {
                  setSymptoms([...symptoms, symptom]);
                }
              }}
            >
              {symptom}
            </button>
          ))}
        </div>
      </div>
      
      <button 
        className="analyze-btn"
        onClick={checkSymptoms}
        disabled={symptoms.length === 0 || loading}
      >
        {loading ? 'Analyzing...' : 'Analyze with AI'}
      </button>
      
      {aiResponse && (
        <div className="ai-response">
          <h4>AI Analysis Results:</h4>
          <div className="urgency-level">
            <span className={`urgency ${aiResponse.urgency.toLowerCase()}`}>
              {aiResponse.urgency}
            </span>
          </div>
          <div className="conditions-list">
            <h5>Possible Conditions:</h5>
            {aiResponse.possibleConditions.map(cond => (
              <div key={cond.name} className="condition">
                <span>{cond.name}</span>
                <span className="confidence">{cond.confidence}</span>
              </div>
            ))}
          </div>
          <div className="recommendations">
            <h5>Recommendations:</h5>
            <ul>
              {aiResponse.recommendations.map((rec, idx) => (
                <li key={idx}>{rec}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};