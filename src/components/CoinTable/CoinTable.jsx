import { useState } from 'react';
import { FiTrendingUp, FiTrendingDown, FiStar, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import { formatCurrency, formatPercent, formatNumber, getChangeColor, generateSparklinePath } from '../../utils/helpers';
import './CoinTable.css';

export default function CoinTable({ coins, loading, onSelectCoin, favorites, onToggleFavorite }) {
  const [sortBy, setSortBy] = useState('market_cap_rank');
  const [sortDir, setSortDir] = useState('asc');
  const [showCount, setShowCount] = useState(20);

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(field);
      setSortDir(field === 'market_cap_rank' ? 'asc' : 'desc');
    }
  };

  const sortedCoins = [...coins].sort((a, b) => {
    let aVal = a[sortBy];
    let bVal = b[sortBy];
    if (aVal === null || aVal === undefined) aVal = 0;
    if (bVal === null || bVal === undefined) bVal = 0;
    return sortDir === 'asc' ? aVal - bVal : bVal - aVal;
  });

  const displayedCoins = sortedCoins.slice(0, showCount);

  const SortIcon = ({ field }) => {
    if (sortBy !== field) return null;
    return sortDir === 'asc' ? <FiChevronUp className="sort-icon" /> : <FiChevronDown className="sort-icon" />;
  };

  if (loading) {
    return (
      <div className="coin-table-wrapper">
        <div className="coin-table-header-bar">
          <h2 className="section-title">
            <FiTrendingUp className="section-icon" />
            Top Cryptocurrencies
          </h2>
        </div>
        <div className="table-loading">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="table-skeleton-row">
              <div className="skeleton" style={{ width: '100%', height: '52px' }} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="coin-table-wrapper">
      <div className="coin-table-header-bar">
        <h2 className="section-title">
          <FiTrendingUp className="section-icon" />
          Top Cryptocurrencies
        </h2>
        <span className="coin-count">{coins.length} coins</span>
      </div>

      <div className="coin-table-container">
        <table className="coin-table" id="coin-table">
          <thead>
            <tr>
              <th className="th-fav"></th>
              <th className="th-rank sortable" onClick={() => handleSort('market_cap_rank')}>
                # <SortIcon field="market_cap_rank" />
              </th>
              <th className="th-name">Coin</th>
              <th className="th-price sortable" onClick={() => handleSort('current_price')}>
                Price <SortIcon field="current_price" />
              </th>
              <th className="th-change sortable" onClick={() => handleSort('price_change_percentage_1h_in_currency')}>
                1h <SortIcon field="price_change_percentage_1h_in_currency" />
              </th>
              <th className="th-change sortable" onClick={() => handleSort('price_change_percentage_24h_in_currency')}>
                24h <SortIcon field="price_change_percentage_24h_in_currency" />
              </th>
              <th className="th-change sortable hide-mobile" onClick={() => handleSort('price_change_percentage_7d_in_currency')}>
                7d <SortIcon field="price_change_percentage_7d_in_currency" />
              </th>
              <th className="th-mcap sortable hide-tablet" onClick={() => handleSort('market_cap')}>
                Market Cap <SortIcon field="market_cap" />
              </th>
              <th className="th-volume sortable hide-tablet" onClick={() => handleSort('total_volume')}>
                Volume (24h) <SortIcon field="total_volume" />
              </th>
              <th className="th-spark hide-mobile">Last 7 Days</th>
            </tr>
          </thead>
          <tbody>
            {displayedCoins.map((coin, index) => {
              const sparkData = coin.sparkline_in_7d?.price;
              const sparkPath = generateSparklinePath(sparkData, 120, 36);
              const isBullish = sparkData && sparkData[sparkData.length - 1] > sparkData[0];
              const isFav = favorites?.includes(coin.id);

              return (
                <tr
                  key={coin.id}
                  className="coin-row"
                  style={{ animationDelay: `${index * 30}ms` }}
                  onClick={() => onSelectCoin?.(coin)}
                >
                  <td className="td-fav">
                    <button
                      className={`fav-btn ${isFav ? 'active' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite?.(coin.id);
                      }}
                    >
                      <FiStar />
                    </button>
                  </td>
                  <td className="td-rank">{coin.market_cap_rank}</td>
                  <td className="td-name">
                    <div className="coin-identity">
                      <img src={coin.image} alt={coin.name} className="coin-icon" loading="lazy" />
                      <div className="coin-name-group">
                        <span className="coin-name">{coin.name}</span>
                        <span className="coin-symbol">{coin.symbol?.toUpperCase()}</span>
                      </div>
                    </div>
                  </td>
                  <td className="td-price">
                    <span className="price-value">{formatCurrency(coin.current_price)}</span>
                  </td>
                  <td className={`td-change ${getChangeColor(coin.price_change_percentage_1h_in_currency)}`}>
                    <span className="change-badge">
                      {coin.price_change_percentage_1h_in_currency >= 0 ? <FiTrendingUp /> : <FiTrendingDown />}
                      {formatPercent(coin.price_change_percentage_1h_in_currency)}
                    </span>
                  </td>
                  <td className={`td-change ${getChangeColor(coin.price_change_percentage_24h_in_currency)}`}>
                    <span className="change-badge">
                      {coin.price_change_percentage_24h_in_currency >= 0 ? <FiTrendingUp /> : <FiTrendingDown />}
                      {formatPercent(coin.price_change_percentage_24h_in_currency)}
                    </span>
                  </td>
                  <td className={`td-change hide-mobile ${getChangeColor(coin.price_change_percentage_7d_in_currency)}`}>
                    <span className="change-badge">
                      {coin.price_change_percentage_7d_in_currency >= 0 ? <FiTrendingUp /> : <FiTrendingDown />}
                      {formatPercent(coin.price_change_percentage_7d_in_currency)}
                    </span>
                  </td>
                  <td className="td-mcap hide-tablet">{formatCurrency(coin.market_cap, 'usd', true)}</td>
                  <td className="td-volume hide-tablet">{formatCurrency(coin.total_volume, 'usd', true)}</td>
                  <td className="td-spark hide-mobile">
                    {sparkData && (
                      <svg width="120" height="36" viewBox="0 0 120 36" className="sparkline-svg">
                        <defs>
                          <linearGradient id={`spark-${coin.id}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={isBullish ? '#10b981' : '#ef4444'} stopOpacity="0.3" />
                            <stop offset="100%" stopColor={isBullish ? '#10b981' : '#ef4444'} stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        <path
                          d={sparkPath}
                          fill="none"
                          stroke={isBullish ? '#10b981' : '#ef4444'}
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d={`${sparkPath} L120,36 L0,36 Z`}
                          fill={`url(#spark-${coin.id})`}
                        />
                      </svg>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {showCount < coins.length && (
        <button className="load-more-btn" onClick={() => setShowCount((c) => c + 20)}>
          Show More ({coins.length - showCount} remaining)
        </button>
      )}
    </div>
  );
}
