import { createContext, useContext, useState } from 'react';

const DevTestContext = createContext(null);

export const DevTestProvider = ({ children }) => {
  const [simulatedWeather, setSimulatedWeather] = useState(null);

  const weatherOptions = [
    { id: null, label: 'None (Real)', icon: '🚫' },
    { id: 800, label: 'Clear', icon: '☀️' },
    { id: 801, label: 'Few Clouds', icon: '⛅' },
    { id: 802, label: 'Scattered Clouds', icon: '☁️' },
    { id: 803, label: 'Broken Clouds', icon: '☁️' },
    { id: 804, label: 'Overcast', icon: '☁️' },
    { id: 500, label: 'Light Rain', icon: '🌧️' },
    { id: 501, label: 'Moderate Rain', icon: '🌧️' },
    { id: 502, label: 'Heavy Rain', icon: '🌧️' },
    { id: 200, label: 'Thunderstorm', icon: '⛈️' },
    { id: 600, label: 'Light Snow', icon: '🌨️' },
    { id: 601, label: 'Snow', icon: '❄️' },
    { id: 701, label: 'Mist', icon: '🌫️' },
    { id: 711, label: 'Smoke', icon: '🌫️' },
  ];

  const setWeather = (weatherId) => {
    setSimulatedWeather(weatherId);
  };

  const value = {
    simulatedWeather,
    setWeather,
    weatherOptions,
  };

  return (
    <DevTestContext.Provider value={value}>
      {children}
    </DevTestContext.Provider>
  );
};

export const useDevTest = () => {
  const context = useContext(DevTestContext);
  if (!context) {
    throw new Error('useDevTest must be used within a DevTestProvider');
  }
  return context;
};

export default DevTestContext;