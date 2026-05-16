import { useMemo } from 'react';
import { getWeatherAnimationType } from '../../utils/weatherMappings';
import './WeatherAnimation.css';

const WeatherAnimation = ({ weatherId, isNight }) => {
  const animationType = useMemo(() => getWeatherAnimationType(weatherId), [weatherId]);

  const renderAnimation = () => {
    switch (animationType) {
      case 'clear':
        return <ClearAnimation isNight={isNight} />;
      case 'cloudy':
        return <CloudyAnimation />;
      case 'rain':
        return <RainAnimation />;
      case 'thunderstorm':
        return <ThunderstormAnimation />;
      case 'snow':
        return <SnowAnimation />;
      case 'mist':
        return <MistAnimation />;
      default:
        return <DefaultAnimation />;
    }
  };

  return (
    <div className="weather-animation-wrapper">
      {renderAnimation()}
    </div>
  );
};

const ClearAnimation = ({ isNight }) => (
  <div className="animation clear-animation">
    {isNight ? (
      <>
        <div className="moon">
          <div className="moon-surface"></div>
          <div className="crater crater-1"></div>
          <div className="crater crater-2"></div>
          <div className="crater crater-3"></div>
        </div>
        <div className="stars">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="star" style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`
            }}></div>
          ))}
        </div>
      </>
    ) : (
      <>
        <div className="sun">
          <div className="sun-core"></div>
          <div className="sun-rays">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="ray" style={{ transform: `rotate(${i * 45}deg)` }}></div>
            ))}
          </div>
        </div>
        <div className="particles">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="particle" style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`
            }}></div>
          ))}
        </div>
      </>
    )}
  </div>
);

const CloudyAnimation = () => (
  <div className="animation cloudy-animation">
    <div className="cloud cloud-1">
      <div className="cloud-body"></div>
    </div>
    <div className="cloud cloud-2">
      <div className="cloud-body"></div>
    </div>
    <div className="cloud cloud-3">
      <div className="cloud-body"></div>
    </div>
  </div>
);

const RainAnimation = () => (
  <div className="animation rain-animation">
    <div className="rain-cloud">
      <div className="cloud-body"></div>
    </div>
    <div className="rain-drops">
      {[...Array(12)].map((_, i) => (
        <div key={i} className="rain-drop" style={{
          left: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 1.5}s`
        }}>
          <div className="drop"></div>
        </div>
      ))}
    </div>
  </div>
);

const ThunderstormAnimation = () => (
  <div className="animation thunder-animation">
    <div className="storm-cloud">
      <div className="cloud-body dark"></div>
    </div>
    <div className="lightning">
      <div className="bolt"></div>
    </div>
    <div className="rain-drops">
      {[...Array(8)].map((_, i) => (
        <div key={i} className="rain-drop" style={{
          left: `${Math.random() * 100}%`,
          animationDelay: `${Math.random()}s`
        }}>
          <div className="drop"></div>
        </div>
      ))}
    </div>
  </div>
);

const SnowAnimation = () => (
  <div className="animation snow-animation">
    <div className="snow-cloud">
      <div className="cloud-body"></div>
    </div>
    <div className="snowflakes">
      {[...Array(15)].map((_, i) => (
        <div key={i} className="snowflake" style={{
          left: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 4}s`,
          fontSize: `${10 + Math.random() * 8}px`
        }}>❄</div>
      ))}
    </div>
  </div>
);

const MistAnimation = () => (
  <div className="animation mist-animation">
    <div className="mist-layer mist-1"></div>
    <div className="mist-layer mist-2"></div>
    <div className="mist-layer mist-3"></div>
  </div>
);

const DefaultAnimation = () => (
  <div className="animation default-animation">
    <div className="default-icon">🌤️</div>
  </div>
);

export default WeatherAnimation;