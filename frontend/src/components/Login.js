import React, { useState } from 'react';

const API_BASE_URL = 'http://localhost:5000';

const Login = ({ onLogin, onSwitchToRegister }) => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError(''); // Clear error when user types
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      console.log('Attempting login for:', formData.username);

      const response = await fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      console.log('Login response:', data);

      if (response.ok && data.status === 'success') {
        setSuccess('Login successful! Redirecting...');
        console.log('Login successful, user data:', data);
        setTimeout(() => onLogin(data), 500);
      } else {
        setError(data.message || 'Login failed. Please try again.');
        console.error('Login failed:', data.message);
      }
    } catch (error) {
      console.error('Login error:', error);
      setError('Connection error. Make sure the backend server is running on port 5000.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>🚀 Welcome Back!</h2>

        {/* Demo Credentials Display */}
        <div style={{ 
          marginBottom: '1rem', 
          fontSize: '0.85rem', 
          color: '#6b7280',
          padding: '0.75rem',
          backgroundColor: '#f9fafb',
          borderRadius: '6px',
          border: '1px solid #e5e7eb'
        }}>
          <strong>🎯 Demo Credentials:</strong>
          <div style={{ marginTop: '0.25rem' }}>
            <div><strong>General User:</strong> testuser1 / password123</div>
            <div><strong>Tamil Nadu:</strong> tamil_creator / tamil123</div>
            <div><strong>USA Creator:</strong> creator_usa / test123</div>
            <div><strong>UK Content:</strong> content_uk / demo123</div>
          </div>
        </div>

        {error && (
          <div className="error-message" style={{ 
            color: '#ef4444', 
            background: '#fef2f2', 
            padding: '0.75rem', 
            borderRadius: '6px', 
            marginBottom: '1rem',
            border: '1px solid #fecaca'
          }}>
            {error}
          </div>
        )}

        {success && (
          <div className="success-message" style={{ 
            color: '#059669', 
            background: '#f0fdf4', 
            padding: '0.75rem', 
            borderRadius: '6px', 
            marginBottom: '1rem',
            border: '1px solid #86efac'
          }}>
            {success}
          </div>
        )}

        <div className="form-group">
          <label className="form-label">Username</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            className="form-input"
            placeholder="Enter your username"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="form-input"
            placeholder="Enter your password"
            required
          />
        </div>

        <div className="auth-actions">
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Logging in...' : '🔐 Login'}
          </button>
        </div>

        <div className="auth-switch">
          <p>Don't have an account? 
            <button type="button" onClick={onSwitchToRegister}>
              Sign up here
            </button>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Login;
