import { getWeatherIcon } from '../../utils/weatherMappings';
import './TomorrowWeatherCard.css';

const TomorrowWeatherCard = ({ forecast }) => {
  const tomorrow = forecast?.[1] || null;

  const cityName = "Alam Barzah";
  const temp = tomorrow ? Math.round((tomorrow.temp_max + tomorrow.temp_min) / 2) : 20;
  const condition = tomorrow?.description || "Rainy";
  const weatherIcon = tomorrow ? getWeatherIcon(tomorrow.weather?.id || 500, false) : "🌧️";

  return (
    <div className="tomorrow-weather-card">
      <div className="tomorrow-header">
        <div className="tomorrow-label-group">
          <span className="tomorrow-label">Tomorrow</span>
          <span className="tomorrow-date">Feb 17, 2026</span>
        </div>
        <span className="tomorrow-city">{cityName}</span>
      </div>

      <div className="tomorrow-content">
        <div className="tomorrow-main">
          <div className="tomorrow-temp">
            <span className="temp-value">{temp}</span>
            <span className="temp-unit">°C</span>
          </div>
          <div className="tomorrow-condition">
            <span className="condition-icon">{weatherIcon}</span>
            <span className="condition-text">{condition}</span>
          </div>
        </div>
      </div>

      <div className="tomorrow-art">
        <div className="art-clouds">
          <span className="cloud">☁️</span>
          <span className="cloud">☁️</span>
        </div>
        <div className="art-figure">
          <div className="umbrella"></div>
          <div className="person"></div>
        </div>
      </div>
    </div>
  );
};

export default TomorrowWeatherCard;