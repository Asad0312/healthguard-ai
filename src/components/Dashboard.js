// pages/Dashboard.js
import React, { useState } from 'react';
import HealthMetricsChart from '../components/Charts/HealthMetricsChart';
import AlertsPanel from '../components/Alerts/AlertsPanel';
import QuickStats from '../components/Dashboard/QuickStats';
import './Dashboard.css';

const Dashboard = () => {
  const [healthData, setHealthData] = useState({
    cholesterol: [
      { date: 'Jan', ldl: 120, hdl: 45 },
      { date: 'Feb', ldl: 125, hdl: 46 },
      { date: 'Mar', ldl: 130, hdl: 44 },
      { date: 'Apr', ldl: 135, hdl: 43 },
    ],
    bloodPressure: [
      { date: 'Jan', systolic: 120, diastolic: 80 },
      { date: 'Feb', systolic: 122, diastolic: 82 },
      { date: 'Mar', systolic: 125, diastolic: 83 },
      { date: 'Apr', systolic: 128, diastolic: 84 },
    ]
  });

  const alerts = [
    {
      id: 1,
      type: 'warning',
      message: 'Your LDL cholesterol has increased by 20% in 6 months',
      date: '2024-04-15',
      priority: 'high'
    },
    {
      id: 2,
      type: 'info',
      message: 'Schedule your annual physical exam',
      date: '2024-04-10',
      priority: 'medium'
    }
  ];

  return (
    <div className="dashboard">
      <h1>Health Dashboard</h1>
      
      <QuickStats />
      
      <div className="charts-grid">
        <HealthMetricsChart 
          title="Cholesterol Trends"
          data={healthData.cholesterol}
          metrics={['ldl', 'hdl']}
        />
        
        <HealthMetricsChart 
          title="Blood Pressure"
          data={healthData.bloodPressure}
          metrics={['systolic', 'diastolic']}
        />
      </div>
      
      <AlertsPanel alerts={alerts} />
    </div>
  );
};

export default Dashboard;