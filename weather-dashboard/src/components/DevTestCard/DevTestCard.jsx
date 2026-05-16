import { useDevTest } from '../../context/DevTestContext';
import './DevTestCard.css';

const DevTestCard = () => {
  const { simulatedWeather, setWeather, weatherOptions } = useDevTest();

  return (
    <div className="devtest-card">
      <div className="devtest-header">
        <div className="devtest-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
          </svg>
        </div>
        <h2 className="devtest-title">Weather Simulator</h2>
      </div>

      <p className="devtest-desc">
        Test how the UI looks with different weather conditions. Your city data remains the same.
      </p>

      <div className="weather-grid">
        {weatherOptions.map((option) => (
          <button
            key={option.id ?? 'none'}
            className={`weather-btn ${simulatedWeather === option.id ? 'active' : ''}`}
            onClick={() => setWeather(option.id)}
          >
            <span className="weather-icon">{option.icon}</span>
            <span className="weather-label">{option.label}</span>
          </button>
        ))}
      </div>

      {simulatedWeather && (
        <div className="active-indicator">
          <span>Active: </span>
          <strong>
            {weatherOptions.find(o => o.id === simulatedWeather)?.label || 'Unknown'}
          </strong>
          <button className="clear-btn" onClick={() => setWeather(null)}>Clear</button>
        </div>
      )}
    </div>
  );
};

export default DevTestCard;