import React, { useState, useEffect } from 'react';

const API_BASE_URL = 'http://localhost:5000';

const Recommendations = ({ user, onViewPredictions }) => {
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user && user.username) {
      fetchRecommendations();
    }
  }, [user]);

  const fetchRecommendations = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_BASE_URL}/recommendations/${user.username}`);
      const data = await response.json();

      if (response.ok && data.status === 'success') {
        setRecommendations(data.recommendations);
      } else {
        setError(data.message || 'Failed to fetch recommendations');
      }
    } catch (error) {
      console.error('Recommendations error:', error);
      setError('Failed to load recommendations. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return '#10b981';
    if (score >= 60) return '#f59e0b';
    return '#ef4444';
  };

  if (loading) {
    return (
      <div className="recommendations-container">
        <div className="loading-message">
          <div className="loading-spinner"></div>
          <h2>🎯 Generating Recommendations...</h2>
          <p>Creating personalized content suggestions based on your interests</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="recommendations-container">
        <div className="error-message">
          <h2>⚠️ Recommendations Error</h2>
          <p>{error}</p>
          <button onClick={fetchRecommendations} className="btn btn-primary">
            🔄 Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="recommendations-container">
      <div className="recommendations-header">
        <h1>🎯 Your Personalized Recommendations</h1>
        <div className="user-info-banner">
          <span>👤 {user.username}</span>
          <span>🌍 {user.state ? `${user.state}, ${user.nationality}` : user.nationality}</span>
          <span>📊 {user.interests?.length || 0} interests</span>
        </div>
        <p className="recommendations-subtitle">
          Content ideas tailored to your interests and region
        </p>
      </div>

      <div className="recommendations-actions">
        <button 
          onClick={() => onViewPredictions(user.interests)} 
          className="btn btn-primary btn-large"
        >
          🤖 Get Advanced AI Predictions
        </button>
      </div>

      <div className="recommendations-grid">
        {recommendations.map((rec, index) => (
          <div key={index} className="recommendation-card">
            <div className="rec-header">
              <h3 className="rec-title">{rec.title}</h3>
              <span className="rec-category">{rec.category}</span>
            </div>

            <div className="rec-metrics">
              <div className="metric">
                <span className="metric-label">🔥 Viral</span>
                <span 
                  className="metric-value"
                  style={{ color: getScoreColor(rec.viral_score) }}
                >
                  {rec.viral_score}/100
                </span>
              </div>
              <div className="metric">
                <span className="metric-label">💪 Strength</span>
                <span 
                  className="metric-value"
                  style={{ color: getScoreColor(rec.content_strength) }}
                >
                  {rec.content_strength}/100
                </span>
              </div>
              <div className="metric">
                <span className="metric-label">📈 Popular</span>
                <span 
                  className="metric-value"
                  style={{ color: getScoreColor(rec.popularity_score) }}
                >
                  {rec.popularity_score}/100
                </span>
              </div>
            </div>

            <div className="rec-details">
              <div className="detail-item">
                <strong>📊 Trend:</strong> {rec.trend}
              </div>
              <div className="detail-item">
                <strong>👥 Audience:</strong> {rec.target_audience}
              </div>
              <div className="detail-item">
                <strong>⏰ Best Time:</strong> {rec.best_time_to_post}
              </div>
              <div className="detail-item">
                <strong>📺 Views:</strong> {rec.estimated_views}
              </div>
            </div>

            <div className="rec-angles">
              <h4>💡 Content Angles:</h4>
              <ul>
                {rec.content_angles?.map((angle, i) => (
                  <li key={i}>{angle}</li>
                ))}
              </ul>
            </div>

            <div className="rec-actions">
              <button className="btn btn-success btn-small">
                ✨ Use This Idea
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="recommendations-footer">
        <div className="cta-section">
          <h3>🚀 Ready for Advanced AI Analysis?</h3>
          <p>Get detailed predictions with viral scores, competition analysis, and monetization insights</p>
          <button 
            onClick={() => onViewPredictions(user.interests)} 
            className="btn btn-primary btn-large"
          >
            🤖 Launch AI Predictions Engine
          </button>
        </div>
      </div>
    </div>
  );
};

export default Recommendations;
