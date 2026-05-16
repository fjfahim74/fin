import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const ThemeContext = createContext(null);

const LIGHT_THEME = {
  '--bg-primary': '#f8fafc',
  '--bg-secondary': '#ffffff',
  '--bg-card': '#ffffff',
  '--bg-card-hover': '#f1f5f9',
  '--text-primary': '#0f172a',
  '--text-secondary': '#475569',
  '--text-muted': '#94a3b8',
  '--border': 'rgba(0, 0, 0, 0.18)',
  '--border-active': 'rgba(0, 212, 255, 0.6)',
};

const DARK_THEME = {
  '--bg-primary': '#0a0e17',
  '--bg-secondary': '#121829',
  '--bg-card': '#1a2035',
  '--bg-card-hover': '#222942',
  '--text-primary': '#ffffff',
  '--text-secondary': '#8892a4',
  '--text-muted': '#5a6378',
  '--border': 'rgba(255, 255, 255, 0.06)',
  '--border-active': 'rgba(0, 212, 255, 0.3)',
};

const WEATHER_THEMES = {
  clear: {
    '--bg-primary': '#fff7ed',
    '--bg-secondary': '#ffffff',
    '--bg-card': '#ffffff',
    '--bg-card-hover': '#fff7ed',
    '--text-primary': '#1c1917',
    '--text-secondary': '#57534e',
    '--text-muted': '#a8a29e',
    '--border': 'rgba(251, 146, 60, 0.15)',
    '--border-active': 'rgba(251, 146, 60, 0.4)',
    type: 'warm',
  },
  cloudy: {
    '--bg-primary': '#f1f5f9',
    '--bg-secondary': '#ffffff',
    '--bg-card': '#ffffff',
    '--bg-card-hover': '#e2e8f0',
    '--text-primary': '#1e293b',
    '--text-secondary': '#475569',
    '--text-muted': '#94a3b8',
    '--border': 'rgba(100, 116, 139, 0.15)',
    '--border-active': 'rgba(100, 116, 139, 0.4)',
    type: 'cool',
  },
  rain: {
    '--bg-primary': '#0f172a',
    '--bg-secondary': '#1e293b',
    '--bg-card': '#1e293b',
    '--bg-card-hover': '#334155',
    '--text-primary': '#f1f5f9',
    '--text-secondary': '#94a3b8',
    '--text-muted': '#64748b',
    '--border': 'rgba(56, 189, 248, 0.15)',
    '--border-active': 'rgba(56, 189, 248, 0.4)',
    type: 'cool',
  },
  thunderstorm: {
    '--bg-primary': '#18181b',
    '--bg-secondary': '#27272a',
    '--bg-card': '#27272a',
    '--bg-card-hover': '#3f3f46',
    '--text-primary': '#fafafa',
    '--text-secondary': '#a1a1aa',
    '--text-muted': '#71717a',
    '--border': 'rgba(168, 85, 247, 0.2)',
    '--border-active': 'rgba(168, 85, 247, 0.5)',
    type: 'dark',
  },
  snow: {
    '--bg-primary': '#f0f9ff',
    '--bg-secondary': '#ffffff',
    '--bg-card': '#ffffff',
    '--bg-card-hover': '#e0f2fe',
    '--text-primary': '#0c4a6e',
    '--text-secondary': '#0369a1',
    '--text-muted': '#0ea5e9',
    '--border': 'rgba(14, 165, 233, 0.15)',
    '--border-active': 'rgba(14, 165, 233, 0.4)',
    type: 'cold',
  },
  default: DARK_THEME,
};

const getWeatherThemeType = (weatherId) => {
  if (!weatherId) return 'default';
  if (weatherId >= 200 && weatherId < 300) return 'thunderstorm';
  if (weatherId >= 300 && weatherId < 600) return 'rain';
  if (weatherId >= 600 && weatherId < 700) return 'snow';
  if (weatherId >= 700 && weatherId < 800) return 'cloudy';
  if (weatherId === 800) return 'clear';
  if (weatherId > 800) return 'cloudy';
  return 'default';
};

export const ThemeProvider = ({ children }) => {
  const [themeMode, setThemeMode] = useState(() => {
    const saved = localStorage.getItem('weatherflow_theme_mode');
    return saved || 'dark';
  });
  const [customTheme, setCustomTheme] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  const [tempUnit, setTempUnit] = useState(() => localStorage.getItem('weatherflow_temp_unit') || 'celsius');
  const [timeFormat, setTimeFormat] = useState(() => localStorage.getItem('weatherflow_time_format') || '12h');
  const [windUnit, setWindUnit] = useState(() => localStorage.getItem('weatherflow_wind_unit') || 'kmh');

  useEffect(() => {
    localStorage.setItem('weatherflow_theme_mode', themeMode);
  }, [themeMode]);

  useEffect(() => {
    localStorage.setItem('weatherflow_temp_unit', tempUnit);
  }, [tempUnit]);

  useEffect(() => {
    localStorage.setItem('weatherflow_time_format', timeFormat);
  }, [timeFormat]);

  useEffect(() => {
    localStorage.setItem('weatherflow_wind_unit', windUnit);
  }, [windUnit]);

  const applyTheme = useCallback((theme, mode) => {
    const root = document.documentElement;
    Object.entries(theme).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });

    // Add/remove body class for CSS targeting
    if (mode === 'light') {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
  }, []);

  useEffect(() => {
    if (themeMode === 'light') {
      applyTheme(LIGHT_THEME, 'light');
    } else if (themeMode === 'dark') {
      applyTheme(DARK_THEME, 'dark');
    } else if (themeMode === 'weather' && customTheme) {
      applyTheme(customTheme, customTheme.type === 'warm' || customTheme.type === 'cool' ? 'light' : 'dark');
    } else if (themeMode === 'weather' && !customTheme) {
      applyTheme(DARK_THEME, 'dark');
    }
  }, [themeMode, customTheme, applyTheme]);

  const updateWeatherTheme = useCallback((weatherId) => {
    if (themeMode === 'weather') {
      const weatherType = getWeatherThemeType(weatherId);
      const theme = WEATHER_THEMES[weatherType] || WEATHER_THEMES.default;
      setCustomTheme(theme);
    }
  }, [themeMode]);

  const setTheme = useCallback((mode) => {
    setThemeMode(mode);
    if (mode !== 'weather') {
      setCustomTheme(null);
    }
    setIsOpen(false);
  }, []);

  const toggleDropdown = useCallback(() => {
    setIsOpen(prev => !prev);
  }, []);

  const value = {
    themeMode,
    setTheme,
    isOpen,
    setIsOpen,
    toggleDropdown,
    updateWeatherTheme,
    weatherThemes: WEATHER_THEMES,
    tempUnit,
    setTempUnit,
    timeFormat,
    setTimeFormat,
    windUnit,
    setWindUnit,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export default ThemeContext;