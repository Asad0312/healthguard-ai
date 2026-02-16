import React from 'react';

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.footerContent}>
        <div style={styles.footerSection}>
          <h3 style={styles.footerTitle}>HealthGuard AI</h3>
          <p style={styles.footerText}>
            Your intelligent health companion for proactive health management
          </p>
        </div>
        
        <div style={styles.footerSection}>
          <h4 style={styles.footerSubtitle}>Quick Links</h4>
          <a href="/dashboard" style={styles.footerLink}>Dashboard</a>
          <a href="/upload" style={styles.footerLink}>Upload Documents</a>
          <a href="/medications" style={styles.footerLink}>Medications</a>
          <a href="/appointments" style={styles.footerLink}>Appointments</a>
        </div>
        
        <div style={styles.footerSection}>
          <h4 style={styles.footerSubtitle}>Contact</h4>
          <p style={styles.footerText}>📧 support@healthguard.ai</p>
          <p style={styles.footerText}>📞 +1 (555) 123-4567</p>
          <p style={styles.footerText}>📍 123 Health St, Medical City</p>
        </div>
      </div>
      
      <div style={styles.footerBottom}>
        <p style={styles.copyright}>
          © 2024 HealthGuard AI. All rights reserved.
        </p>
        <div style={styles.socialLinks}>
          <a href="#" style={styles.socialLink}>📘</a>
          <a href="#" style={styles.socialLink}>🐦</a>
          <a href="#" style={styles.socialLink}>📸</a>
          <a href="#" style={styles.socialLink}>💼</a>
        </div>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    background: '#2c3e50',
    color: 'white',
    padding: '3rem 2rem 1rem',
    marginTop: 'auto'
  },
  footerContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '2rem',
    marginBottom: '2rem'
  },
  footerSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  },
  footerTitle: {
    fontSize: '1.5rem',
    background: 'linear-gradient(45deg, #667eea, #764ba2)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    marginBottom: '0.5rem'
  },
  footerText: {
    color: '#bdc3c7',
    lineHeight: '1.6'
  },
  footerSubtitle: {
    fontSize: '1.1rem',
    marginBottom: '1rem',
    color: '#ecf0f1'
  },
  footerLink: {
    color: '#bdc3c7',
    textDecoration: 'none',
    marginBottom: '0.5rem',
    transition: 'color 0.3s'
  },
  footerBottom: {
    maxWidth: '1200px',
    margin: '0 auto',
    paddingTop: '2rem',
    borderTop: '1px solid #34495e',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1rem'
  },
  copyright: {
    color: '#95a5a6',
    fontSize: '0.9rem'
  },
  socialLinks: {
    display: 'flex',
    gap: '1rem'
  },
  socialLink: {
    color: 'white',
    fontSize: '1.2rem',
    textDecoration: 'none',
    transition: 'transform 0.3s'
  }
};

export default Footer;