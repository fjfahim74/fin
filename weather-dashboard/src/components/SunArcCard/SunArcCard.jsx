import React, { useState, useEffect } from 'react';
import { useWeatherContext } from '../../context/WeatherContext';
import './SunArcCard.css';

const SunArcCard = () => {
  const { currentWeather } = useWeatherContext();

  if (!currentWeather?.sys) {
    return null;
  }

  const sunrise = currentWeather.sys.sunrise;
  const sunset = currentWeather.sys.sunset;
  const timezone = currentWeather.timezone;

  const formatTime = (timestamp) => {
    if (!timezone) return '--:--';
    const now = new Date();
    const utcTime = now.getTime() + (now.getTimezoneOffset() * 60000);
    const localTime = new Date(utcTime + (timezone * 1000) + (timestamp * 1000));
    return localTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getSunPosition = () => {
    const now = new Date();
    const utcTime = now.getTime() + (now.getTimezoneOffset() * 60000);
    const currentTimestamp = Math.floor((utcTime - (new Date().setFullYear(1970, 0, 1))) / 1000) + (timezone || 0);
    if (currentTimestamp < sunrise) return 0;
    if (currentTimestamp > sunset) return 1;
    return (currentTimestamp - sunrise) / (sunset - sunrise);
  };

  const [sunPos, setSunPos] = useState(getSunPosition());

  useEffect(() => {
    const timer = setInterval(() => {
      setSunPos(getSunPosition());
    }, 1000);
    return () => clearInterval(timer);
  }, [timezone]);

  // Semi-circle arc calculation
  const progress = sunPos;
  const angle = (1 - progress) * Math.PI; // 0 at right, PI at left

  return (
    <div className="sun-arc-card">
      <div className="arc-header">
        <span className="arc-title">Sun Position</span>
      </div>

      <div className="arc-visual">
        <svg viewBox="0 0 200 110" className="arc-svg">
          <defs>
            <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ff9500" />
              <stop offset="50%" stopColor="#ffd700" />
              <stop offset="100%" stopColor="#ff6b35" />
            </linearGradient>
          </defs>

          {/* Ground */}
          <line x1="20" y1="90" x2="180" y2="90" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeLinecap="round" />

          {/* Arc track */}
          <path
            d="M 25 90 A 75 75 0 0 1 175 90"
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="8"
            strokeLinecap="round"
          />

          {/* Progress arc - use stroke-dasharray for partial fill */}
          <path
            d="M 25 90 A 75 75 0 0 1 175 90"
            fill="none"
            stroke="url(#arcGrad)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={`${progress * 235.6} 235.6`}
            className="progress-arc"
          />

          {/* Sun on arc - positioned using trig */}
          <g transform={`translate(${175 - (progress * 150)}, ${90 - (Math.sin(progress * Math.PI) * 75)})`}>
            <circle r="16" fill="rgba(255,215,0,0.3)" className="sun-glow-outer" />
            <circle r="10" fill="rgba(255,215,0,0.6)" className="sun-glow" />
            <circle r="6" fill="#ffd700" />
          </g>
        </svg>

        <div className="arc-times">
          <div className="arc-time left">
            <span>🌅</span>
            <span>{formatTime(sunrise)}</span>
          </div>
          <div className="arc-time right">
            <span>{formatTime(sunset)}</span>
            <span>🌇</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SunArcCard;