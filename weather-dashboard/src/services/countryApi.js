import { COUNTRY_API_BASE, COUNTRY_ENDPOINTS, API_PARAMS } from '../utils/constants';

// Check if input is a 2-letter country code
const isCountryCode = (input) => {
  return input && input.length === 2 && /^[A-Za-z]{2}$/.test(input);
};

export const fetchCountryByName = async (countryInput) => {
  if (!countryInput) {
    throw new Error('COUNTRY_NOT_FOUND');
  }

  let url;
  let params = new URLSearchParams({
    fields: API_PARAMS.fields,
  });

  // If it's a 2-letter code, use the alpha endpoint
  if (isCountryCode(countryInput)) {
    url = `${COUNTRY_API_BASE}${COUNTRY_ENDPOINTS.byCode}/${encodeURIComponent(countryInput.toUpperCase())}`;
  } else {
    // Otherwise use name endpoint
    url = `${COUNTRY_API_BASE}${COUNTRY_ENDPOINTS.byName}/${encodeURIComponent(countryInput)}`;
  }

  try {
    const response = await fetch(`${url}?${params}`);

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('COUNTRY_NOT_FOUND');
      }
      throw new Error('API_ERROR');
    }

    const data = await response.json();

    // For alpha endpoint, returns object; for name endpoint, returns array
    if (data.cca2 || (Array.isArray(data) && data.length > 0)) {
      return Array.isArray(data) ? data[0] : data;
    }

    throw new Error('COUNTRY_NOT_FOUND');
  } catch (error) {
    if (error.message === 'COUNTRY_NOT_FOUND' || error.message === 'API_ERROR') {
      throw error;
    }
    throw new Error('NETWORK_ERROR');
  }
};

export const extractCountryInfo = (countryData) => {
  if (!countryData) return null;

  // Get flag image URL from API - use svg for better quality
  const flagUrl = countryData.flags?.svg || countryData.flags?.png || null;

  console.log('extractCountryInfo - flags:', countryData.flags);
  console.log('extractCountryInfo - flagUrl:', flagUrl);

  return {
    name: countryData.name?.common || countryData.name || null,
    cca2: countryData.cca2 || null,
    flagUrl: flagUrl,
    flag: flagUrl,
    capital: countryData.capital ? countryData.capital[0] : null,
    population: countryData.population || null,
    currencies: countryData.currencies || {},
    languages: countryData.languages || {},
    region: countryData.region || null,
    subregion: countryData.subregion || null,
    tld: countryData.tld ? countryData.tld[0] : null,
    borders: countryData.borders || [],
    area: countryData.area || null,
  };
};