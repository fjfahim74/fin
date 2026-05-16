import { useState, useEffect } from 'react';
import { useWeatherContext } from '../../context/WeatherContext';
import { searchCityPhotos } from '../../services/unsplashApi';
import './CityBackground.css';

const CityBackground = () => {
  const { currentWeather } = useWeatherContext();
  const [backgroundImage, setBackgroundImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchBackground = async () => {
      if (!currentWeather?.name) {
        setBackgroundImage(null);
        return;
      }

      setIsLoading(true);
      try {
        const imageData = await searchCityPhotos(currentWeather.name);
        setBackgroundImage(imageData);
      } catch (error) {
        console.error('Error fetching background:', error);
        setBackgroundImage(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBackground();
  }, [currentWeather?.name]);

  if (!backgroundImage || isLoading) return null;

  return (
    <div className="city-background">
      <img src={backgroundImage.url} alt={backgroundImage.alt || 'City'} className="bg-image" />
      <div className="bg-overlay"></div>
      <div className="bg-credit">
        Photo by <a href={backgroundImage.photographerUrl} target="_blank" rel="noopener noreferrer">{backgroundImage.photographer}</a> on Unsplash
      </div>
    </div>
  );
};

export default CityBackground;