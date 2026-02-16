// components/Family/FamilySharing.js
import React, { useState } from 'react';
import './FamilySharing.css';

const FamilySharing = () => {
  const [familyMembers, setFamilyMembers] = useState([
    { id: 1, name: 'Sarah Johnson', relation: 'Spouse', access: 'Full', status: 'Active' },
    { id: 2, name: 'Mike Johnson', relation: 'Son', access: 'Limited', status: 'Active' },
    { id: 3, name: 'Dr. Lisa Park', relation: 'Primary Care', access: 'Medical Only', status: 'Pending' }
  ]);

  const [caregiverMode, setCaregiverMode] = useState(false);

  const addMember = () => {
    const newMember = {
      id: Date.now(),
      name: 'New Member',
      relation: 'Family',
      access: 'Limited',
      status: 'Pending'
    };
    setFamilyMembers([...familyMembers, newMember]);
  };

  const removeMember = (id) => {
    setFamilyMembers(familyMembers.filter(member => member.id !== id));
  };

  const updateAccess = (id, newAccess) => {
    setFamilyMembers(familyMembers.map(member =>
      member.id === id ? { ...member, access: newAccess } : member
    ));
  };

  return (
    <div className="family-sharing">
      <div className="family-header">
        <h3>👨‍👩‍👧‍👦 Family Sharing</h3>
        <label className="caregiver-toggle">
          <span>Caregiver Mode</span>
          <input 
            type="checkbox" 
            checked={caregiverMode}
            onChange={() => setCaregiverMode(!caregiverMode)}
          />
          <span className="toggle-slider"></span>
        </label>
      </div>

      {caregiverMode && (
        <div className="caregiver-dashboard">
          <h4>Caregiver Dashboard</h4>
          <div className="caregiver-stats">
            <div className="caregiver-stat">
              <span className="stat-value">4</span>
              <span className="stat-label">Patients</span>
            </div>
            <div className="caregiver-stat">
              <span className="stat-value">12</span>
              <span className="stat-label">Medications</span>
            </div>
            <div className="caregiver-stat">
              <span className="stat-value">3</span>
              <span className="stat-label">Appointments</span>
            </div>
          </div>
        </div>
      )}

      <div className="family-members">
        <div className="members-header">
          <h4>Family Members ({familyMembers.length})</h4>
          <button className="add-member-btn" onClick={addMember}>
            + Add Member
          </button>
        </div>

        {familyMembers.map(member => (
          <div key={member.id} className="member-card">
            <div className="member-avatar">
              {member.name.charAt(0)}
            </div>
            <div className="member-info">
              <h5>{member.name}</h5>
              <p>{member.relation}</p>
              <span className={`status ${member.status.toLowerCase()}`}>
                {member.status}
              </span>
            </div>
            <div className="member-access">
              <select 
                value={member.access}
                onChange={(e) => updateAccess(member.id, e.target.value)}
              >
                <option value="Full">Full Access</option>
                <option value="Limited">Limited</option>
                <option value="Medical Only">Medical Only</option>
                <option value="View Only">View Only</option>
              </select>
            </div>
            <div className="member-actions">
              <button className="message-btn">💬</button>
              <button 
                className="remove-btn"
                onClick={() => removeMember(member.id)}
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="shared-health-data">
        <h4>Shared Health Metrics</h4>
        <div className="metrics-table">
          <table>
            <thead>
              <tr>
                <th>Metric</th>
                <th>Your Value</th>
                <th>Family Average</th>
                <th>Trend</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Steps (Daily)</td>
                <td>8,456</td>
                <td>7,890</td>
                <td className="trend-up">↗ Above Avg</td>
              </tr>
              <tr>
                <td>Sleep (Hours)</td>
                <td>7.5</td>
                <td>6.8</td>
                <td className="trend-up">↗ Above Avg</td>
              </tr>
              <tr>
                <td>Heart Rate</td>
                <td>72 BPM</td>
                <td>75 BPM</td>
                <td className="trend-down">↘ Below Avg</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};