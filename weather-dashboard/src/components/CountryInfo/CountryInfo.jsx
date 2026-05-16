import { formatPopulation, formatCurrency, formatLanguages } from '../../utils/helpers';
import './CountryInfo.css';

const CountryInfo = ({ country }) => {
  if (!country) return null;

  const infoItems = [
    {
      icon: '🏛️',
      label: 'Capital',
      value: country.capital || 'N/A',
    },
    {
      icon: '👥',
      label: 'Population',
      value: formatPopulation(country.population),
    },
    {
      icon: '💰',
      label: 'Currency',
      value: formatCurrency(country.currencies),
    },
    {
      icon: '🗣️',
      label: 'Languages',
      value: formatLanguages(country.languages),
    },
  ];

  return (
    <div className="country-info">
      <div className="country-header">
        {country.flag && <span className="country-flag">{country.flag}</span>}
        <h3 className="country-name">{country.name || 'Unknown Country'}</h3>
      </div>

      <div className="country-details">
        {infoItems.map((item, index) => (
          <div
            key={item.label}
            className="country-item"
            style={{ animationDelay: `${1.2 + index * 0.1}s` }}
          >
            <span className="item-icon">{item.icon}</span>
            <div className="item-content">
              <span className="item-label">{item.label}</span>
              <span className="item-value">{item.value}</span>
            </div>
          </div>
        ))}
      </div>

      {country.region && (
        <div className="country-region">
          <span className="region-badge">{country.region}</span>
          {country.subregion && <span className="subregion-badge">{country.subregion}</span>}
        </div>
      )}
    </div>
  );
};

export default CountryInfo;