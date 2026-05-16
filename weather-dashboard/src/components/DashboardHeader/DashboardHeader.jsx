import { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import './DashboardHeader.css';

const DashboardHeader = ({ userName = "Jack", onSearch, isLoading }) => {
  const { themeMode, setTheme, isOpen, setIsOpen, toggleDropdown } = useTheme();
  const [locating, setLocating] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    const input = e.target.elements.searchInput;
    if (input.value.trim()) {
      onSearch(input.value.trim());
      input.value = '';
    }
  };

  const handleLocationClick = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser');
      return;
    }

    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        if (onSearch) {
          onSearch(`${latitude},${longitude}`);
        }
        setLocating(false);
      },
      (error) => {
        alert('Unable to get your location. Please enable location access.');
        setLocating(false);
      }
    );
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const themes = [
    { id: 'light', icon: '☀️', label: 'Light', desc: 'Clean & bright' },
    { id: 'dark', icon: '🌙', label: 'Dark', desc: 'Easy on eyes' },
    { id: 'weather', icon: '🌤️', label: 'Weather', desc: 'Auto-adaptive' },
  ];

  const currentTheme = themes.find(t => t.id === themeMode);

  return (
    <header className="dashboard-header">
      <div className="header-left">
        <div className="page-title">
          <h1 className="title-text">Dashboard</h1>
          <span className="title-subtitle">{getGreeting()}, {userName}</span>
        </div>
      </div>

      <div className="header-center">
        <form className="search-form" onSubmit={handleSearch}>
          <div className="search-wrapper">
            <button type="button" className="location-btn" onClick={handleLocationClick} title="Use my location" disabled={locating}>
              {locating ? (
                <div className="loading-dots">
                  <span></span><span></span><span></span>
                </div>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              )}
            </button>
            <input
              type="text"
              name="searchInput"
              placeholder="Search city, location..."
              className="search-input"
              disabled={isLoading}
            />
            <button type="submit" className="search-btn" title="Search" disabled={isLoading}>
              {isLoading ? (
                <div className="loading-dots">
                  <span></span><span></span><span></span>
                </div>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21l-4.35-4.35" />
                </svg>
              )}
            </button>
          </div>
        </form>
      </div>

      <div className="header-right">
        <button className="header-action-btn" title="Notifications">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
          <span className="notification-badge">3</span>
        </button>

        <div className="theme-selector">
          <button className="theme-btn" onClick={toggleDropdown} title="Change theme">
            <span className="theme-icon">{currentTheme?.icon}</span>
          </button>

          {isOpen && (
            <div className="theme-dropdown">
              <div className="dropdown-header">
                <span className="dropdown-title">Choose Theme</span>
                <button className="close-btn" onClick={() => setIsOpen(false)}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="theme-options">
                {themes.map((theme) => (
                  <button
                    key={theme.id}
                    className={`theme-option ${themeMode === theme.id ? 'active' : ''}`}
                    onClick={() => setTheme(theme.id)}
                  >
                    <span className="option-icon">{theme.icon}</span>
                    <div className="option-content">
                      <span className="option-label">{theme.label}</span>
                      <span className="option-desc">{theme.desc}</span>
                    </div>
                    {themeMode === theme.id && (
                      <span className="check-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <polyline points="20,6 9,17 4,12" />
                        </svg>
                      </span>
                    )}
                  </button>
                ))}
              </div>
              {themeMode === 'weather' && (
                <div className="weather-theme-info">
                  <span className="info-icon">💡</span>
                  <span className="info-text">Theme automatically changes based on current weather conditions</span>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="profile-menu">
          <div className="profile-avatar">
            <span className="avatar-initials">JG</span>
          </div>
          <div className="profile-info">
            <span className="profile-name">{userName} Grealish</span>
            <span className="profile-role">Pro Member</span>
          </div>
          <svg className="profile-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="6,9 12,15 18,9" />
          </svg>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;