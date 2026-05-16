import { useState, useEffect } from 'react';
import { formatPopulation, formatCurrency, formatLanguages } from '../../utils/helpers';
import { searchCountryPhotos } from '../../services/unsplashApi';
import './CountryInfoCard.css';

const CountryInfoCard = ({ country }) => {
  const [countryImage, setCountryImage] = useState(null);

  // Get flag image URL from country data
  const getFlagUrl = () => {
    console.log('CountryInfoCard - country:', country);
    console.log('CountryInfoCard - flagUrl:', country?.flagUrl);
    console.log('CountryInfoCard - flag:', country?.flag);

    if (!country) return null;
    return country.flagUrl || country.flag || null;
  };

  useEffect(() => {
    const fetchCountryImage = async () => {
      if (!country?.name) {
        setCountryImage(null);
        return;
      }

      try {
        const imageData = await searchCountryPhotos(country.name);
        setCountryImage(imageData);
      } catch (error) {
        console.error('Error fetching country image:', error);
      }
    };

    fetchCountryImage();
  }, [country?.name]);

  if (!country) {
    return (
      <div className="country-info-card empty">
        <div className="empty-state">
          <span className="empty-icon">🏳️</span>
          <p>Search a city to see country info</p>
        </div>
      </div>
    );
  }

  const emergencyNumbers = {
    US: { number: '911', service: 'Emergency' },
    UK: { number: '999', service: 'Emergency' },
    EU: { number: '112', service: 'Emergency' },
    JP: { number: '110', service: 'Police' },
    AU: { number: '000', service: 'Emergency' },
    DE: { number: '112', service: 'Emergency' },
    FR: { number: '15', service: 'Medical' },
    IT: { number: '118', service: 'Medical' },
    ES: { number: '112', service: 'Emergency' },
    CA: { number: '911', service: 'Emergency' },
    MM: { number: '199', service: 'Emergency' },
    BD: { number: '999', service: 'Police' },
    IN: { number: '112', service: 'Emergency' },
    CN: { number: '110', service: 'Police' },
    BR: { number: '190', service: 'Police' },
    MX: { number: '911', service: 'Emergency' },
    default: { number: '112', service: 'Emergency' },
  };

  const getEmergencyInfo = (countryCode) => {
    if (!countryCode) return emergencyNumbers.default;
    const code = countryCode.toUpperCase();
    return emergencyNumbers[code] || emergencyNumbers.default;
  };

  const emergency = getEmergencyInfo(country.cca2);
  const climateInfo = getClimateInfo(country);
  const flagUrl = getFlagUrl();

  console.log('CountryInfoCard - final flagUrl:', flagUrl);

  return (
    <div className="country-info-card">
      {/* Hero Image Section with Flag and Country Name overlay */}
      <div className="country-hero-container">
        {countryImage ? (
          <img src={countryImage.url} alt={country.name} className="country-hero-img" />
        ) : (
          <div className="country-hero-placeholder"></div>
        )}
        <div className="country-hero-overlay"></div>
        <div className="country-hero-content">
          {flagUrl && (
            <img src={flagUrl} alt={`${country.name} flag`} className="country-hero-flag" />
          )}
          <span className="country-hero-name">{country.name}</span>
        </div>
      </div>

      <div className="country-details-compact">
        <div className="detail-row">
          <span className="detail-icon">🏛️</span>
          <span className="detail-label">Capital:</span>
          <span className="detail-value">{country.capital || 'N/A'}</span>
        </div>
        <div className="detail-row">
          <span className="detail-icon">👥</span>
          <span className="detail-label">Population:</span>
          <span className="detail-value">{formatPopulation(country.population)}</span>
        </div>
        <div className="detail-row">
          <span className="detail-icon">💰</span>
          <span className="detail-label">Currency:</span>
          <span className="detail-value">{formatCurrency(country.currencies)}</span>
        </div>
        <div className="detail-row">
          <span className="detail-icon">🗣️</span>
          <span className="detail-label">Language:</span>
          <span className="detail-value">{formatLanguages(country.languages)}</span>
        </div>
      </div>

      <div className="emergency-compact">
        <span className="emergency-icon">🚨</span>
        <span className="emergency-label">Emergency:</span>
        <span className="emergency-number-compact">{emergency.number}</span>
      </div>

      {climateInfo && (
        <div className="climate-compact">
          <span className="climate-label">🌡️ {country.region} • {climateInfo}</span>
        </div>
      )}
    </div>
  );
};

const getClimateInfo = (country) => {
  const subregion = country.subregion?.toLowerCase() || '';
  const region = country.region?.toLowerCase() || '';

  if (subregion.includes('tropical')) return 'Tropical';
  if (subregion.includes('mediterranean')) return 'Mediterranean';
  if (subregion.includes('arid') || subregion.includes('desert')) return 'Arid';
  if (subregion.includes('polar') || subregion.includes('arctic')) return 'Polar';
  if (region === 'europe') return 'Temperate';
  if (region === 'asia') return 'Varied';
  if (region === 'americas') return 'Temperate';
  if (region === 'africa') return 'Tropical';
  return 'Temperate';
};

export default CountryInfoCard;