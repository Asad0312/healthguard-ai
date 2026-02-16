import React, { useState } from 'react';

const Appointments = () => {
  const [appointments, setAppointments] = useState([
    {
      id: 1,
      doctor: 'Dr. Sarah Miller',
      specialty: 'Cardiologist',
      date: '2024-04-20',
      time: '10:30 AM',
      location: 'City Heart Clinic',
      status: 'upcoming'
    },
    {
      id: 2,
      doctor: 'Dr. James Wilson',
      specialty: 'Endocrinologist',
      date: '2024-04-25',
      time: '2:00 PM',
      location: 'Metro Medical Center',
      status: 'upcoming'
    },
    {
      id: 3,
      doctor: 'Dr. Lisa Park',
      specialty: 'Primary Care',
      date: '2024-04-15',
      time: '11:00 AM',
      location: 'Family Health Clinic',
      status: 'completed'
    }
  ]);

  const cancelAppointment = (id) => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      setAppointments(appointments.filter(app => app.id !== id));
    }
  };

  const scheduleAppointment = () => {
    const newApp = {
      id: appointments.length + 1,
      doctor: 'New Doctor',
      specialty: 'Specialist',
      date: '2024-05-01',
      time: '10:00 AM',
      location: 'Medical Center',
      status: 'upcoming'
    };
    setAppointments([...appointments, newApp]);
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>🗓️ Medical Appointments</h1>
        <button style={styles.scheduleButton} onClick={scheduleAppointment}>
          + Schedule Appointment
        </button>
      </div>

      <div style={styles.appointmentStats}>
        <div style={styles.stat}>
          <div style={styles.statValue}>
            {appointments.filter(a => a.status === 'upcoming').length}
          </div>
          <div style={styles.statLabel}>Upcoming</div>
        </div>
        <div style={styles.stat}>
          <div style={styles.statValue}>
            {appointments.filter(a => a.status === 'completed').length}
          </div>
          <div style={styles.statLabel}>Completed</div>
        </div>
        <div style={styles.stat}>
          <div style={styles.statValue}>
            {appointments.filter(a => new Date(a.date) < new Date()).length}
          </div>
          <div style={styles.statLabel}>Past Due</div>
        </div>
      </div>

      <div style={styles.sections}>
        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>📅 Upcoming Appointments</h2>
          {appointments
            .filter(app => app.status === 'upcoming')
            .map(appointment => (
              <div key={appointment.id} style={styles.appointmentCard}>
                <div style={styles.appointmentIcon}>🏥</div>
                <div style={styles.appointmentDetails}>
                  <h3 style={styles.doctorName}>{appointment.doctor}</h3>
                  <p style={styles.specialty}>{appointment.specialty}</p>
                  <div style={styles.appointmentInfo}>
                    <span style={styles.infoItem}>📅 {appointment.date}</span>
                    <span style={styles.infoItem}>⏰ {appointment.time}</span>
                    <span style={styles.infoItem}>📍 {appointment.location}</span>
                  </div>
                </div>
                <div style={styles.appointmentActions}>
                  <button style={styles.rescheduleButton}>
                    Reschedule
                  </button>
                  <button 
                    style={styles.cancelButton}
                    onClick={() => cancelAppointment(appointment.id)}
                  >
                    Cancel
                  </button>
                  <button style={styles.directionsButton}>
                    Get Directions
                  </button>
                </div>
              </div>
            ))}
        </div>

        <div style={styles.section}>
          <h2 style={styles.sectionTitle}>✅ Past Appointments</h2>
          {appointments
            .filter(app => app.status === 'completed')
            .map(appointment => (
              <div key={appointment.id} style={{...styles.appointmentCard, ...styles.completedCard}}>
                <div style={styles.appointmentIcon}>✅</div>
                <div style={styles.appointmentDetails}>
                  <h3 style={styles.doctorName}>{appointment.doctor}</h3>
                  <p style={styles.specialty}>{appointment.specialty}</p>
                  <div style={styles.appointmentInfo}>
                    <span style={styles.infoItem}>📅 {appointment.date}</span>
                    <span style={styles.infoItem}>⏰ {appointment.time}</span>
                  </div>
                </div>
                <button style={styles.viewReportButton}>
                  View Report
                </button>
              </div>
            ))}
        </div>
      </div>

      <div style={styles.doctorsSection}>
        <h2 style={styles.sectionTitle}>👨‍⚕️ Your Doctors</h2>
        <div style={styles.doctorsGrid}>
          <div style={styles.doctorCard}>
            <div style={styles.doctorAvatar}>SM</div>
            <div style={styles.doctorInfo}>
              <h4 style={styles.doctorName}>Dr. Sarah Miller</h4>
              <p style={styles.doctorSpecialty}>Cardiologist</p>
              <p style={styles.doctorContact}>📞 (555) 123-4567</p>
            </div>
            <button style={styles.contactButton}>
              Message
            </button>
          </div>
          <div style={styles.doctorCard}>
            <div style={styles.doctorAvatar}>JW</div>
            <div style={styles.doctorInfo}>
              <h4 style={styles.doctorName}>Dr. James Wilson</h4>
              <p style={styles.doctorSpecialty}>Endocrinologist</p>
              <p style={styles.doctorContact}>📞 (555) 987-6543</p>
            </div>
            <button style={styles.contactButton}>
              Call
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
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
  scheduleButton: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    padding: '0.8rem 1.5rem',
    borderRadius: '8px',
    fontSize: '1rem',
    cursor: 'pointer',
    fontWeight: '500'
  },
  appointmentStats: {
    display: 'flex',
    gap: '2rem',
    marginBottom: '3rem',
    flexWrap: 'wrap'
  },
  stat: {
    textAlign: 'center',
    background: 'white',
    padding: '1.5rem',
    borderRadius: '12px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    flex: 1,
    minWidth: '150px'
  },
  statValue: {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    color: '#667eea',
    marginBottom: '0.5rem'
  },
  statLabel: {
    color: '#666',
    fontSize: '0.9rem'
  },
  sections: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))',
    gap: '2rem',
    marginBottom: '3rem'
  },
  section: {
    background: '#f8f9ff',
    padding: '1.5rem',
    borderRadius: '15px'
  },
  sectionTitle: {
    fontSize: '1.5rem',
    color: '#2c3e50',
    marginBottom: '1.5rem'
  },
  appointmentCard: {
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
  completedCard: {
    borderLeft: '4px solid #4cd964',
    opacity: '0.8'
  },
  appointmentIcon: {
    fontSize: '2rem'
  },
  appointmentDetails: {
    flex: 1
  },
  doctorName: {
    fontSize: '1.3rem',
    color: '#2c3e50',
    marginBottom: '0.3rem'
  },
  specialty: {
    color: '#667eea',
    fontWeight: '500',
    marginBottom: '1rem',
    fontSize: '0.9rem'
  },
  appointmentInfo: {
    display: 'flex',
    gap: '1.5rem',
    color: '#666',
    fontSize: '0.9rem',
    flexWrap: 'wrap'
  },
  infoItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '5px'
  },
  appointmentActions: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
  },
  rescheduleButton: {
    background: '#4cd964',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: '500'
  },
  cancelButton: {
    background: '#ff6b6b',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: '500'
  },
  directionsButton: {
    background: '#667eea',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: '500'
  },
  viewReportButton: {
    background: '#667eea',
    color: 'white',
    border: 'none',
    padding: '0.6rem 1.5rem',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '500'
  },
  doctorsSection: {
    background: '#f8f9ff',
    padding: '1.5rem',
    borderRadius: '15px'
  },
  doctorsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '1.5rem'
  },
  doctorCard: {
    background: 'white',
    borderRadius: '12px',
    padding: '1.5rem',
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
  },
  doctorAvatar: {
    width: '50px',
    height: '50px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    fontWeight: 'bold',
    fontSize: '1.2rem'
  },
  doctorInfo: {
    flex: 1
  },
  doctorContact: {
    color: '#666',
    fontSize: '0.9rem',
    marginTop: '0.3rem'
  },
  contactButton: {
    background: '#667eea',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '500'
  }
};

export default Appointments;