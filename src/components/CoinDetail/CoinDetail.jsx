import { useEffect, useState } from 'react';
import { FiX, FiExternalLink, FiTrendingUp, FiTrendingDown, FiGlobe } from 'react-icons/fi';
import { getCoinDetails } from '../../api/coingecko';
import { formatCurrency, formatNumber, formatPercent, getChangeColor } from '../../utils/helpers';
import './CoinDetail.css';

export default function CoinDetail({ coin, onClose }) {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!coin) return;
    setLoading(true);
    const coinId = coin.id;
    getCoinDetails(coinId)
      .then((data) => setDetails(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [coin]);

  useEffect(() => {
    const handleEsc = (e) => e.key === 'Escape' && onClose?.();
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!coin) return null;

  // Use coin data passed from table, supplement with details API
  const name = details?.name || coin.name;
  const symbol = (details?.symbol || coin.symbol)?.toUpperCase();
  const image = details?.image?.large || coin.image;
  const currentPrice = details?.market_data?.current_price?.usd || coin.current_price;
  const marketCap = details?.market_data?.market_cap?.usd || coin.market_cap;
  const totalVolume = details?.market_data?.total_volume?.usd || coin.total_volume;
  const rank = details?.market_cap_rank || coin.market_cap_rank;
  const high24 = details?.market_data?.high_24h?.usd || coin.high_24h;
  const low24 = details?.market_data?.low_24h?.usd || coin.low_24h;
  const ath = details?.market_data?.ath?.usd || coin.ath;
  const athChange = details?.market_data?.ath_change_percentage?.usd || coin.ath_change_percentage;
  const atl = details?.market_data?.atl?.usd || coin.atl;
  const circSupply = details?.market_data?.circulating_supply || coin.circulating_supply;
  const totalSupply = details?.market_data?.total_supply || coin.total_supply;
  const maxSupply = details?.market_data?.max_supply || coin.max_supply;
  const priceChange24h = details?.market_data?.price_change_percentage_24h || coin.price_change_percentage_24h;
  const priceChange7d = details?.market_data?.price_change_percentage_7d;
  const priceChange30d = details?.market_data?.price_change_percentage_30d;
  const homepage = details?.links?.homepage?.[0];
  const description = details?.description?.en;

  return (
    <div className="coin-detail-overlay" onClick={onClose}>
      <div className="coin-detail-modal" onClick={(e) => e.stopPropagation()}>
        <button className="detail-close-btn" onClick={onClose}>
          <FiX />
        </button>

        {/* Header */}
        <div className="detail-header">
          <img src={image} alt={name} className="detail-coin-img" />
          <div className="detail-header-info">
            <div className="detail-name-row">
              <h2 className="detail-name">{name}</h2>
              <span className="detail-symbol">{symbol}</span>
              <span className="detail-rank">Rank #{rank}</span>
            </div>
            <div className="detail-price-row">
              <span className="detail-current-price">{formatCurrency(currentPrice)}</span>
              {priceChange24h !== undefined && priceChange24h !== null && (
                <span className={`detail-price-change ${getChangeColor(priceChange24h)}`}>
                  {priceChange24h >= 0 ? <FiTrendingUp /> : <FiTrendingDown />}
                  {formatPercent(priceChange24h)}
                </span>
              )}
            </div>
          </div>
        </div>

        {loading ? (
          <div className="detail-loading">
            <div className="chart-spinner" />
            <span>Loading details...</span>
          </div>
        ) : (
          <div className="detail-body">
            {/* Stats Grid */}
            <div className="detail-stats-grid">
              <div className="detail-stat">
                <span className="stat-label">Market Cap</span>
                <span className="stat-value">{formatCurrency(marketCap, 'usd', true)}</span>
              </div>
              <div className="detail-stat">
                <span className="stat-label">24h Volume</span>
                <span className="stat-value">{formatCurrency(totalVolume, 'usd', true)}</span>
              </div>
              <div className="detail-stat">
                <span className="stat-label">24h High</span>
                <span className="stat-value positive">{formatCurrency(high24)}</span>
              </div>
              <div className="detail-stat">
                <span className="stat-label">24h Low</span>
                <span className="stat-value negative">{formatCurrency(low24)}</span>
              </div>
              <div className="detail-stat">
                <span className="stat-label">All-Time High</span>
                <span className="stat-value">{formatCurrency(ath)}</span>
                {athChange && (
                  <span className={`stat-sub ${getChangeColor(athChange)}`}>
                    {formatPercent(athChange)}
                  </span>
                )}
              </div>
              <div className="detail-stat">
                <span className="stat-label">All-Time Low</span>
                <span className="stat-value">{formatCurrency(atl)}</span>
              </div>
              <div className="detail-stat">
                <span className="stat-label">Circulating Supply</span>
                <span className="stat-value">{formatNumber(circSupply, 0)}</span>
              </div>
              <div className="detail-stat">
                <span className="stat-label">Max Supply</span>
                <span className="stat-value">{maxSupply ? formatNumber(maxSupply, 0) : '∞'}</span>
              </div>
            </div>

            {/* Price changes */}
            <div className="detail-changes">
              <h3 className="detail-section-title">Price Changes</h3>
              <div className="changes-row">
                {[
                  { label: '24h', val: priceChange24h },
                  { label: '7d', val: priceChange7d },
                  { label: '30d', val: priceChange30d },
                ].map((item) => (
                  <div key={item.label} className="change-item">
                    <span className="change-period">{item.label}</span>
                    <span className={`change-val ${getChangeColor(item.val)}`}>
                      {item.val !== undefined && item.val !== null ? formatPercent(item.val) : '—'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Supply progress bar */}
            {maxSupply > 0 && circSupply > 0 && (
              <div className="supply-progress-section">
                <h3 className="detail-section-title">Supply Progress</h3>
                <div className="supply-bar-wrapper">
                  <div className="supply-bar">
                    <div
                      className="supply-bar-fill"
                      style={{ width: `${Math.min((circSupply / maxSupply) * 100, 100)}%` }}
                    />
                  </div>
                  <span className="supply-percent">
                    {((circSupply / maxSupply) * 100).toFixed(1)}% circulating
                  </span>
                </div>
              </div>
            )}

            {/* Description */}
            {description && (
              <div className="detail-description">
                <h3 className="detail-section-title">About {name}</h3>
                <p
                  className="description-text"
                  dangerouslySetInnerHTML={{
                    __html: description.split('. ').slice(0, 3).join('. ') + '.',
                  }}
                />
              </div>
            )}

            {/* Links */}
            {homepage && (
              <a
                href={homepage}
                target="_blank"
                rel="noopener noreferrer"
                className="detail-link"
              >
                <FiGlobe /> Visit Website <FiExternalLink />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
