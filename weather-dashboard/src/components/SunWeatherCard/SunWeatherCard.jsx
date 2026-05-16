import { useState } from 'react';
import { useWeatherContext } from '../../context/WeatherContext';
import './SunWeatherCard.css';

const SunWeatherCard = () => {
  const { currentWeather, history, searchCity, clearHistory } = useWeatherContext();
  const [showHistory, setShowHistory] = useState(true);

  const handleHistoryClick = (cityName) => {
    searchCity(cityName);
  };

  const handleClearHistory = () => {
    if (clearHistory) {
      clearHistory();
    }
  };

  return (
    <div className="sun-weather-card">
      <div className="recent-searches-box">
        <div className="box-header">
          <span className="box-title">Recent Searches</span>
          {history && history.length > 0 && (
            <button className="clear-btn" onClick={handleClearHistory}>Clear</button>
          )}
        </div>

        {history && history.length > 0 ? (
          <div className="search-history-grid">
            {history.slice(0, 6).map((item) => (
              <button
                key={item.timestamp}
                className="history-chip"
                onClick={() => handleHistoryClick(item.name)}
              >
                <span className="chip-icon">📍</span>
                <span className="chip-name">{item.name}</span>
                {item.country && <span className="chip-country">{item.country}</span>}
              </button>
            ))}
          </div>
        ) : (
          <div className="no-history">
            <span>🔍</span>
            <p>No recent searches</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SunWeatherCard;