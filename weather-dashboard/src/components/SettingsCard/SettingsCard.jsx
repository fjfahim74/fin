import { useTheme } from '../../context/ThemeContext';
import './SettingsCard.css';

const SettingsCard = () => {
  const { themeMode, setTheme, tempUnit, setTempUnit, timeFormat, setTimeFormat, windUnit, setWindUnit } = useTheme();

  const handleTempUnitChange = (unit) => setTempUnit(unit);
  const handleTimeFormatChange = (format) => setTimeFormat(format);
  const handleWindUnitChange = (unit) => setWindUnit(unit);

  return (
    <div className="settings-card">
      <div className="settings-header">
        <div className="settings-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="3" />
            <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
          </svg>
        </div>
        <h2 className="settings-title">Settings</h2>
      </div>

      <div className="settings-content">
        <div className="settings-section">
          <h3 className="section-title">Appearance</h3>
          <div className="setting-row">
            <span className="setting-label">Theme</span>
            <div className="theme-buttons">
              <button
                className={`theme-btn ${themeMode === 'light' ? 'active' : ''}`}
                onClick={() => setTheme('light')}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              </button>
              <button
                className={`theme-btn ${themeMode === 'dark' ? 'active' : ''}`}
                onClick={() => setTheme('dark')}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              </button>
              <button
                className={`theme-btn ${themeMode === 'weather' ? 'active' : ''}`}
                onClick={() => setTheme('weather')}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="settings-section">
          <h3 className="section-title">Preferences</h3>

          <div className="setting-row">
            <span className="setting-label">Temperature</span>
            <div className="toggle-buttons">
              <button
                className={`toggle-btn ${tempUnit === 'celsius' ? 'active' : ''}`}
                onClick={() => handleTempUnitChange('celsius')}
              >
                °C
              </button>
              <button
                className={`toggle-btn ${tempUnit === 'fahrenheit' ? 'active' : ''}`}
                onClick={() => handleTempUnitChange('fahrenheit')}
              >
                °F
              </button>
            </div>
          </div>

          <div className="setting-row">
            <span className="setting-label">Time</span>
            <div className="toggle-buttons">
              <button
                className={`toggle-btn ${timeFormat === '12h' ? 'active' : ''}`}
                onClick={() => handleTimeFormatChange('12h')}
              >
                12h
              </button>
              <button
                className={`toggle-btn ${timeFormat === '24h' ? 'active' : ''}`}
                onClick={() => handleTimeFormatChange('24h')}
              >
                24h
              </button>
            </div>
          </div>

          <div className="setting-row">
            <span className="setting-label">Wind</span>
            <div className="toggle-buttons">
              <button
                className={`toggle-btn ${windUnit === 'kmh' ? 'active' : ''}`}
                onClick={() => handleWindUnitChange('kmh')}
              >
                km/h
              </button>
              <button
                className={`toggle-btn ${windUnit === 'mph' ? 'active' : ''}`}
                onClick={() => handleWindUnitChange('mph')}
              >
                mph
              </button>
              <button
                className={`toggle-btn ${windUnit === 'ms' ? 'active' : ''}`}
                onClick={() => handleWindUnitChange('ms')}
              >
                m/s
              </button>
            </div>
          </div>
        </div>

        <div className="settings-section">
          <h3 className="section-title">About</h3>
          <div className="about-box">
            <p className="app-name">WeatherFlow</p>
            <p className="app-version">Version 1.0.0</p>
            <p className="app-desc">Real-time weather forecasts and beautiful visualizations.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsCard;