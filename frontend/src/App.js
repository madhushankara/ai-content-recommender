import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import StatisticsDashboard from './components/StatisticsDashboard';
import GenreSelector from './components/GenreSelector';
import Recommendations from './components/Recommendations';
import PredictionResults from './components/PredictionResults';
import './App.css';

const API_BASE_URL = 'http://localhost:5000';

function App() {
  const [currentView, setCurrentView] = useState('login');
  const [user, setUser] = useState(null);
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCountries();
  }, []);

  const fetchCountries = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/countries`);
      const data = await response.json();

      if (data.status === 'success') {
        setCountries(data.countries);
      }
    } catch (error) {
      console.error('Failed to fetch countries:', error);
    }
  };

  const handleLogin = (userData) => {
    setUser(userData);

    // Enhanced flow: if profile is completed, go to statistics
    if (userData.profile_completed && userData.interests && userData.interests.length > 0) {
      setCurrentView('statistics');
    } else {
      setCurrentView('genreSelector');
    }
  };

  const handleRegister = (userData) => {
    setUser(userData);
    setCurrentView('genreSelector'); // New users need to complete profile
  };

  const handleInterestsComplete = (interests) => {
    // Update user with selected interests
    setUser({
      ...user,
      interests: interests,
      profile_completed: true
    });
    setCurrentView('statistics');
  };

  const handleSkipStatistics = () => {
    setCurrentView('recommendations');
  };

  const handleViewRecommendations = () => {
    setCurrentView('recommendations');
  };

  const handleViewPredictions = (selectedCategories = null) => {
    if (selectedCategories) {
      setUser({
        ...user,
        selectedCategories: selectedCategories
      });
    }
    setCurrentView('predictions');
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'login':
        return (
          <Login 
            onLogin={handleLogin} 
            onSwitchToRegister={() => setCurrentView('register')} 
          />
        );

      case 'register':
        return (
          <Register 
            countries={countries}
            onRegister={handleRegister} 
            onSwitchToLogin={() => setCurrentView('login')} 
          />
        );

      case 'statistics':
        return (
          <StatisticsDashboard 
            user={user}
            onSkip={handleSkipStatistics}
            onContinue={handleViewRecommendations}
          />
        );

      case 'genreSelector':
        return (
          <GenreSelector 
            user={user}
            onComplete={handleInterestsComplete}
          />
        );

      case 'recommendations':
        return (
          <Recommendations 
            user={user}
            onViewPredictions={handleViewPredictions}
          />
        );

      case 'predictions':
        return (
          <PredictionResults 
            user={user}
            onBack={() => setCurrentView('recommendations')}
          />
        );

      default:
        return (
          <Login 
            onLogin={handleLogin} 
            onSwitchToRegister={() => setCurrentView('register')} 
          />
        );
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <div className="header-content">
          <h1>🚀 AI Content Predictor</h1>
          <p>Advanced Regional Content Suggestions with AI-Powered Predictions</p>

          {user && (
            <div className="user-info">
              <span className="user-name">👤 {user.username}</span>
              <span className="user-location">
                🌍 {user.state ? `${user.state}, ${user.nationality}` : user.nationality}
              </span>
              {user.profile_completed && (
                <span className="profile-status">✅ Profile Complete</span>
              )}
            </div>
          )}
        </div>
      </header>

      <main className="app-main">
        {loading ? (
          <div className="loading-overlay">
            <div className="loading-spinner"></div>
            <p>Loading...</p>
          </div>
        ) : (
          renderCurrentView()
        )}
      </main>

      <footer className="app-footer">
        <p>© 2025 AI Content Predictor - Enhanced Regional Topic Suggester v2.0</p>
      </footer>
    </div>
  );
}

export default App;
