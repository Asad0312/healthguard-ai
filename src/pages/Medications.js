import React, { useState } from 'react';

const Medications = () => {
  const [medications, setMedications] = useState([
    {
      id: 1,
      name: 'Atorvastatin',
      dosage: '20mg',
      frequency: 'Once daily',
      time: 'After dinner',
      nextDose: 'Today, 8:00 PM',
      taken: false
    },
    {
      id: 2,
      name: 'Lisinopril',
      dosage: '10mg',
      frequency: 'Twice daily',
      time: 'Morning & Evening',
      nextDose: 'Today, 9:00 AM',
      taken: true
    }
  ]);

  const markAsTaken = (id) => {
    setMedications(medications.map(med => 
      med.id === id ? { ...med, taken: true, nextDose: 'Taken ✓' } : med
    ));
  };

  const addMedication = () => {
    const newMed = {
      id: medications.length + 1,
      name: 'New Medication',
      dosage: '10mg',
      frequency: 'Once daily',
      time: 'Morning',
      nextDose: 'Tomorrow',
      taken: false
    };
    setMedications([...medications, newMed]);
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>💊 Medication Tracker</h1>
        <button style={styles.addButton} onClick={addMedication}>
          + Add Medication
        </button>
      </div>

      <div style={styles.stats}>
        <div style={styles.statCard}>
          <div style={styles.statNumber}>{medications.length}</div>
          <div style={styles.statLabel}>Total Medications</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statNumber}>
            {medications.filter(m => m.taken).length}/{medications.length}
          </div>
          <div style={styles.statLabel}>Taken Today</div>
        </div>
        <div style={styles.statCard}>
          <div style={styles.statNumber}>
            {medications.filter(m => !m.taken && m.nextDose.includes('Today')).length}
          </div>
          <div style={styles.statLabel}>Pending</div>
        </div>
      </div>

      <div style={styles.medicationsList}>
        <h2 style={styles.sectionTitle}>Today's Medications</h2>
        
        {medications.map(med => (
          <div key={med.id} style={{...styles.medicationCard, ...(med.taken && styles.takenCard)}}>
            <div style={styles.medIcon}>💊</div>
            
            <div style={styles.medInfo}>
              <h3 style={styles.medName}>{med.name}</h3>
              <div style={styles.medDetails}>
                <span style={styles.detail}>Dosage: {med.dosage}</span>
                <span style={styles.detail}>Frequency: {med.frequency}</span>
                <span style={styles.detail}>Time: {med.time}</span>
              </div>
            </div>
            
            <div style={styles.medStatus}>
              <div style={styles.nextDose}>{med.nextDose}</div>
              {!med.taken && med.nextDose.includes('Today') && (
                <button 
                  style={styles.takeButton}
                  onClick={() => markAsTaken(med.id)}
                >
                  Mark as Taken
                </button>
              )}
              {med.taken && (
                <div style={styles.takenBadge}>✓ Taken</div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div style={styles.reminderSection}>
        <h2 style={styles.sectionTitle}>Set Reminders</h2>
        <div style={styles.reminderCard}>
          <div style={styles.reminderItem}>
            <span style={styles.reminderTime}>⏰ 8:00 AM</span>
            <span style={styles.reminderMed}>Morning Medications</span>
            <button style={styles.toggleButton}>🔔</button>
          </div>
          <div style={styles.reminderItem}>
            <span style={styles.reminderTime}>⏰ 8:00 PM</span>
            <span style={styles.reminderMed}>Evening Medications</span>
            <button style={styles.toggleButton}>🔕</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '2rem'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
    flexWrap: 'wrap',
    gap: '1rem'
  },
  title: {
    fontSize: '2.5rem',
    background: 'linear-gradient(45deg, #667eea, #764ba2)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    margin: 0
  },
  addButton: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    padding: '0.8rem 1.5rem',
    borderRadius: '8px',
    fontSize: '1rem',
    cursor: 'pointer',
    fontWeight: '500'
  },
  stats: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1.5rem',
    marginBottom: '3rem'
  },
  statCard: {
    background: 'white',
    padding: '1.5rem',
    borderRadius: '12px',
    textAlign: 'center',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
  },
  statNumber: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    color: '#667eea',
    marginBottom: '0.5rem'
  },
  statLabel: {
    color: '#666',
    fontSize: '0.9rem'
  },
  medicationsList: {
    marginBottom: '3rem'
  },
  sectionTitle: {
    fontSize: '1.8rem',
    color: '#2c3e50',
    marginBottom: '1.5rem'
  },
  medicationCard: {
    background: 'white',
    borderRadius: '12px',
    padding: '1.5rem',
    marginBottom: '1rem',
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    borderLeft: '4px solid #667eea'
  },
  takenCard: {
    opacity: '0.7',
    borderLeft: '4px solid #4cd964'
  },
  medIcon: {
    fontSize: '2rem'
  },
  medInfo: {
    flex: 1
  },
  medName: {
    fontSize: '1.3rem',
    color: '#2c3e50',
    marginBottom: '0.5rem'
  },
  medDetails: {
    display: 'flex',
    gap: '1.5rem',
    color: '#666',
    fontSize: '0.9rem'
  },
  detail: {
    background: '#f8f9ff',
    padding: '0.3rem 0.8rem',
    borderRadius: '15px'
  },
  medStatus: {
    textAlign: 'center'
  },
  nextDose: {
    fontSize: '1.1rem',
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: '0.5rem'
  },
  takeButton: {
    background: '#4cd964',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1.5rem',
    borderRadius: '20px',
    cursor: 'pointer',
    fontWeight: '500'
  },
  takenBadge: {
    background: '#4cd964',
    color: 'white',
    padding: '0.5rem 1rem',
    borderRadius: '20px',
    fontSize: '0.9rem'
  },
  reminderSection: {
    marginBottom: '3rem'
  },
  reminderCard: {
    background: '#f8f9ff',
    borderRadius: '12px',
    padding: '1.5rem'
  },
  reminderItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem',
    background: 'white',
    borderRadius: '8px',
    marginBottom: '0.8rem'
  },
  reminderTime: {
    fontWeight: 'bold',
    fontSize: '1.1rem',
    color: '#2c3e50'
  },
  reminderMed: {
    color: '#666'
  },
  toggleButton: {
    background: 'none',
    border: 'none',
    fontSize: '1.5rem',
    cursor: 'pointer',
    padding: '0.5rem'
  }
};

export default Medications;