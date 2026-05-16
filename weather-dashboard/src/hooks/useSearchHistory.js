import { useState, useEffect, useCallback } from 'react';
import { STORAGE_KEY, MAX_HISTORY_ITEMS } from '../utils/constants';
import { localStorageUtil } from '../utils/helpers';

export const useSearchHistory = () => {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const storedHistory = localStorageUtil.get(STORAGE_KEY, []);
    setHistory(storedHistory);
  }, []);

  const addToHistory = useCallback((cityName, countryCode) => {
    setHistory((prev) => {
      const filtered = prev.filter(
        (item) => item.name.toLowerCase() !== cityName.toLowerCase()
      );

      const newItem = {
        name: cityName,
        country: countryCode || '',
        timestamp: Date.now(),
      };

      const updated = [newItem, ...filtered].slice(0, MAX_HISTORY_ITEMS);
      localStorageUtil.set(STORAGE_KEY, updated);
      return updated;
    });
  }, []);

  const removeFromHistory = useCallback((timestamp) => {
    setHistory((prev) => {
      const filtered = prev.filter((item) => item.timestamp !== timestamp);
      localStorageUtil.set(STORAGE_KEY, filtered);
      return filtered;
    });
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    localStorageUtil.remove(STORAGE_KEY);
  }, []);

  return {
    history,
    addToHistory,
    removeFromHistory,
    clearHistory,
  };
};

export default useSearchHistory;