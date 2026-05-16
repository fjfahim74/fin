import './Loading.css';

const Loading = ({ message = 'Loading weather data...' }) => {
  return (
    <div className="loading-container">
      <div className="loading-animation">
        <div className="weather-loader">
          <div className="cloud-loader"></div>
          <div className="sun-loader"></div>
          <div className="rain-loader">
            <div className="drop"></div>
            <div className="drop"></div>
            <div className="drop"></div>
          </div>
        </div>
      </div>
      <p className="loading-message">{message}</p>
    </div>
  );
};

export default Loading;