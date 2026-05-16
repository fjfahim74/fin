import { useMemo } from 'react';
import { getWeatherIcon } from '../../utils/weatherMappings';
import './TemperatureGraph.css';

const TemperatureGraph = ({ forecast }) => {
  const timeSlots = useMemo(() => {
    if (!forecast || forecast.length === 0) {
      return [
        { time: '6AM', temp: 18, icon: '🌅' },
        { time: '12PM', temp: 24, icon: '☀️' },
        { time: '6PM', temp: 21, icon: '🌇' },
        { time: '12AM', temp: 17, icon: '🌙' },
      ];
    }

    return forecast.slice(0, 4).map((day, index) => ({
      time: ['6AM', '12PM', '6PM', '12AM'][index] || `Day ${index + 1}`,
      temp: Math.round((day.temp_max + day.temp_min) / 2),
      icon: getWeatherIcon(day.weather?.id || 800, index >= 2),
    }));
  }, [forecast]);

  const minTemp = Math.min(...timeSlots.map(s => s.temp)) - 2;
  const maxTemp = Math.max(...timeSlots.map(s => s.temp)) + 2;
  const range = maxTemp - minTemp;

  const getYPosition = (temp) => {
    return ((maxTemp - temp) / range) * 100;
  };

  const pathD = timeSlots
    .map((slot, i) => {
      const x = (i / (timeSlots.length - 1)) * 100;
      const y = getYPosition(slot.temp);
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');

  const areaD = `${pathD} L 100 100 L 0 100 Z`;

  return (
    <div className="temperature-graph">
      <div className="graph-header">
        <h3 className="graph-title">Temperature Today</h3>
        <div className="graph-legend">
          <span className="legend-item">
            <span className="legend-dot" style={{ background: 'var(--accent-primary)' }}></span>
            Temperature
          </span>
        </div>
      </div>

      <div className="graph-container">
        <div className="graph-y-axis">
          <span className="axis-label">{maxTemp}°</span>
          <span className="axis-label">{Math.round((maxTemp + minTemp) / 2)}°</span>
          <span className="axis-label">{minTemp}°</span>
        </div>

        <div className="graph-area">
          <svg viewBox="0 0 100 100" className="graph-svg" preserveAspectRatio="none">
            <defs>
              <linearGradient id="tempGradientNew" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#00d4ff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={areaD} fill="url(#tempGradientNew)" />
            <path d={pathD} fill="none" stroke="#00d4ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>

          <div className="graph-points">
            {timeSlots.map((slot, i) => (
              <div
                key={i}
                className="graph-point"
                style={{ left: `${(i / (timeSlots.length - 1)) * 100}%`, top: `${getYPosition(slot.temp)}%` }}
              >
                <div className="point-dot"></div>
                <div className="point-tooltip">
                  <span className="tooltip-temp">{slot.temp}°</span>
                </div>
              </div>
            ))}
          </div>

          <div className="graph-labels">
            {timeSlots.map((slot, i) => (
              <div key={i} className="time-label" style={{ left: `${(i / (timeSlots.length - 1)) * 100}%` }}>
                <span className="label-icon">{slot.icon}</span>
                <span className="label-time">{slot.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemperatureGraph;