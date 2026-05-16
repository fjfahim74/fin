import { useTheme } from '../../context/ThemeContext';
import { useDevTest } from '../../context/DevTestContext';
import { getWeatherIcon, formatHumidity, formatPressure, formatVisibility } from '../../utils/weatherMappings';
import WeatherAnimation from '../WeatherAnimation/WeatherAnimation';
import './WeatherCard.css';

const WeatherCard = ({ weather }) => {
  const { tempUnit, windUnit } = useTheme();
  const { simulatedWeather } = useDevTest();

  // Use simulated weather for animation if set
  const weatherId = simulatedWeather || weather?.weather?.[0]?.id || 800;

  const convertTemp = (celsius) => {
    if (tempUnit === 'fahrenheit') {
      return Math.round((celsius * 9/5) + 32);
    }
    return Math.round(celsius);
  };

  const tempUnitSymbol = tempUnit === 'fahrenheit' ? '°F' : '°C';

  if (!weather) {
    return (
      <div className="weather-card empty">
        <div className="empty-state">
          <div className="empty-icon-wrapper">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z" />
            </svg>
          </div>
          <p>Search for a city to see weather</p>
          <span>Try "London" or "New York"</span>
        </div>
      </div>
    );
  }

  const { name, main, weather: weatherData, visibility, sys } = weather;
  const currentWeather = weatherData[0];
  const weatherEmoji = getWeatherIcon(weatherId, false);
  const temp = convertTemp(main.temp);
  const conditionText = simulatedWeather ? getConditionFromId(simulatedWeather) : currentWeather.description;
  const feelsLike = convertTemp(main.feels_like);
  const isNightTime = simulatedWeather ? false : (sys.sunrise && sys.sunset ? (Date.now() / 1000 < sys.sunrise || Date.now() / 1000 > sys.sunset) : false);

  return (
    <div className="weather-card">
      <div className="card-header">
        <div className="location-wrapper">
          <div className="location-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </div>
          <div className="location-info">
            <span className="location-name">{name}, {sys.country}</span>
          </div>
        </div>
        <button className="card-menu-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="1" />
            <circle cx="12" cy="5" r="1" />
            <circle cx="12" cy="19" r="1" />
          </svg>
        </button>
      </div>

      <div className="weather-main">
        <div className="temp-section">
          <div className="temp-display">
            <span className="temp-value">{temp}</span>
            <span className="temp-unit">{tempUnitSymbol}</span>
          </div>
          <div className="temp-details">
            <span className="feels-like">Feels like {feelsLike}{tempUnitSymbol}</span>
          </div>
        </div>
        <div className="weather-visual">
          <WeatherAnimation weatherId={weatherId} isNight={isNightTime} />
          <span className="condition-label">{conditionText}</span>
        </div>
      </div>

      <div className="weather-stats">
        <div className="stat-item">
          <div className="stat-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
            </svg>
          </div>
          <div className="stat-content">
            <span className="stat-value">{formatHumidity(main.humidity)}</span>
            <span className="stat-label">Humidity</span>
          </div>
        </div>
        <div className="stat-item">
          <div className="stat-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" />
            </svg>
          </div>
          <div className="stat-content">
            <span className="stat-value">{formatWindSpeed(weather.wind?.speed || 0, windUnit)}</span>
            <span className="stat-label">Wind</span>
          </div>
        </div>
        <div className="stat-item">
          <div className="stat-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
          </div>
          <div className="stat-content">
            <span className="stat-value">{formatPressure(main.pressure)}</span>
            <span className="stat-label">Pressure</span>
          </div>
        </div>
        <div className="stat-item">
          <div className="stat-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </div>
          <div className="stat-content">
            <span className="stat-value">{formatVisibility(visibility)}</span>
            <span className="stat-label">Visibility</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const formatWindSpeed = (speed, unit) => {
  let value = speed;
  let label = 'm/s';
  if (unit === 'kmh') {
    value = speed * 3.6;
    label = 'km/h';
  } else if (unit === 'mph') {
    value = speed * 2.237;
    label = 'mph';
  }
  return `${value.toFixed(1)} ${label}`;
};

const getConditionFromId = (id) => {
  switch (id) {
    case 800: return 'clear sky';
    case 801: return 'few clouds';
    case 802: return 'scattered clouds';
    case 803: return 'broken clouds';
    case 804: return 'overcast clouds';
    case 500: return 'light rain';
    case 501: return 'moderate rain';
    case 502: return 'heavy rain';
    case 200: return 'thunderstorm';
    case 600: return 'light snow';
    case 601: return 'snow';
    case 701: return 'mist';
    case 711: return 'smoke';
    default: return 'clear sky';
  }
};

export default WeatherCard;