/**
 * Reusable SearchBar component
 */

import React, { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { useDebounce } from '../hooks/useDebounce';
import { SearchBarProps } from '../types/index';

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  placeholder = 'Search...',
  debounceMs = 300,
  onClear,
  icon = 'search',
}) => {
  const [localValue, setLocalValue] = useState(value);
  const { debouncedValue } = useDebounce(localValue, debounceMs);

  useEffect(() => {
    onChange(debouncedValue);
  }, [debouncedValue, onChange]);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  const handleClear = () => {
    setLocalValue('');
    onClear?.();
  };

  return (
    <div className="search-bar">
      {icon === 'search' ? (
        <Search size={18} className="search-icon" />
      ) : (
        <span className="search-icon">🔍</span>
      )}
      <input
        type="text"
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="search-input"
      />
      {localValue && (
        <button
          onClick={handleClear}
          className="search-clear"
          aria-label="Clear search"
          type="button"
        >
          <X size={18} />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
