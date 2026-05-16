import { useState, useEffect, useCallback } from 'react';
import { searchCityPhotos, searchCountryPhotos } from '../services/unsplashApi';

export const useCityImage = (cityName, countryName) => {
  const [cityImage, setCityImage] = useState(null);
  const [countryImage, setCountryImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchImages = useCallback(async (city, country) => {
    if (!city && !country) return;

    setIsLoading(true);
    try {
      const [cityResult, countryResult] = await Promise.all([
        city ? searchCityPhotos(city) : Promise.resolve(null),
        country ? searchCountryPhotos(country) : Promise.resolve(null),
      ]);

      setCityImage(cityResult);
      setCountryImage(countryResult);
    } catch (error) {
      console.error('Error fetching images:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (cityName || countryName) {
      fetchImages(cityName, countryName);
    }
  }, [cityName, countryName, fetchImages]);

  const clearImages = useCallback(() => {
    setCityImage(null);
    setCountryImage(null);
  }, []);

  return {
    cityImage,
    countryImage,
    isLoading,
    refetch: () => fetchImages(cityName, countryName),
    clearImages,
  };
};

export default useCityImage;