import React, { useState, useEffect } from 'react';

const API_BASE_URL = 'http://localhost:5000';

const Register = ({ countries = [], onRegister, onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: '',
    nationality: 'India',
    state: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [countriesList, setCountriesList] = useState([]);

  const fallbackCountries = [
    'India', 'United States', 'United Kingdom', 'Canada', 'Australia',
    'Germany', 'France', 'Japan', 'South Korea', 'Brazil', 'Mexico'
  ];

  const indianStates = [
    '', 'Tamil Nadu', 'Karnataka', 'Maharashtra', 'Kerala', 'Gujarat', 
    'West Bengal', 'Rajasthan', 'Uttar Pradesh', 'Punjab', 'Haryana'
  ];

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/countries`);
        const data = await response.json();

        if (data.status === 'success' && data.countries) {
          setCountriesList(data.countries);
        } else {
          setCountriesList(fallbackCountries);
        }
      } catch (error) {
        console.error('Failed to fetch countries:', error);
        setCountriesList(fallbackCountries);
      }
    };

    if (countries && countries.length > 0) {
      setCountriesList(countries);
    } else {
      fetchCountries();
    }
  }, [countries]);

  const availableCountries = countriesList.length > 0 ? countriesList : fallbackCountries;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });

    // Clear state if nationality is not India
    if (name === 'nationality' && value !== 'India') {
      setFormData(prev => ({
        ...prev,
        nationality: value,
        state: ''
      }));
    }

    setError(''); // Clear error when user types
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    // Client-side validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match!');
      setLoading(false);
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long!');
      setLoading(false);
      return;
    }

    try {
      console.log('Attempting registration for:', formData.username);

      const registrationData = {
        username: formData.username,
        password: formData.password,
        nationality: formData.nationality
      };

      // Include state if India is selected
      if (formData.nationality === 'India' && formData.state) {
        registrationData.state = formData.state;
      }

      const response = await fetch(`${API_BASE_URL}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(registrationData)
      });

      const data = await response.json();
      console.log('Register response:', data);

      if (response.ok && data.status === 'success') {
        setSuccess('Registration successful! Redirecting to login...');
        console.log('Registration successful:', data);
        setTimeout(() => onSwitchToLogin(), 1500);
      } else {
        setError(data.message || 'Registration failed. Please try again.');
        console.error('Registration failed:', data.message);
      }
    } catch (error) {
      console.error('Registration error:', error);
      setError('Connection error. Make sure the backend server is running on port 5000.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>🌟 Create Account</h2>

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
            placeholder="Choose a username"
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
            placeholder="Create a password (min 6 characters)"
            minLength="6"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Confirm Password</label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="form-input"
            placeholder="Confirm your password"
            minLength="6"
            required
          />
        </div>

        <div className="form-group">
          <label className="form-label">Nationality</label>
          <select
            name="nationality"
            value={formData.nationality}
            onChange={handleChange}
            className="form-select"
            required
            style={{
              minHeight: '45px',
              fontSize: '16px',
              backgroundColor: 'white',
              border: '2px solid #e5e7eb',
              borderRadius: '8px',
              padding: '0.75rem',
              width: '100%'
            }}
          >
            <option value="">Select your country</option>
            {availableCountries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>

        {/* State selector for India */}
        {formData.nationality === 'India' && (
          <div className="form-group">
            <label className="form-label">State (Optional)</label>
            <select
              name="state"
              value={formData.state}
              onChange={handleChange}
              className="form-select"
              style={{
                minHeight: '45px',
                fontSize: '16px',
                backgroundColor: 'white',
                border: '2px solid #e5e7eb',
                borderRadius: '8px',
                padding: '0.75rem',
                width: '100%'
              }}
            >
              <option value="">Select your state (optional)</option>
              {indianStates.slice(1).map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
            <small style={{ fontSize: '0.8rem', color: '#6b7280', marginTop: '0.25rem' }}>
              Select Tamil Nadu for enhanced regional content suggestions
            </small>
          </div>
        )}

        <div className="auth-actions">
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Creating Account...' : '📝 Sign Up'}
          </button>
        </div>

        <div className="auth-switch">
          <p>Already have an account? 
            <button type="button" onClick={onSwitchToLogin}>
              Login here
            </button>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Register;
