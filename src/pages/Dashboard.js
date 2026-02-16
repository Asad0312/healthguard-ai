import React from 'react';
import './Dashboard.css';

const Dashboard = () => {
  // Temporary placeholder data
  const healthStats = [
    { name: 'Health Score', value: '78/100', trend: 'up' },
    { name: 'Active Alerts', value: '3', trend: 'neutral' },
    { name: 'Documents', value: '12', trend: 'up' },
    { name: 'Medications', value: '2', trend: 'stable' }
  ];

  return (
    <div className="dashboard">
      <h1>Health Dashboard</h1>
      
      <div className="stats-grid">
        {healthStats.map((stat, index) => (
          <div key={index} className="stat-card">
            <h3>{stat.name}</h3>
            <div className="stat-value">{stat.value}</div>
            <div className={`stat-trend ${stat.trend}`}>
              {stat.trend === 'up' ? '↗ Improving' : 
               stat.trend === 'down' ? '↘ Needs Attention' : '→ Stable'}
            </div>
          </div>
        ))}
      </div>
      
      <div className="dashboard-content">
        <div className="chart-placeholder">
          <h3>Health Trends</h3>
          <p>Charts will appear here after uploading documents</p>
        </div>
        
        <div className="recent-alerts">
          <h3>Recent Alerts</h3>
          <div className="alert">
            <p className="alert-warning">⚠️ LDL cholesterol increased by 20%</p>
            <small>Recommended: Consult doctor about dietary changes</small>
          </div>
          <div className="alert">
            <p className="alert-info">ℹ️ Annual physical due in 30 days</p>
            <small>Schedule your checkup</small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;