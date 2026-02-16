// components/Wearable/WearableIntegration.js
import React, { useState, useEffect } from 'react';
import './WearableIntegration.css';

const WearableIntegration = () => {
  const [wearableData, setWearableData] = useState({
    steps: 8456,
    heartRate: 72,
    sleepHours: 7.5,
    calories: 2350,
    lastSync: '2 minutes ago'
  });

  const [connectedDevices, setConnectedDevices] = useState([
    { name: 'Apple Watch', type: 'watch', connected: true },
    { name: 'Fitbit Charge 5', type: 'fitness', connected: true },
    { name: 'Google Fit', type: 'app', connected: false }
  ]);

  const syncDevices = () => {
    // Simulate syncing
    setWearableData(prev => ({
      ...prev,
      lastSync: 'Just now'
    }));
  };

  return (
    <div className="wearable-integration">
      <div className="wearable-header">
        <h3>Wearable Integration</h3>
        <button className="sync-btn" onClick={syncDevices}>
          🔄 Sync Now
        </button>
      </div>
      
      <div className="devices-list">
        <h4>Connected Devices:</h4>
        {connectedDevices.map(device => (
          <div key={device.name} className="device-card">
            <div className="device-info">
              <div className={`device-icon ${device.type}`}>
                {device.type === 'watch' ? '⌚' : device.type === 'fitness' ? '🏃' : '📱'}
              </div>
              <div>
                <h5>{device.name}</h5>
                <span className={`connection-status ${device.connected ? 'connected' : 'disconnected'}`}>
                  {device.connected ? 'Connected' : 'Disconnected'}
                </span>
              </div>
            </div>
            <button className={device.connected ? 'disconnect-btn' : 'connect-btn'}>
              {device.connected ? 'Disconnect' : 'Connect'}
            </button>
          </div>
        ))}
      </div>
      
      <div className="real-time-metrics">
        <h4>Real-time Health Metrics:</h4>
        <div className="metrics-grid">
          <div className="metric-card">
            <div className="metric-icon">👣</div>
            <div className="metric-value">{wearableData.steps.toLocaleString()}</div>
            <div className="metric-label">Steps Today</div>
          </div>
          <div className="metric-card">
            <div className="metric-icon">❤️</div>
            <div className="metric-value">{wearableData.heartRate}</div>
            <div className="metric-label">Heart Rate (BPM)</div>
          </div>
          <div className="metric-card">
            <div className="metric-icon">😴</div>
            <div className="metric-value">{wearableData.sleepHours}h</div>
            <div className="metric-label">Sleep Last Night</div>
          </div>
          <div className="metric-card">
            <div className="metric-icon">🔥</div>
            <div className="metric-value">{wearableData.calories}</div>
            <div className="metric-label">Calories Burned</div>
          </div>
        </div>
      </div>
      
      <div className="data-visualization">
        <h4>Activity Trends (Last 7 Days):</h4>
        <div className="trend-chart">
          {/* Chart.js integration here */}
          <div className="chart-placeholder">
            <p>Activity visualization chart</p>
          </div>
        </div>
      </div>
    </div>
  );
};