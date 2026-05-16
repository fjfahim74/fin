import React, { useState, useEffect } from 'react';
import { useWeatherContext } from '../../context/WeatherContext';
import { useTheme } from '../../context/ThemeContext';
import './SunTimesCard.css';

const SunTimesCard = () => {
  const { currentWeather } = useWeatherContext();
  const { timeFormat } = useTheme();

  if (!currentWeather?.sys) {
    return (
      <div className="sun-times-card empty">
        <div className="empty-content">
          <div className="empty-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
          </div>
          <span>Search a city to see sun times</span>
        </div>
      </div>
    );
  }

  const sunrise = currentWeather.sys.sunrise;
  const sunset = currentWeather.sys.sunset;
  const timezone = currentWeather.timezone;

  const getLocalTime = () => {
    if (!timezone) return '--:--:--';
    const now = new Date();
    const utcTime = now.getTime() + (now.getTimezoneOffset() * 60000);
    const localTime = new Date(utcTime + (timezone * 1000));
    return localTime.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: timeFormat === '12h' });
  };

  const formatTime = (timestamp) => {
    if (!timestamp || !timezone) return '--:--';
    const totalSeconds = timestamp + timezone;
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    if (timeFormat === '24h') {
      return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
    }
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const hour12 = hours % 12 || 12;
    return `${hour12}:${String(minutes).padStart(2, '0')} ${ampm}`;
  };

  const getSunPosition = () => {
    if (!sunrise || !sunset || !timezone) return 0.5;
    const nowUTC = Math.floor(Date.now() / 1000);
    const nowInCity = nowUTC + timezone;
    const sunriseInCity = sunrise + timezone;
    const sunsetInCity = sunset + timezone;
    const dayLength = sunsetInCity - sunriseInCity;
    if (dayLength <= 0) return 0.5;
    const position = (nowInCity - sunriseInCity) / dayLength;
    if (position < 0) return 0;
    if (position > 1) return 1;
    return position;
  };

  const getDayLength = () => {
    const diff = sunset - sunrise;
    const hours = Math.floor(diff / 3600);
    const minutes = Math.floor((diff % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  const [currentTime, setCurrentTime] = useState('--:--:--');
  const [sunPos, setSunPos] = useState(0.5);

  useEffect(() => {
    setCurrentTime(getLocalTime());
    setSunPos(getSunPosition());
  }, [sunrise, sunset, timezone]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(getLocalTime());
      setSunPos(getSunPosition());
    }, 1000);
    return () => clearInterval(timer);
  }, [sunrise, sunset, timezone]);

  const isDaytime = sunPos > 0 && sunPos < 1;

  return (
    <div className="sun-times-card">
      <div className="card-header-section">
        <div className="title-section">
          <div className="sun-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2" />
            </svg>
          </div>
          <div className="title-text">
            <span className="title">Sun Times</span>
            <span className="subtitle">{isDaytime ? 'Daytime' : 'Nighttime'}</span>
          </div>
        </div>
        <div className="time-section">
          <span className="time-label">Local</span>
          <span className="time-display">{currentTime}</span>
        </div>
      </div>

      <div className="visual-section">
        <div className="sun-visual">
          <div className="sunrise-end">
            <span className="sun-emoji">🌅</span>
            <span className="time">{formatTime(sunrise)}</span>
          </div>

          <div className="arc-track">
            <div className="arc-fill" style={{ width: `${sunPos * 100}%` }}></div>
            <div className="sun-marker" style={{ left: `${sunPos * 100}%` }}>
              <div className="sun-dot"></div>
            </div>
          </div>

          <div className="sunset-end">
            <span className="time">{formatTime(sunset)}</span>
            <span className="sun-emoji">🌇</span>
          </div>
        </div>
      </div>

      <div className="details-section">
        <div className="detail-card">
          <div className="detail-icon sun">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 18a5 5 0 0 0-10 0" />
              <line x1="12" y1="9" x2="12" y2="2" />
              <line x1="4.22" y1="10.22" x2="5.64" y2="11.64" />
              <line x1="1" y1="18" x2="3" y2="18" />
              <line x1="21" y1="18" x2="23" y2="18" />
              <line x1="18.36" y1="11.64" x2="19.78" y2="10.22" />
            </svg>
          </div>
          <div className="detail-info">
            <span className="detail-label">Sunrise</span>
            <span className="detail-value">{formatTime(sunrise)}</span>
          </div>
        </div>

        <div className="detail-card">
          <div className="detail-icon moon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 18a5 5 0 0 0-10 0" />
              <line x1="12" y1="2" x2="12" y2="9" />
              <line x1="4.22" y1="10.22" x2="5.64" y2="11.64" />
              <line x1="1" y1="18" x2="3" y2="18" />
              <line x1="21" y1="18" x2="23" y2="18" />
              <line x1="18.36" y1="11.64" x2="19.78" y2="10.22" />
            </svg>
          </div>
          <div className="detail-info">
            <span className="detail-label">Sunset</span>
            <span className="detail-value">{formatTime(sunset)}</span>
          </div>
        </div>

        <div className="detail-card highlight">
          <div className="detail-icon clock">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12,6 12,12 16,14" />
            </svg>
          </div>
          <div className="detail-info">
            <span className="detail-label">Day Length</span>
            <span className="detail-value">{getDayLength()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SunTimesCard;