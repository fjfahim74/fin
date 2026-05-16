import { WEATHER_CODES, ANIMATION_TYPES } from './constants';

export const getWeatherAnimationType = (weatherId) => {
  const id = Math.floor(weatherId / 100) * 100;

  if (WEATHER_CODES.THUNDERSTORM.includes(weatherId)) {
    return ANIMATION_TYPES.THUNDERSTORM;
  }
  if (WEATHER_CODES.SNOW.includes(weatherId)) {
    return ANIMATION_TYPES.SNOW;
  }
  if (WEATHER_CODES.RAIN.includes(weatherId)) {
    return ANIMATION_TYPES.RAIN;
  }
  if (WEATHER_CODES.DRIZZLE.includes(weatherId)) {
    return ANIMATION_TYPES.RAIN;
  }
  if (WEATHER_CODES.MIST.includes(weatherId) || WEATHER_CODES.FOG.includes(weatherId)) {
    return ANIMATION_TYPES.MIST;
  }
  if (WEATHER_CODES.CLOUDS.includes(weatherId)) {
    return ANIMATION_TYPES.CLOUDY;
  }
  if (WEATHER_CODES.CLEAR.includes(weatherId)) {
    return ANIMATION_TYPES.CLEAR;
  }

  return ANIMATION_TYPES.DEFAULT;
};

export const getWeatherIcon = (weatherId, isNight = false) => {
  const id = Math.floor(weatherId / 100) * 100;

  if (weatherId >= 200 && weatherId < 300) return '⛈️';
  if (weatherId >= 300 && weatherId < 400) return '🌧️';
  if (weatherId >= 500 && weatherId < 600) return '🌧️';
  if (weatherId >= 600 && weatherId < 700) return '❄️';
  if (weatherId >= 700 && weatherId < 800) return '🌫️';
  if (weatherId === 800) return isNight ? '🌙' : '☀️';
  if (weatherId > 800) return isNight ? '☁️' : '☁️';

  return '☀️';
};

export const getWeatherGradient = (weatherId) => {
  const type = getWeatherAnimationType(weatherId);

  const gradients = {
    [ANIMATION_TYPES.CLEAR]: 'linear-gradient(135deg, #f5af19 0%, #f12711 100%)',
    [ANIMATION_TYPES.CLOUDY]: 'linear-gradient(135deg, #636fa4 0%, #e8cbc0 100%)',
    [ANIMATION_TYPES.RAIN]: 'linear-gradient(135deg, #203a43 0%, #2c5364 100%)',
    [ANIMATION_TYPES.THUNDERSTORM]: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
    [ANIMATION_TYPES.SNOW]: 'linear-gradient(135deg, #83a4d4 0%, #b6fbff 100%)',
    [ANIMATION_TYPES.MIST]: 'linear-gradient(135deg, #757f9a 0%, #d7dde8 100%)',
    [ANIMATION_TYPES.DEFAULT]: 'linear-gradient(135deg, #00d4ff 0%, #a855f7 100%)',
  };

  return gradients[type] || gradients.default;
};

export const formatTemperature = (temp, unit = '°C') => {
  return `${Math.round(temp)}${unit}`;
};

export const formatWindSpeed = (speed) => {
  return `${speed.toFixed(1)} m/s`;
};

export const formatHumidity = (humidity) => {
  return `${humidity}%`;
};

export const formatPressure = (pressure) => {
  return `${pressure} hPa`;
};

export const formatVisibility = (visibility) => {
  return `${(visibility / 1000).toFixed(1)} km`;
};

export const formatDate = (timestamp) => {
  const date = new Date(timestamp * 1000);
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
};

export const formatDayName = (timestamp) => {
  const date = new Date(timestamp * 1000);
  const today = new Date();

  if (date.toDateString() === today.toDateString()) {
    return 'Today';
  }

  return date.toLocaleDateString('en-US', { weekday: 'short' });
};

export const isNightTime = (sunrise, sunset) => {
  const now = Date.now() / 1000;
  return now < sunrise || now > sunset;
};

export const getTimeFromTimestamp = (timestamp) => {
  const date = new Date(timestamp * 1000);
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};