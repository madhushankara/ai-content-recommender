import React, { useState } from 'react';

const API_BASE_URL = 'http://localhost:5000';

const GenreSelector = ({ user, onComplete }) => {
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const interestCategories = [
    { id: '🎬 Entertainment', label: 'Entertainment', icon: '🎬', description: 'Movies, TV shows, celebrity news' },
    { id: '💻 Technology', label: 'Technology', icon: '💻', description: 'AI, gadgets, software, innovation' },
    { id: '⚽ Sports', label: 'Sports', icon: '⚽', description: 'Cricket, football, fitness, games' },
    { id: '🎮 Gaming', label: 'Gaming', icon: '🎮', description: 'Video games, esports, reviews' },
    { id: '🎵 Music', label: 'Music', icon: '🎵', description: 'Songs, artists, concerts, instruments' },
    { id: '🍳 Food & Cooking', label: 'Food & Cooking', icon: '🍳', description: 'Recipes, restaurants, cuisine' },
    { id: '✈️ Travel', label: 'Travel', icon: '✈️', description: 'Destinations, tips, culture' },
    { id: '🏥 Health', label: 'Health & Fitness', icon: '🏥', description: 'Wellness, exercise, nutrition' },
    { id: '📚 Education', label: 'Education', icon: '📚', description: 'Learning, courses, tutorials' },
    { id: '💼 Business', label: 'Business', icon: '💼', description: 'Entrepreneurship, finance, career' },
    { id: '👗 Fashion', label: 'Fashion & Beauty', icon: '👗', description: 'Style, trends, makeup' },
    { id: '🔬 Science', label: 'Science', icon: '🔬', description: 'Research, discoveries, nature' }
  ];

  const handleInterestToggle = (interestId) => {
    setSelectedInterests(prev => {
      if (prev.includes(interestId)) {
        return prev.filter(id => id !== interestId);
      } else {
        return [...prev, interestId];
      }
    });
  };

  const handleSaveInterests = async () => {
    if (selectedInterests.length === 0) {
      setError('Please select at least one interest category.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_BASE_URL}/set_interests`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: user.username,
          interests: selectedInterests
        })
      });

      const data = await response.json();

      if (response.ok && data.status === 'success') {
        onComplete(selectedInterests);
      } else {
        setError(data.message || 'Failed to save interests');
      }
    } catch (error) {
      console.error('Save interests error:', error);
      setError('Failed to save interests. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="genre-selector-container">
      <div className="genre-header">
        <h1>🎯 Select Your Interests</h1>
        <p className="genre-subtitle">
          Choose categories that interest you. We'll use this to generate personalized content suggestions.
        </p>
        <div className="user-info">
          <span>👤 {user.username}</span>
          <span>🌍 {user.state ? `${user.state}, ${user.nationality}` : user.nationality}</span>
        </div>
      </div>

      {error && (
        <div className="error-message" style={{
          color: '#ef4444',
          background: '#fef2f2',
          padding: '1rem',
          borderRadius: '8px',
          marginBottom: '1rem',
          border: '1px solid #fecaca',
          textAlign: 'center'
        }}>
          {error}
        </div>
      )}

      <div className="selection-counter">
        <span className="counter-text">
          Selected: {selectedInterests.length} categories
        </span>
        {selectedInterests.length > 0 && (
          <span className="counter-hint">
            Great! {selectedInterests.length >= 3 ? 'Perfect selection' : 'Try adding a few more for better recommendations'}
          </span>
        )}
      </div>

      <div className="interests-grid">
        {interestCategories.map((interest) => (
          <div
            key={interest.id}
            className={`interest-card ${selectedInterests.includes(interest.id) ? 'selected' : ''}`}
            onClick={() => handleInterestToggle(interest.id)}
          >
            <div className="interest-icon">{interest.icon}</div>
            <div className="interest-content">
              <h3 className="interest-title">{interest.label}</h3>
              <p className="interest-description">{interest.description}</p>
            </div>
            <div className="interest-selector">
              {selectedInterests.includes(interest.id) ? '✅' : '⭕'}
            </div>
          </div>
        ))}
      </div>

      <div className="genre-actions">
        <button
          onClick={handleSaveInterests}
          disabled={loading || selectedInterests.length === 0}
          className={`btn btn-primary ${selectedInterests.length === 0 ? 'disabled' : ''}`}
        >
          {loading ? 'Saving...' : `🚀 Continue with ${selectedInterests.length} interests`}
        </button>
      </div>

      <div className="genre-footer">
        <p>💡 You can always update your interests later in your profile settings</p>
      </div>
    </div>
  );
};

export default GenreSelector;
