import WeatherAnimation from '../WeatherAnimation/WeatherAnimation';
import {
  formatTemperature,
  formatHumidity,
  formatWindSpeed,
  formatPressure,
  formatVisibility,
  getTimeFromTimestamp,
  isNightTime,
} from '../../utils/weatherMappings';
import './CurrentWeather.css';

const CurrentWeather = ({ weather }) => {
  if (!weather) return null;

  const {
    name,
    sys,
    main,
    weather: weatherData,
    wind,
    visibility,
    clouds,
    dt,
  } = weather;

  const currentWeatherData = weatherData[0];
  const nightTime = isNightTime(sys.sunrise, sys.sunset);

  const stats = [
    {
      icon: '💧',
      label: 'Humidity',
      value: formatHumidity(main.humidity),
    },
    {
      icon: '💨',
      label: 'Wind',
      value: formatWindSpeed(wind.speed),
    },
    {
      icon: '🌡️',
      label: 'Feels Like',
      value: formatTemperature(main.feels_like),
    },
    {
      icon: '📊',
      label: 'Pressure',
      value: formatPressure(main.pressure),
    },
    {
      icon: '👁️',
      label: 'Visibility',
      value: formatVisibility(visibility),
    },
    {
      icon: '☁️',
      label: 'Clouds',
      value: formatHumidity(clouds.clouds),
    },
  ];

  return (
    <div className="current-weather">
      <WeatherAnimation
        weatherId={currentWeatherData.id}
        isNight={nightTime}
      />

      <div className="weather-content">
        <div className="location-info">
          <h2 className="city-name">{name}</h2>
          <span className="country-code">{sys.country}</span>
        </div>

        <div className="temperature-section">
          <span className="temperature">{formatTemperature(main.temp)}</span>
          <span className="weather-description">{currentWeatherData.description}</span>
        </div>

        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="stat-item"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <span className="stat-icon">{stat.icon}</span>
              <div className="stat-info">
                <span className="stat-label">{stat.label}</span>
                <span className="stat-value">{stat.value}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="sun-times">
          <div className="sun-item">
            <span className="sun-label">🌅 Sunrise</span>
            <span className="sun-value">{getTimeFromTimestamp(sys.sunrise)}</span>
          </div>
          <div className="sun-item">
            <span className="sun-label">🌇 Sunset</span>
            <span className="sun-value">{getTimeFromTimestamp(sys.sunset)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;