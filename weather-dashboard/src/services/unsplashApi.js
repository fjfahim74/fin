const UNSPLASH_ACCESS_KEY = 'KsOhd6BDYW4-Hd_JxPWakO8TJQe5U_f1kM59GK3IhrA';
const UNSPLASH_BASE_URL = 'https://api.unsplash.com';

export const searchCityPhotos = async (cityName) => {
  try {
    const response = await fetch(
      `${UNSPLASH_BASE_URL}/search/photos?query=${encodeURIComponent(cityName)}&per_page=1&orientation=landscape`,
      {
        headers: {
          Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error('Failed to fetch photos');
    }

    const data = await response.json();
    if (data.results && data.results.length > 0) {
      return {
        url: data.results[0].urls.regular,
        thumbnail: data.results[0].urls.thumb,
        photographer: data.results[0].user.name,
        photographerUrl: data.results[0].user.links.html,
        alt: data.results[0].alt_description,
      };
    }
    return null;
  } catch (error) {
    console.error('Unsplash API error:', error);
    return null;
  }
};

export const searchCountryPhotos = async (countryName) => {
  try {
    const response = await fetch(
      `${UNSPLASH_BASE_URL}/search/photos?query=${encodeURIComponent(countryName)}&per_page=1&orientation=landscape&content_filter=high`,
      {
        headers: {
          Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error('Failed to fetch photos');
    }

    const data = await response.json();
    if (data.results && data.results.length > 0) {
      return {
        url: data.results[0].urls.regular,
        thumbnail: data.results[0].urls.thumb,
        photographer: data.results[0].user.name,
        photographerUrl: data.results[0].user.links.html,
      };
    }
    return null;
  } catch (error) {
    console.error('Unsplash API error:', error);
    return null;
  }
};

export const searchWeatherPhotos = async (weatherCondition, cityName) => {
  const query = `${weatherCondition} ${cityName || 'weather'}`;
  try {
    const response = await fetch(
      `${UNSPLASH_BASE_URL}/search/photos?query=${encodeURIComponent(query)}&per_page=1&orientation=landscape`,
      {
        headers: {
          Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error('Failed to fetch photos');
    }

    const data = await response.json();
    if (data.results && data.results.length > 0) {
      return data.results[0].urls.regular;
    }
    return null;
  } catch (error) {
    console.error('Unsplash API error:', error);
    return null;
  }
};