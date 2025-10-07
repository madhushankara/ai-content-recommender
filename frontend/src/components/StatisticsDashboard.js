import React, { useState, useEffect } from 'react';

const API_BASE_URL = 'http://localhost:5000';

const StatisticsDashboard = ({ user, onSkip, onContinue }) => {
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user && user.username) {
      fetchStatistics();
    }
  }, [user]);

  const fetchStatistics = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_BASE_URL}/statistics/${user.username}`);
      const data = await response.json();

      if (response.ok && data.status === 'success') {
        setStatistics(data.statistics);
      } else {
        setError(data.message || 'Failed to fetch statistics');
      }
    } catch (error) {
      console.error('Statistics error:', error);
      setError('Failed to load statistics. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="statistics-container">
        <div className="loading-message">
          <div className="loading-spinner"></div>
          <h2>📊 Loading Regional Statistics...</h2>
          <p>Analyzing trending content in your region</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="statistics-container">
        <div className="error-message">
          <h2>⚠️ Statistics Unavailable</h2>
          <p>{error}</p>
          <div className="statistics-actions">
            <button onClick={fetchStatistics} className="btn btn-primary">
              🔄 Try Again
            </button>
            <button onClick={onSkip} className="btn btn-secondary">
              ⏭️ Skip to Recommendations
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!statistics) {
    return (
      <div className="statistics-container">
        <div className="no-data-message">
          <h2>📊 No Statistics Available</h2>
          <button onClick={onSkip} className="btn btn-primary">
            Continue to Recommendations
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="statistics-container">
      <div className="statistics-header">
        <h1>📊 Regional Content Statistics</h1>
        <div className="region-info">
          <h2>🌍 {statistics.region}</h2>
          <p>Current trending analysis for your region</p>
          {statistics.special_focus && (
            <div className="special-focus">
              <span>✨ {statistics.special_focus}</span>
            </div>
          )}
        </div>
      </div>

      <div className="stats-overview">
        <div className="stat-card">
          <div className="stat-number">{statistics.total_trending_topics}</div>
          <div className="stat-label">Total Trending Topics</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{Object.keys(statistics.trending_categories).length}</div>
          <div className="stat-label">Active Categories</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{statistics.trending_keywords.length}</div>
          <div className="stat-label">Hot Keywords</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">
            {Math.max(...Object.values(statistics.trending_categories))}%
          </div>
          <div className="stat-label">Top Category Share</div>
        </div>
      </div>

      <div className="statistics-content">
        <div className="trending-categories">
          <h3>🏆 Trending Categories</h3>
          <div className="categories-chart">
            {Object.entries(statistics.trending_categories)
              .sort(([,a], [,b]) => b - a)
              .map(([category, percentage]) => (
              <div key={category} className="category-bar">
                <div className="category-info">
                  <span className="category-name">{category}</span>
                  <span className="category-percentage">{percentage}%</span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill"
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="trending-keywords">
          <h3>🔥 Hot Keywords</h3>
          <div className="keywords-cloud">
            {statistics.trending_keywords.map((keyword, index) => (
              <div 
                key={index} 
                className="keyword-tag"
                style={{
                  fontSize: `${Math.max(0.9, keyword.frequency / 50)}rem`,
                  opacity: Math.max(0.6, keyword.frequency / 60)
                }}
              >
                {keyword.keyword}
                <span className="keyword-frequency">{keyword.frequency}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="statistics-actions">
        <button onClick={onContinue} className="btn btn-primary">
          🎯 Get Personalized Recommendations
        </button>
        <button onClick={onSkip} className="btn btn-secondary">
          ⏭️ Skip to Recommendations
        </button>
      </div>

      <div className="statistics-footer">
        <p className="last-updated">
          Last updated: {new Date(statistics.last_updated).toLocaleString()}
        </p>
      </div>
    </div>
  );
};

export default StatisticsDashboard;
