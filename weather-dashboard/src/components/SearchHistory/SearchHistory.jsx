import { useWeatherContext } from '../../context/WeatherContext';
import './SearchHistory.css';

const SearchHistory = ({ onSearch }) => {
  const { history, removeFromHistory, clearHistory } = useWeatherContext();

  if (history.length === 0) return null;

  const handleHistoryClick = (cityName) => {
    onSearch(cityName);
  };

  return (
    <div className="search-history">
      <div className="history-header">
        <h3 className="history-title">Recent Searches</h3>
        <button className="clear-history-btn" onClick={clearHistory}>
          Clear All
        </button>
      </div>

      <div className="history-items">
        {history.map((item, index) => (
          <button
            key={item.timestamp}
            className="history-item"
            onClick={() => handleHistoryClick(item.name)}
            style={{ animationDelay: `${1.4 + index * 0.05}s` }}
          >
            <span className="history-city">{item.name}</span>
            {item.country && <span className="history-country">{item.country}</span>}
            <button
              className="remove-item"
              onClick={(e) => {
                e.stopPropagation();
                removeFromHistory(item.timestamp);
              }}
            >
              ×
            </button>
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchHistory;