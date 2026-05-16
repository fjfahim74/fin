import { useState, useCallback } from 'react';
import { fetchCurrentWeather, fetchForecast, processForecastData } from '../services/weatherApi';
import { fetchCountryByName, extractCountryInfo } from '../services/countryApi';
import { ERROR_MESSAGES } from '../utils/constants';

export const useWeather = () => {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [countryInfo, setCountryInfo] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchCity = useCallback(async (city) => {
    if (!city || city.trim() === '') {
      setError('Please enter a city name.');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const [weatherData, forecastData] = await Promise.all([
        fetchCurrentWeather(city),
        fetchForecast(city),
      ]);

      setCurrentWeather(weatherData);

      const processedForecast = processForecastData(forecastData);
      setForecast(processedForecast);

      if (weatherData.sys && weatherData.sys.country) {
        try {
          const countryData = await fetchCountryByName(weatherData.sys.country);
          const extractedCountry = extractCountryInfo(countryData);
          setCountryInfo(extractedCountry);
        } catch (countryError) {
          console.warn('Could not fetch country info:', countryError);
          setCountryInfo(null);
        }
      } else {
        setCountryInfo(null);
      }

      return {
        city: weatherData.name,
        country: weatherData.sys.country,
      };
    } catch (err) {
      const errorMessage = ERROR_MESSAGES[err.message] || ERROR_MESSAGES.UNKNOWN_ERROR;
      setError(errorMessage);
      setCurrentWeather(null);
      setForecast([]);
      setCountryInfo(null);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearData = useCallback(() => {
    setCurrentWeather(null);
    setForecast([]);
    setCountryInfo(null);
    setError(null);
  }, []);

  return {
    currentWeather,
    forecast,
    countryInfo,
    isLoading,
    error,
    searchCity,
    clearData,
  };
};

export default useWeather;