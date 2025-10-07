import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000';

const PredictionResults = ({ user, onBack }) => {
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user && user.interests && user.interests.length > 0) {
      generatePredictions();
    }
  }, [user]);

  const generatePredictions = async () => {
    setLoading(true);
    setError('');

    try {
      const requestData = {
        username: user.username,
        region: user.nationality || 'India',
        categories: user.interests,
        state: user.state // Include state for Tamil Nadu support
      };

      const response = await fetch(`${API_BASE_URL}/predict`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestData)
      });

      const data = await response.json();

      if (response.ok && data.status === 'success') {
        setPredictions(data.predictions);
      } else {
        setError(data.message || 'Failed to generate predictions');
      }
    } catch (error) {
      console.error('Prediction error:', error);
      setError('Failed to generate predictions. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return '#10b981'; // Green
    if (score >= 60) return '#f59e0b'; // Yellow
    return '#ef4444'; // Red
  };

  const getCompetitionColor = (level) => {
    switch (level) {
      case 'Low': return '#10b981';
      case 'Medium': return '#f59e0b';
      case 'High': return '#f97316';
      case 'Very High': return '#ef4444';
      default: return '#6b7280';
    }
  };

  if (loading) {
    return (
      <div className="prediction-container">
        <div className="prediction-loading">
          <div className="loading-spinner"></div>
          <h2>🤖 AI is analyzing your interests...</h2>
          <p>Generating personalized content predictions with advanced regional analysis</p>
          <div className="loading-features">
            <div className="feature-item">✨ Calculating viral potential scores</div>
            <div className="feature-item">🎯 Analyzing target audience demographics</div>
            <div className="feature-item">📊 Evaluating competition levels</div>
            <div className="feature-item">💰 Assessing monetization opportunities</div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="prediction-container">
        <div className="error-message">
          <h2>⚠️ Prediction Error</h2>
          <p>{error}</p>
          <div className="prediction-actions">
            <button onClick={generatePredictions} className="btn btn-primary">
              🔄 Try Again
            </button>
            <button onClick={onBack} className="btn btn-secondary">
              ← Back to Recommendations
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="prediction-container">
      <div className="prediction-header">
        <h1>🤖 AI Content Predictions</h1>
        <div className="user-info-banner">
          <div className="user-details">
            <span className="username">👤 {user.username}</span>
            <span className="location">🌍 {user.state ? `${user.state}, ${user.nationality}` : user.nationality}</span>
          </div>
          <div className="ai-badge">
            <span>🚀 Enhanced Regional Topic Suggester v2.0</span>
          </div>
        </div>
        <p className="prediction-subtitle">
          Based on your interests, here are AI-generated content ideas with detailed analytics
        </p>
      </div>

      <div className="prediction-stats">
        <div className="stat-item">
          <div className="stat-number">{predictions.length}</div>
          <div className="stat-label">Predictions Generated</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">{user.interests?.length || 0}</div>
          <div className="stat-label">Interest Categories</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">
            {Math.round(predictions.reduce((acc, p) => acc + p.viral_score, 0) / predictions.length)}
          </div>
          <div className="stat-label">Avg Viral Score</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">
            {Math.round(predictions.reduce((acc, p) => acc + p.confidence_score, 0) / predictions.length)}
          </div>
          <div className="stat-label">Avg Confidence</div>
        </div>
      </div>

      <div className="predictions-grid">
        {predictions.map((prediction, index) => (
          <div key={index} className="prediction-card">
            <div className="prediction-card-header">
              <div className="prediction-title">
                <h3>{prediction.title}</h3>
                <span className="category-badge">{prediction.category}</span>
              </div>
              <div className="confidence-score">
                <span style={{ color: getScoreColor(prediction.confidence_score) }}>
                  {Math.round(prediction.confidence_score)}% Confidence
                </span>
              </div>
            </div>

            <div className="prediction-metrics">
              <div className="metrics-row">
                <div className="metric">
                  <div className="metric-label">🔥 Viral Score</div>
                  <div 
                    className="metric-value"
                    style={{ color: getScoreColor(prediction.viral_score) }}
                  >
                    {prediction.viral_score}/100
                  </div>
                </div>
                <div className="metric">
                  <div className="metric-label">💪 Content Strength</div>
                  <div 
                    className="metric-value"
                    style={{ color: getScoreColor(prediction.content_strength) }}
                  >
                    {prediction.content_strength}/100
                  </div>
                </div>
                <div className="metric">
                  <div className="metric-label">📈 Popularity</div>
                  <div 
                    className="metric-value"
                    style={{ color: getScoreColor(prediction.popularity_score) }}
                  >
                    {prediction.popularity_score}/100
                  </div>
                </div>
              </div>

              <div className="metrics-row">
                <div className="metric">
                  <div className="metric-label">🎭 Competition</div>
                  <div 
                    className="metric-value"
                    style={{ color: getCompetitionColor(prediction.competition_level) }}
                  >
                    {prediction.competition_level}
                  </div>
                </div>
                <div className="metric">
                  <div className="metric-label">🎯 Engagement</div>
                  <div 
                    className="metric-value"
                    style={{ color: getScoreColor(prediction.engagement_potential) }}
                  >
                    {prediction.engagement_potential}/100
                  </div>
                </div>
                <div className="metric">
                  <div className="metric-label">📊 Est. Views</div>
                  <div className="metric-value">
                    {prediction.estimated_views.toLocaleString()}
                  </div>
                </div>
              </div>
            </div>

            <div className="prediction-details">
              <div className="detail-row">
                <div className="detail-item">
                  <strong>🎪 Trend:</strong> {prediction.trend}
                </div>
              </div>
              <div className="detail-row">
                <div className="detail-item">
                  <strong>👥 Target Audience:</strong> {prediction.target_audience}
                </div>
              </div>
              <div className="detail-row">
                <div className="detail-item">
                  <strong>⏰ Best Time to Post:</strong> {prediction.best_time_to_post}
                </div>
                <div className="detail-item">
                  <strong>📏 Suggested Length:</strong> {prediction.content_length}
                </div>
              </div>
              <div className="detail-row">
                <div className="detail-item">
                  <strong>💰 Monetization:</strong> {prediction.monetization_potential}
                </div>
                <div className="detail-item">
                  <strong>🎓 Difficulty:</strong> {prediction.difficulty_level}
                </div>
              </div>
            </div>

            <div className="prediction-actions">
              <button className="btn btn-success">
                🚀 Create This Content
              </button>
              <button className="btn btn-info">
                📋 Save Idea
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="prediction-footer">
        <button onClick={onBack} className="btn btn-secondary">
          ← Back to Recommendations
        </button>
        <button onClick={generatePredictions} className="btn btn-primary">
          🔄 Generate New Predictions
        </button>
      </div>

      <div className="ai-attribution">
        <p>🤖 Powered by Enhanced Regional Topic Suggester v2.0</p>
        <p>✨ Advanced AI with Regional Analysis & Tamil Nadu Support</p>
      </div>
    </div>
  );
};

export default PredictionResults;
