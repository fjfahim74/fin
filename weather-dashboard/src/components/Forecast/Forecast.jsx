import { formatTemperature, formatDayName, isNightTime } from '../../utils/weatherMappings';
import './Forecast.css';

const Forecast = ({ forecast }) => {
  if (!forecast || forecast.length === 0) return null;

  return (
    <div className="forecast">
      <h3 className="forecast-title">5-Day Forecast</h3>
      <div className="forecast-cards">
        {forecast.map((day, index) => (
          <div
            key={day.dt}
            className="forecast-card"
            style={{ animationDelay: `${0.6 + index * 0.1}s` }}
          >
            <span className="forecast-day">{formatDayName(day.dt)}</span>
            <div className="forecast-icon">
              {getWeatherEmoji(day.weather.id, day.dt, day.weather.description)}
            </div>
            <div className="forecast-temps">
              <span className="temp-high">{formatTemperature(day.temp_max)}</span>
              <span className="temp-low">{formatTemperature(day.temp_min)}</span>
            </div>
            <span className="forecast-desc">{day.description}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const getWeatherEmoji = (weatherId, dt, description) => {
  const nightTime = isNightTime(dt - 86400, dt);

  if (weatherId >= 200 && weatherId < 300) return '⛈️';
  if (weatherId >= 300 && weatherId < 400) return '🌧️';
  if (weatherId >= 500 && weatherId < 600) return '🌧️';
  if (weatherId >= 600 && weatherId < 700) return '❄️';
  if (weatherId >= 700 && weatherId < 800) return '🌫️';
  if (weatherId === 800) return nightTime ? '🌙' : '☀️';
  if (weatherId > 800) return '☁️';

  return '🌤️';
};

export default Forecast;