import { useTheme } from '../../context/ThemeContext';
import './AirQualityCard.css';

const AirQualityCard = ({ weather }) => {
  const { windUnit } = useTheme();

  const convertWind = (ms) => {
    if (windUnit === 'kmh') return (ms * 3.6).toFixed(1);
    if (windUnit === 'mph') return (ms * 2.237).toFixed(1);
    return ms.toFixed(1);
  };

  const getWindUnitLabel = () => {
    if (windUnit === 'kmh') return 'km/h';
    if (windUnit === 'mph') return 'mph';
    return 'm/s';
  };

  const getAQILevel = (pm25) => {
    if (pm25 <= 50) return { level: 'Good', color: '#10b981', bg: 'rgba(16, 185, 129, 0.15)', description: 'Air quality is satisfactory' };
    if (pm25 <= 100) return { level: 'Moderate', color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.15)', description: 'Acceptable air quality' };
    if (pm25 <= 150) return { level: 'Unhealthy (Sensitive)', color: '#f97316', bg: 'rgba(249, 115, 22, 0.15)', description: 'Sensitive groups may experience effects' };
    if (pm25 <= 200) return { level: 'Unhealthy', color: '#ef4444', bg: 'rgba(239, 68, 68, 0.15)', description: 'Everyone may experience effects' };
    if (pm25 <= 300) return { level: 'Very Unhealthy', color: '#8b5cf6', bg: 'rgba(139, 92, 246, 0.15)', description: 'Health alert' };
    return { level: 'Hazardous', color: '#7f1d1d', bg: 'rgba(127, 29, 29, 0.15)', description: 'Emergency conditions' };
  };

  const windDirection = weather?.wind?.deg || 0;
  const getWindDirection = (deg) => {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    return directions[Math.round(deg / 45) % 8];
  };

  const mockPM25 = 42;
  const aqi = getAQILevel(mockPM25);
  const windSpeed = weather?.wind?.speed || 3.5;

  return (
    <div className="air-quality-card">
      <div className="aq-header">
        <div className="aq-title-wrapper">
          <h3 className="aq-title">Air Quality</h3>
          <span className="aq-index">PM 2.5</span>
        </div>
        <button className="aq-info-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 16v-4M12 8h.01" />
          </svg>
        </button>
      </div>

      <div className="aq-main">
        <div className="aq-value-container">
          <span className="aq-value" style={{ color: aqi.color }}>{mockPM25}</span>
          <span className="aq-unit">μg/m³</span>
        </div>
        <div className="aq-wind">
          <div className="wind-compass">
            <svg viewBox="0 0 24 24" style={{ transform: `rotate(${windDirection}deg)` }}>
              <path d="M12 2v20M12 2l4 4M12 2l-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
            </svg>
          </div>
          <div className="wind-info">
            <span className="wind-dir">{getWindDirection(windDirection)}</span>
            <span className="wind-speed">{convertWind(windSpeed)} {getWindUnitLabel()}</span>
          </div>
        </div>
      </div>

      <div className="aq-indicator" style={{ background: aqi.bg }}>
        <div className="indicator-bar">
          <div className="indicator-track">
            <div className="indicator-fill" style={{
              width: `${Math.min((mockPM25 / 300) * 100, 100)}%`,
              background: `linear-gradient(90deg, ${aqi.color}, ${aqi.color}dd)`
            }}></div>
          </div>
        </div>
        <div className="indicator-labels">
          <span className="aqi-level" style={{ color: aqi.color }}>{aqi.level}</span>
          <span className="aqi-desc">{aqi.description}</span>
        </div>
      </div>

      <div className="aq-scale">
        <div className="scale-item">
          <span className="scale-dot" style={{ background: '#10b981' }}></span>
          <span className="scale-label">Good</span>
        </div>
        <div className="scale-item">
          <span className="scale-dot" style={{ background: '#f59e0b' }}></span>
          <span className="scale-label">Mod</span>
        </div>
        <div className="scale-item">
          <span className="scale-dot" style={{ background: '#ef4444' }}></span>
          <span className="scale-label">Unhealthy</span>
        </div>
        <div className="scale-item">
          <span className="scale-dot" style={{ background: '#8b5cf6' }}></span>
          <span className="scale-label">Hazardous</span>
        </div>
      </div>
    </div>
  );
};

export default AirQualityCard;