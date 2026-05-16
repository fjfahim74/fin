export const formatPopulation = (population) => {
  if (!population) return 'N/A';
  return population.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

export const formatCurrency = (currencies) => {
  if (!currencies || Object.keys(currencies).length === 0) return 'N/A';

  return Object.values(currencies)
    .map((currency) => `${currency.name} (${currency.symbol})`)
    .join(', ');
};

export const formatLanguages = (languages) => {
  if (!languages || Object.keys(languages).length === 0) return 'N/A';

  return Object.values(languages).join(', ');
};

export const extractCountryName = (countryData) => {
  if (!countryData || !countryData.name) return null;
  return countryData.name.common;
};

export const getCountryFromCity = (cityCountry) => {
  if (!cityCountry) return null;

  const commonMappings = {
    'United States': 'United States of America',
    'USA': 'United States of America',
    'US': 'United States of America',
    'United Kingdom': 'United Kingdom',
    'UK': 'United Kingdom',
    'Russia': 'Russia',
    'Russian Federation': 'Russia',
    'South Korea': 'South Korea',
    'Korea': 'South Korea',
    'North Korea': 'North Korea',
    'Czech Republic': 'Czechia',
    'Czechia': 'Czechia',
    'Iran': 'Iran',
    'Syria': 'Syria',
    'Venezuela': 'Venezuela',
    'Bolivia': 'Bolivia',
    'Tanzania': 'Tanzania',
    'Congo': 'Democratic Republic of the Congo',
  };

  return commonMappings[cityCountry] || cityCountry;
};

export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

export const classNames = (...classes) => {
  return classes.filter(Boolean).join(' ');
};

export const generateId = () => {
  return Math.random().toString(36).substr(2, 9);
};

export const capitalizeFirst = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
};

export const capitalizeWords = (str) => {
  if (!str) return '';
  return str
    .split(' ')
    .map((word) => capitalizeFirst(word))
    .join(' ');
};

export const getTimeFromTimestamp = (timestamp) => {
  const date = new Date(timestamp * 1000);
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

export const localStorageUtil = {
  get: (key, defaultValue = []) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return defaultValue;
    }
  },

  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Error writing to localStorage:', error);
    }
  },

  remove: (key) => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Error removing from localStorage:', error);
    }
  },
};