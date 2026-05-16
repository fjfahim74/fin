export const API_KEY = '4d8fb5b93d4af21d66a2948710284366';

export const WEATHER_API_BASE = 'https://api.openweathermap.org/data/2.5';

export const COUNTRY_API_BASE = 'https://restcountries.com/v3.1';

export const WEATHER_ENDPOINTS = {
  current: '/weather',
  forecast: '/forecast',
};

export const COUNTRY_ENDPOINTS = {
  byName: '/name',
  byCode: '/alpha',
};

export const API_PARAMS = {
  units: 'metric',
  fields: 'name,flags,cca2,capital,population,currencies,languages,region,subregion',
};

export const STORAGE_KEY = 'weather_search_history';

export const MAX_HISTORY_ITEMS = 10;

export const DEBOUNCE_DELAY = 300;

export const WEATHER_CODES = {
  CLEAR: [800],
  CLOUDS: [801, 802, 803, 804],
  RAIN: [500, 501, 502, 503, 504, 511, 520, 521, 522, 531],
  DRIZZLE: [300, 301, 302, 310, 311, 312, 313, 314, 321],
  THUNDERSTORM: [200, 201, 202, 210, 211, 212, 221, 230, 231, 232],
  SNOW: [600, 601, 602, 611, 612, 613, 615, 616, 620, 621, 622],
  MIST: [701, 711, 721, 731, 741, 751, 761, 762],
  FOG: [741],
  HAZE: [721],
  DUST: [731, 751, 761],
  SAND: [701, 751],
  ASH: [762],
  SQUALL: [771],
  TORNADO: [781],
};

export const ANIMATION_TYPES = {
  CLEAR: 'clear',
  CLOUDY: 'cloudy',
  RAIN: 'rain',
  THUNDERSTORM: 'thunderstorm',
  SNOW: 'snow',
  MIST: 'mist',
  DEFAULT: 'default',
};

export const ERROR_MESSAGES = {
  CITY_NOT_FOUND: 'City not found. Please check the spelling and try again.',
  NETWORK_ERROR: 'Unable to connect. Please check your internet connection.',
  API_ERROR: 'Weather service is temporarily unavailable. Please try again later.',
  UNKNOWN_ERROR: 'Something went wrong. Please try again.',
};

export const LOADING_MESSAGES = {
  FETCHING_WEATHER: 'Fetching weather data...',
  FETCHING_COUNTRY: 'Loading country information...',
};