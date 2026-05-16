import { WEATHER_API_BASE, WEATHER_ENDPOINTS, API_KEY, API_PARAMS } from '../utils/constants';

export const fetchCurrentWeather = async (city) => {
  const url = `${WEATHER_API_BASE}${WEATHER_ENDPOINTS.current}`;
  const params = new URLSearchParams({
    appid: API_KEY,
    units: API_PARAMS.units,
  });

  // Check if it's coordinates (lat,lon format)
  const coordMatch = city.match(/^(-?\d+\.?\d*),(-?\d+\.?\d*)$/);
  if (coordMatch) {
    params.append('lat', coordMatch[1]);
    params.append('lon', coordMatch[2]);
  } else {
    params.append('q', city);
  }

  try {
    const response = await fetch(`${url}?${params}`);

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('CITY_NOT_FOUND');
      }
      throw new Error('API_ERROR');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    if (error.message === 'CITY_NOT_FOUND' || error.message === 'API_ERROR') {
      throw error;
    }
    throw new Error('NETWORK_ERROR');
  }
};

export const fetchForecast = async (city) => {
  const url = `${WEATHER_API_BASE}${WEATHER_ENDPOINTS.forecast}`;
  const params = new URLSearchParams({
    appid: API_KEY,
    units: API_PARAMS.units,
  });

  // Check if it's coordinates (lat,lon format)
  const coordMatch = city.match(/^(-?\d+\.?\d*),(-?\d+\.?\d*)$/);
  if (coordMatch) {
    params.append('lat', coordMatch[1]);
    params.append('lon', coordMatch[2]);
  } else {
    params.append('q', city);
  }

  try {
    const response = await fetch(`${url}?${params}`);

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('CITY_NOT_FOUND');
      }
      throw new Error('API_ERROR');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    if (error.message === 'CITY_NOT_FOUND' || error.message === 'API_ERROR') {
      throw error;
    }
    throw new Error('NETWORK_ERROR');
  }
};

export const processForecastData = (forecastData) => {
  if (!forecastData || !forecastData.list) {
    return [];
  }

  const dailyData = {};

  forecastData.list.forEach((item) => {
    const date = new Date(item.dt * 1000).toDateString();

    if (!dailyData[date]) {
      dailyData[date] = {
        dt: item.dt,
        temp_min: item.main.temp_min,
        temp_max: item.main.temp_max,
        weather: item.weather[0],
        humidity: item.main.humidity,
        wind: item.wind.speed,
        description: item.weather[0].description,
      };
    } else {
      dailyData[date].temp_min = Math.min(dailyData[date].temp_min, item.main.temp_min);
      dailyData[date].temp_max = Math.max(dailyData[date].temp_max, item.main.temp_max);
    }
  });

  const processedForecast = Object.values(dailyData)
    .slice(0, 5)
    .map((day) => ({
      dt: day.dt,
      temp_min: day.temp_min,
      temp_max: day.temp_max,
      weather: day.weather,
      humidity: day.humidity,
      wind: day.wind,
      description: day.description,
    }));

  return processedForecast;
};