import { FiRefreshCw, FiClock } from 'react-icons/fi';
import { SiBitcoin } from 'react-icons/si';
import SearchBar from '../SearchBar/SearchBar';
import './Header.css';

export default function Header({ lastUpdated, onRefresh, onSelectCoin, loading }) {
  return (
    <header className="app-header">
      <div className="header-inner">
        <div className="header-brand">
          <div className="brand-logo">
            <SiBitcoin className="brand-icon" />
          </div>
          <div className="brand-text">
            <h1 className="brand-name">CryptoVault</h1>
            <span className="brand-tagline">Real-Time Market Intelligence</span>
          </div>
        </div>

        <div className="header-center">
          <SearchBar onSelectCoin={onSelectCoin} />
        </div>

        <div className="header-actions">
          {lastUpdated && (
            <div className="last-updated">
              <FiClock />
              <span>{lastUpdated.toLocaleTimeString()}</span>
            </div>
          )}
          <button
            className={`refresh-btn ${loading ? 'spinning' : ''}`}
            onClick={onRefresh}
            disabled={loading}
            title="Refresh data"
          >
            <FiRefreshCw />
          </button>
        </div>
      </div>
    </header>
  );
}
