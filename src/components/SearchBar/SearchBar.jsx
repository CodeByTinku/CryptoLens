import { useState, useCallback, useEffect, useRef } from 'react';
import { FiSearch, FiX } from 'react-icons/fi';
import { searchCoins } from '../../api/coingecko';
import { debounce } from '../../utils/helpers';
import './SearchBar.css';

export default function SearchBar({ onSelectCoin }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);
  const wrapperRef = useRef(null);

  const debouncedSearch = useCallback(
    debounce(async (q) => {
      if (q.length < 2) {
        setResults([]);
        return;
      }
      setLoading(true);
      try {
        const data = await searchCoins(q);
        setResults(data.coins?.slice(0, 8) || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }, 400),
    []
  );

  useEffect(() => {
    debouncedSearch(query);
  }, [query, debouncedSearch]);

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (coin) => {
    onSelectCoin?.(coin);
    setIsOpen(false);
    setQuery('');
    setResults([]);
  };

  return (
    <div className="search-bar-wrapper" ref={wrapperRef}>
      <div className={`search-bar ${isOpen && results.length > 0 ? 'active' : ''}`}>
        <FiSearch className="search-icon" />
        <input
          ref={inputRef}
          type="text"
          placeholder="Search coins..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          id="search-input"
        />
        {query && (
          <button className="search-clear" onClick={() => { setQuery(''); setResults([]); }}>
            <FiX />
          </button>
        )}
        {loading && <div className="search-spinner" />}
      </div>

      {isOpen && results.length > 0 && (
        <div className="search-dropdown">
          {results.map((coin) => (
            <button
              key={coin.id}
              className="search-result-item"
              onClick={() => handleSelect(coin)}
            >
              <img src={coin.thumb} alt={coin.name} className="search-coin-icon" />
              <div className="search-coin-info">
                <span className="search-coin-name">{coin.name}</span>
                <span className="search-coin-symbol">{coin.symbol?.toUpperCase()}</span>
              </div>
              {coin.market_cap_rank && (
                <span className="search-coin-rank">#{coin.market_cap_rank}</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
