import { useState } from 'react';
import SearchBar from '../SearchBar/SearchBar';
import './Header.css';

const Header = ({ onSearch, isLoading }) => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo-container">
          <div className="logo-icon">
            <svg viewBox="0 0 50 50" className="weather-icon-svg">
              <defs>
                <linearGradient id="sunGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#f5af19" />
                  <stop offset="100%" stopColor="#f12711" />
                </linearGradient>
              </defs>
              <circle cx="25" cy="25" r="12" fill="url(#sunGradient)" />
              <g className="sun-rays">
                {[...Array(8)].map((_, i) => (
                  <line
                    key={i}
                    x1="25"
                    y1="8"
                    x2="25"
                    y2="4"
                    stroke="#f5af19"
                    strokeWidth="2"
                    strokeLinecap="round"
                    transform={`rotate(${i * 45} 25 25)`}
                  />
                ))}
              </g>
              <path
                d="M 10 38 Q 15 35 20 38 T 30 38 T 40 38"
                fill="none"
                stroke="#00d4ff"
                strokeWidth="2"
                opacity="0.6"
              />
            </svg>
          </div>
          <h1 className="logo-text">WeatherFlow</h1>
        </div>

        <SearchBar onSearch={onSearch} isLoading={isLoading} />
      </div>
    </header>
  );
};

export default Header;