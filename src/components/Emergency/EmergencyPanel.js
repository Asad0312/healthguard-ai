// components/Emergency/EmergencyPanel.js
import React, { useState } from 'react';
import './EmergencyPanel.css';

const EmergencyPanel = () => {
  const [emergencyContacts, setEmergencyContacts] = useState([
    { name: 'Dr. Sarah Miller', relation: 'Cardiologist', phone: '+1 (555) 123-4567' },
    { name: 'Emergency Services', relation: '911', phone: '911' },
    { name: 'John Doe', relation: 'Emergency Contact', phone: '+1 (555) 987-6543' }
  ]);

  const [medicalInfo, setMedicalInfo] = useState({
    bloodType: 'O+',
    allergies: 'Penicillin, Peanuts',
    conditions: 'Hypertension, Pre-diabetes',
    medications: 'Atorvastatin, Lisinopril'
  });

  const triggerEmergency = (type) => {
    const confirmation = window.confirm(
      `Are you sure you want to trigger ${type}? This will alert your emergency contacts.`
    );
    
    if (confirmation) {
      // Simulate emergency alert
      alert(`${type} alert sent to your emergency contacts!`);
    }
  };

  return (
    <div className="emergency-panel">
      <div className="emergency-header">
        <h3>🆘 Emergency Features</h3>
        <p className="warning">For emergency use only</p>
      </div>

      <div className="emergency-buttons">
        <button 
          className="emergency-btn critical"
          onClick={() => triggerEmergency('Critical Emergency')}
        >
          🚨 Critical Emergency
        </button>
        <button 
          className="emergency-btn urgent"
          onClick={() => triggerEmergency('Medical Emergency')}
        >
          🏥 Medical Emergency
        </button>
        <button 
          className="emergency-btn help"
          onClick={() => triggerEmergency('Request Help')}
        >
          📞 Request Help
        </button>
      </div>

      <div className="medical-id-card">
        <h4>Digital Medical ID</h4>
        <div className="id-content">
          <div className="id-section">
            <label>Blood Type:</label>
            <span className="blood-type">{medicalInfo.bloodType}</span>
          </div>
          <div className="id-section">
            <label>Allergies:</label>
            <span>{medicalInfo.allergies}</span>
          </div>
          <div className="id-section">
            <label>Conditions:</label>
            <span>{medicalInfo.conditions}</span>
          </div>
          <div className="id-section">
            <label>Medications:</label>
            <span>{medicalInfo.medications}</span>
          </div>
        </div>
        <button className="share-id-btn">
          📱 Share Medical ID
        </button>
      </div>

      <div className="emergency-contacts">
        <h4>Emergency Contacts</h4>
        {emergencyContacts.map(contact => (
          <div key={contact.name} className="contact-card">
            <div className="contact-info">
              <h5>{contact.name}</h5>
              <p>{contact.relation}</p>
            </div>
            <div className="contact-actions">
              <a href={`tel:${contact.phone}`} className="call-btn">
                📞 Call
              </a>
              <button className="sms-btn">
                💬 SMS
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="emergency-info">
        <h4>Nearby Emergency Services</h4>
        <div className="services-list">
          <div className="service">
            <span className="service-name">Nearest Hospital</span>
            <span className="service-distance">1.2 miles</span>
            <button className="directions-btn">📍 Directions</button>
          </div>
          <div className="service">
            <span className="service-name">24/7 Pharmacy</span>
            <span className="service-distance">0.5 miles</span>
            <button className="directions-btn">📍 Directions</button>
          </div>
        </div>
      </div>
    </div>
  );
};