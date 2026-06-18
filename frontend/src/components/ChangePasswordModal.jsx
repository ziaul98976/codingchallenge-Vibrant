import React, { useState } from 'react';
import { api } from '../services/api';

const ChangePasswordModal = ({ isOpen, onClose }) => {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      await api.put('/auth/update-password', { oldPassword, newPassword });
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setOldPassword('');
        setNewPassword('');
        onClose();
      }, 2000);
    } catch (err) {
      setError(err.message || 'Failed to update password');
    }
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex',
      alignItems: 'center', justifyContent: 'center', zIndex: 1000
    }}>
      <div className="glass-panel" style={{ width: '400px', position: 'relative' }}>
        <button 
          onClick={onClose}
          style={{ position: 'absolute', top: '10px', right: '15px', background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: 'var(--text)' }}
        >
          &times;
        </button>
        <h3 style={{ marginBottom: '1.5rem' }}>Change Password</h3>
        
        {success ? (
          <div style={{ color: 'var(--success)', textAlign: 'center', margin: '2rem 0' }}>
            Password updated successfully!
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            {error && <div className="input-error" style={{ marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}
            
            <div className="input-group">
              <label>Current Password</label>
              <input 
                type="password" 
                className="input-field" 
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                required
              />
            </div>
            
            <div className="input-group">
              <label>New Password</label>
              <input 
                type="password" 
                className="input-field" 
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
              <small style={{ color: 'var(--text-muted)' }}>Must be 8-16 chars, 1 uppercase, 1 special char</small>
            </div>
            
            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
              Update Password
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ChangePasswordModal;
