import { useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { getWeatherIcon } from '../../utils/weatherMappings';
import './WeatherPrediction.css';

const WeatherPrediction = ({ forecast }) => {
  const [expanded, setExpanded] = useState(false);
  const { tempUnit } = useTheme();

  const convertTemp = (celsius) => {
    if (tempUnit === 'fahrenheit') {
      return Math.round((celsius * 9/5) + 32);
    }
    return Math.round(celsius);
  };

  const getUnit = () => tempUnit === 'fahrenheit' ? '°F' : '°C';

  const predictions = (forecast || []).slice(0, expanded ? 10 : 5).map((day, index) => ({
    day: index === 0 ? 'Today' : new Date(day.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' }),
    icon: getWeatherIcon(day.weather?.id || 800, false),
    description: day.description || 'Clear',
    high: convertTemp(day.temp_max),
    low: convertTemp(day.temp_min),
  }));

  if (predictions.length === 0) {
    const defaultPredictions = [
      { day: 'Today', icon: '☀️', description: 'Sunny', high: 28, low: 22 },
      { day: 'Mon', icon: '⛅', description: 'Cloudy', high: 26, low: 20 },
      { day: 'Tue', icon: '🌧️', description: 'Rain', high: 24, low: 19 },
      { day: 'Wed', icon: '⛅', description: 'Partly Cloudy', high: 27, low: 21 },
      { day: 'Thu', icon: '☀️', description: 'Sunny', high: 29, low: 23 },
    ];
    return <WeatherPredictionList predictions={defaultPredictions} onToggle={() => {}} expanded={false} unit={getUnit()} />;
  }

  return <WeatherPredictionList predictions={predictions} onToggle={() => setExpanded(!expanded)} expanded={expanded} unit={getUnit()} />;
};

const WeatherPredictionList = ({ predictions, onToggle, expanded, unit }) => {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'short' });
  const currentDayIndex = predictions.findIndex(p => p.day === 'Today' || p.day === today);

  return (
    <div className="weather-prediction">
      <div className="prediction-header">
        <h3 className="prediction-title">5-Day Forecast</h3>
        <button className="expand-btn" onClick={onToggle}>
          {expanded ? 'Show Less' : 'Next 5 Days'}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points={expanded ? "18,15 12,9 6,15" : "6,9 12,15 18,9"} />
          </svg>
        </button>
      </div>

      <div className="prediction-list">
        {predictions.map((pred, index) => (
          <div key={index} className={`prediction-item ${index === currentDayIndex ? 'active' : ''}`}>
            <span className="pred-day">{pred.day}</span>
            <div className="pred-icon-wrapper">
              <span className="pred-icon">{pred.icon}</span>
            </div>
            <div className="pred-desc-wrapper">
              <span className="pred-desc">{pred.description}</span>
            </div>
            <div className="pred-temps">
              <span className="temp-high">{pred.high}{unit}</span>
              <div className="temp-bar-wrapper">
                <div className="temp-bar">
                  <div className="temp-fill" style={{ width: `${Math.min(((pred.high - pred.low) / 20) * 100, 100)}%` }}></div>
                </div>
              </div>
              <span className="temp-low">{pred.low}{unit}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeatherPrediction;