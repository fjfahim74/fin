import { useState, useEffect } from 'react';
import { WeatherProvider, useWeatherContext } from './context/WeatherContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { DevTestProvider } from './context/DevTestContext';
import DashboardHeader from './components/DashboardHeader/DashboardHeader';
import Sidebar from './components/Sidebar/Sidebar';
import WeatherCard from './components/WeatherCard/WeatherCard';
import AirQualityCard from './components/AirQualityCard/AirQualityCard';
import SunWeatherCard from './components/SunWeatherCard/SunWeatherCard';
import CountryInfoCard from './components/CountryInfoCard/CountryInfoCard';
import WeatherPrediction from './components/WeatherPrediction/WeatherPrediction';
import SunTimesCard from './components/SunTimesCard/SunTimesCard';
import TodayPrediction from './components/TodayPrediction/TodayPrediction';
import CalendarCard from './components/CalendarCard/CalendarCard';
import SettingsCard from './components/SettingsCard/SettingsCard';
import DevTestCard from './components/DevTestCard/DevTestCard';
import CityBackground from './components/CityBackground/CityBackground';
import ErrorMessage from './components/ErrorMessage/ErrorMessage';
import Loading from './components/Loading/Loading';
import './App.css';

const DashboardContent = () => {
  const { currentWeather, forecast, countryInfo, isLoading, error, searchCity } = useWeatherContext();
  const { updateWeatherTheme, themeMode } = useTheme();
  const [activeNav, setActiveNav] = useState('home');

  useEffect(() => {
    if (currentWeather && currentWeather.weather && themeMode === 'weather') {
      const weatherId = currentWeather.weather[0].id;
      updateWeatherTheme(weatherId);
    }
  }, [currentWeather, themeMode, updateWeatherTheme]);

  const handleSearch = async (city) => {
    try {
      await searchCity(city);
    } catch (err) {
      console.error('Search error:', err);
    }
  };

  const handleNavigate = (id) => {
    setActiveNav(id);
    console.log('Navigating to:', id);
  };

  return (
    <div className="app">
      <CityBackground />

      <DashboardHeader onSearch={handleSearch} isLoading={isLoading} userName="Jack" />

      <div className="app-layout">
        <Sidebar onNavigate={handleNavigate} />

        <main className="main-content">
          {isLoading && <Loading message="Fetching weather data..." />}

          {error && <ErrorMessage message={error} />}

          {!isLoading && !error && (
            <div className="dashboard-grid">
              {activeNav === 'settings' ? (
                <div className="settings-view">
                  <SettingsCard />
                </div>
              ) : activeNav === 'devtest' ? (
                <div className="devtest-view">
                  <DevTestCard />
                </div>
              ) : activeNav === 'calendar' ? (
                <div className="calendar-view">
                  <CalendarCard />
                </div>
              ) : (
                <>
                  <div className="dashboard-left">
                    <div className="top-section">
                      <div className="main-weather-col">
                        <WeatherCard weather={currentWeather} />
                        <WeatherPrediction forecast={forecast} />
                      </div>
                      <div className="side-widgets">
                        <SunTimesCard />
                        <AirQualityCard weather={currentWeather} />
                        <TodayPrediction />
                      </div>
                    </div>
                  </div>

                  <div className="dashboard-right">
                    <SunWeatherCard />
                    <CountryInfoCard country={countryInfo} />
                  </div>
                </>
              )}
            </div>
          )}

          {!currentWeather && !isLoading && !error && (
            <div className="empty-dashboard">
              <div className="empty-illustration">
                <svg viewBox="0 0 200 200" fill="none">
                  <circle cx="100" cy="100" r="80" stroke="rgba(0, 212, 255, 0.2)" strokeWidth="2" />
                  <circle cx="100" cy="100" r="60" stroke="rgba(0, 212, 255, 0.15)" strokeWidth="2" />
                  <path d="M100 50 L100 150 M50 100 L150 100" stroke="url(#emptyGrad)" strokeWidth="2" strokeLinecap="round" />
                  <defs>
                    <linearGradient id="emptyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00d4ff" />
                      <stop offset="100%" stopColor="#a855f7" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <h2 className="empty-title">Welcome to WeatherFlow</h2>
              <p className="empty-text">Search for any city to get real-time weather data, forecasts, and more.</p>
              <p className="empty-hint">Try searching for "London", "New York", or "Tokyo"</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <ThemeProvider>
      <DevTestProvider>
        <WeatherProvider>
          <DashboardContent />
        </WeatherProvider>
      </DevTestProvider>
    </ThemeProvider>
  );
};

export default App;