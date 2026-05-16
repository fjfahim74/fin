import { useWeatherContext } from '../../context/WeatherContext';
import { useTheme } from '../../context/ThemeContext';
import './TodayPrediction.css';

const TodayPrediction = () => {
  const { currentWeather, forecast } = useWeatherContext();
  const { tempUnit } = useTheme();

  const convertTemp = (celsius) => {
    if (tempUnit === 'fahrenheit') {
      return Math.round((celsius * 9/5) + 32);
    }
    return Math.round(celsius);
  };

  const getUnit = () => tempUnit === 'fahrenheit' ? '°F' : '°C';

  const getPredictionData = () => {
    const now = new Date();
    const currentHour = now.getHours();

    const predictions = [];
    const conditions = [
      { icon: '☀️', text: 'Sunny', chance: 70 },
      { icon: '⛅', text: 'Partly Cloudy', chance: 60 },
      { icon: '🌧️', text: 'Light Rain', chance: 40 },
      { icon: '⛈️', text: 'Thunderstorm', chance: 20 },
      { icon: '🌙', text: 'Clear Night', chance: 80 },
    ];

    for (let i = 0; i < 6; i++) {
      const hour = (currentHour + i * 2) % 24;
      const isNight = hour < 6 || hour >= 20;
      const condition = isNight ? conditions[4] : conditions[i % 4];

      predictions.push({
        time: `${hour}:00`,
        icon: condition.icon,
        condition: condition.text,
        chance: condition.chance,
        temp: currentWeather?.main?.temp ? Math.round(currentWeather.main.temp + (Math.random() * 6 - 3)) : 24,
      });
    }

    return predictions;
  };

  const predictionData = getPredictionData();

  const getOverallPrediction = () => {
    if (!currentWeather?.weather?.[0]) {
      return { main: 'Clear', detail: 'Expect a pleasant day with mostly clear skies' };
    }

    const weatherId = currentWeather.weather[0].id;
    const description = currentWeather.weather[0].description;

    if (weatherId >= 200 && weatherId < 300) {
      return { main: 'Thunderstorm', detail: 'Watch for potential thunderstorms this afternoon' };
    }
    if (weatherId >= 300 && weatherId < 600) {
      return { main: 'Rainy', detail: 'Light to moderate rain expected throughout the day' };
    }
    if (weatherId >= 600 && weatherId < 700) {
      return { main: 'Snow', detail: 'Snow showers possible, stay warm' };
    }
    if (weatherId >= 700 && weatherId < 800) {
      return { main: 'Foggy', detail: 'Misty conditions with reduced visibility' };
    }
    if (weatherId === 800) {
      return { main: 'Clear', detail: 'Clear skies expected, perfect day for outdoor activities' };
    }
    return { main: 'Cloudy', detail: 'Partly cloudy with mild temperatures' };
  };

  const overall = getOverallPrediction();

  return (
    <div className="today-prediction-card">
      <div className="pred-header">
        <span className="pred-icon">🔮</span>
        <span className="pred-title">Today's Prediction</span>
      </div>

      <div className="pred-main">
        <div className="pred-icon-large">{currentWeather?.weather?.[0] ? getIconForId(currentWeather.weather[0].id) : '☀️'}</div>
        <div className="pred-text">
          <div className="pred-main-text">{overall.main}</div>
          <div className="pred-sub-text">{overall.detail}</div>
        </div>
      </div>

      <div className="pred-hours">
        {predictionData.map((hour, index) => (
          <div key={index} className="hour-item">
            <span className="hour-time">{hour.time}</span>
            <span className="hour-icon">{hour.icon}</span>
            <span className="hour-temp">{convertTemp(hour.temp)}{getUnit()}</span>
          </div>
        ))}
      </div>

      </div>
  );
};

const getIconForId = (id) => {
  if (!id) return '☀️';
  if (id >= 200 && id < 300) return '⛈️';
  if (id >= 300 && id < 600) return '🌧️';
  if (id >= 600 && id < 700) return '❄️';
  if (id >= 700 && id < 800) return '🌫️';
  if (id === 800) return '☀️';
  if (id > 800) return '☁️';
  return '☀️';
};

export default TodayPrediction;