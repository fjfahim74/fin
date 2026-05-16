import { createContext, useContext, useCallback } from 'react';
import useWeather from '../hooks/useWeather';
import useSearchHistory from '../hooks/useSearchHistory';

const WeatherContext = createContext(null);

export const WeatherProvider = ({ children }) => {
  const {
    currentWeather,
    forecast,
    countryInfo,
    isLoading,
    error,
    searchCity,
    clearData,
  } = useWeather();

  const {
    history,
    addToHistory,
    removeFromHistory,
    clearHistory,
  } = useSearchHistory();

  const handleSearch = useCallback(async (city) => {
    try {
      const result = await searchCity(city);
      if (result) {
        addToHistory(result.city, result.country);
      }
      return result;
    } catch (err) {
      throw err;
    }
  }, [searchCity, addToHistory]);

  const value = {
    currentWeather,
    forecast,
    countryInfo,
    isLoading,
    error,
    searchCity: handleSearch,
    clearData,
    history,
    removeFromHistory,
    clearHistory,
  };

  return (
    <WeatherContext.Provider value={value}>
      {children}
    </WeatherContext.Provider>
  );
};

export const useWeatherContext = () => {
  const context = useContext(WeatherContext);
  if (!context) {
    throw new Error('useWeatherContext must be used within a WeatherProvider');
  }
  return context;
};

export default WeatherContext;