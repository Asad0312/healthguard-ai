import { toast } from 'react-hot-toast';

export const notify = {
  success: (message) => toast.success(message, {
    style: {
      background: '#4cd964',
      color: '#fff',
      borderRadius: '10px',
    },
    iconTheme: {
      primary: '#fff',
      secondary: '#4cd964',
    },
  }),
  
  error: (message) => toast.error(message, {
    style: {
      background: '#ff6b6b',
      color: '#fff',
      borderRadius: '10px',
    },
  }),
  
  loading: (message) => toast.loading(message, {
    style: {
      background: '#667eea',
      color: '#fff',
      borderRadius: '10px',
    },
  }),
  
  uploadSuccess: () => toast.success('Files uploaded successfully! AI processing started.', {
    duration: 4000,
    icon: '🤖',
  }),
  
  healthAlert: (message) => toast.custom((t) => (
    <div className={`alert-toast ${t.visible ? 'animate-enter' : 'animate-leave'}`}>
      <div className="alert-icon">⚠️</div>
      <div className="alert-content">
        <h4>Health Alert</h4>
        <p>{message}</p>
      </div>
      <button onClick={() => toast.dismiss(t.id)}>×</button>
    </div>
  ), {
    duration: 6000,
  }),
};