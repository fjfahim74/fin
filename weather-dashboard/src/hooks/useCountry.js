import { useState, useCallback } from 'react';
import { fetchCountryByName, extractCountryInfo } from '../services/countryApi';
import { ERROR_MESSAGES } from '../utils/constants';

export const useCountry = () => {
  const [countryInfo, setCountryInfo] = useState(null);
  const [isLoadingCountry, setIsLoadingCountry] = useState(false);
  const [countryError, setCountryError] = useState(null);

  const loadCountry = useCallback(async (countryCode) => {
    if (!countryCode) {
      setCountryInfo(null);
      return null;
    }

    setIsLoadingCountry(true);
    setCountryError(null);

    try {
      const countryData = await fetchCountryByName(countryCode);
      const extracted = extractCountryInfo(countryData);
      setCountryInfo(extracted);
      return extracted;
    } catch (err) {
      const errorMessage = ERROR_MESSAGES[err.message] || ERROR_MESSAGES.UNKNOWN_ERROR;
      setCountryError(errorMessage);
      setCountryInfo(null);
      return null;
    } finally {
      setIsLoadingCountry(false);
    }
  }, []);

  const clearCountry = useCallback(() => {
    setCountryInfo(null);
    setCountryError(null);
  }, []);

  return {
    countryInfo,
    isLoadingCountry,
    countryError,
    loadCountry,
    clearCountry,
  };
};

export default useCountry;