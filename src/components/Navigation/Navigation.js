import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navigation = () => {
  const location = useLocation();
  
  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>
        <span style={styles.logoIcon}>⚕️</span>
        HealthGuard AI
      </div>
      <div style={styles.links}>
        <Link to="/" style={{...styles.link, ...(isActive('/') && styles.activeLink)}}>
          🏠 Home
        </Link>
        <Link to="/dashboard" style={{...styles.link, ...(isActive('/dashboard') && styles.activeLink)}}>
          📊 Dashboard
        </Link>
        <Link to="/upload" style={{...styles.link, ...(isActive('/upload') && styles.activeLink)}}>
          📁 Upload
        </Link>
        <Link to="/medications" style={{...styles.link, ...(isActive('/medications') && styles.activeLink)}}>
          💊 Medications
        </Link>
        <Link to="/appointments" style={{...styles.link, ...(isActive('/appointments') && styles.activeLink)}}>
          🗓️ Appointments
        </Link>
      </div>
      <div style={styles.user}>
        <div style={styles.userAvatar}>AJ</div>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    padding: '1rem 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    position: 'sticky',
    top: 0,
    zIndex: 100
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  logoIcon: {
    fontSize: '1.8rem'
  },
  links: {
    display: 'flex',
    gap: '1rem'
  },
  link: {
    color: 'rgba(255,255,255,0.9)',
    textDecoration: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '8px',
    transition: 'all 0.3s',
    display: 'flex',
    alignItems: 'center',
    gap: '5px'
  },
  activeLink: {
    background: 'rgba(255,255,255,0.15)',
    backdropFilter: 'blur(10px)',
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
    transform: 'translateY(-2px)'
  },
  user: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  userAvatar: {
    width: '40px',
    height: '40px',
    background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    color: 'white',
    boxShadow: '0 4px 10px rgba(79,172,254,0.3)'
  }
};

export default Navigation;