import { useState, useRef, useEffect } from 'react';
import { useDebounce } from '../../hooks/useDebounce';
import './SearchBar.css';

const SearchBar = ({ onSearch, isLoading }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const debouncedTerm = useDebounce(searchTerm, 300);
  const inputRef = useRef(null);

  useEffect(() => {
    if (debouncedTerm && debouncedTerm.length >= 2) {
      handleSearch();
    }
  }, [debouncedTerm]);

  const handleSearch = async (e) => {
    if (e) {
      e.preventDefault();
    }

    if (searchTerm.trim()) {
      await onSearch(searchTerm.trim());
    }
  };

  const handleClear = () => {
    setSearchTerm('');
    inputRef.current?.focus();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      handleClear();
    }
  };

  return (
    <form className={`search-bar ${isFocused ? 'focused' : ''}`} onSubmit={handleSearch}>
      <div className="search-icon">
        {isLoading ? (
          <div className="loading-spinner"></div>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
        )}
      </div>

      <input
        ref={inputRef}
        type="text"
        placeholder="Search for a city..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        onKeyDown={handleKeyDown}
        disabled={isLoading}
        className="search-input"
      />

      {searchTerm && (
        <button
          type="button"
          className="clear-button"
          onClick={handleClear}
          disabled={isLoading}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      )}

      <button type="submit" className="search-button" disabled={isLoading || !searchTerm.trim()}>
        <span>Search</span>
      </button>
    </form>
  );
};

export default SearchBar;