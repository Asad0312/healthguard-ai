// components/Alerts/AlertsPanel.js
import React from 'react';
import './AlertsPanel.css';

const AlertsPanel = ({ alerts }) => {
  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'high': return '#FF6B6B';
      case 'medium': return '#FFD166';
      case 'low': return '#06D6A0';
      default: return '#118AB2';
    }
  };

  return (
    <div className="alerts-panel">
      <h2>Health Alerts</h2>
      {alerts.length === 0 ? (
        <div className="no-alerts">
          <p>No alerts at this time. Great job maintaining your health! 🎉</p>
        </div>
      ) : (
        <div className="alerts-list">
          {alerts.map(alert => (
            <div 
              key={alert.id} 
              className="alert-item"
              style={{ borderLeft: `4px solid ${getPriorityColor(alert.priority)}` }}
            >
              <div className="alert-header">
                <span className="alert-priority" style={{ 
                  backgroundColor: getPriorityColor(alert.priority) 
                }}>
                  {alert.priority.toUpperCase()}
                </span>
                <span className="alert-date">{alert.date}</span>
              </div>
              <p className="alert-message">{alert.message}</p>
              <div className="alert-actions">
                <button className="action-button primary">View Details</button>
                <button className="action-button secondary">Share with Doctor</button>
                <button className="action-button tertiary">Dismiss</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AlertsPanel;