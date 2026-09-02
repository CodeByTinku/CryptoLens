import { FiTrendingUp, FiTrendingDown, FiZap } from 'react-icons/fi';
import { formatCurrency, getChangeColor, formatPercent } from '../../utils/helpers';
import './TrendingCoins.css';

export default function TrendingCoins({ trending, loading }) {
  if (loading || !trending || trending.length === 0) {
    return (
      <div className="trending-section">
        <h2 className="section-title">
          <FiZap className="section-icon trending-icon" />
          Trending Now
        </h2>
        <div className="trending-grid">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="trending-card skeleton-card">
              <div className="skeleton" style={{ width: '36px', height: '36px', borderRadius: '50%' }} />
              <div style={{ flex: 1 }}>
                <div className="skeleton" style={{ width: '80px', height: '14px' }} />
                <div className="skeleton" style={{ width: '50px', height: '12px', marginTop: '6px' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="trending-section">
      <h2 className="section-title">
        <FiZap className="section-icon trending-icon" />
        Trending Now
      </h2>
      <div className="trending-grid">
        {trending.map((item, i) => {
          const coin = item.item;
          const priceChange = coin.data?.price_change_percentage_24h?.usd;
          return (
            <div
              key={coin.id}
              className="trending-card"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="trending-rank">#{i + 1}</div>
              <img src={coin.thumb} alt={coin.name} className="trending-coin-img" />
              <div className="trending-info">
                <span className="trending-name">{coin.name}</span>
                <span className="trending-symbol">{coin.symbol?.toUpperCase()}</span>
              </div>
              <div className="trending-price-col">
                {coin.data?.price && (
                  <span className="trending-price">
                    {formatCurrency(parseFloat(coin.data.price))}
                  </span>
                )}
                {priceChange !== undefined && priceChange !== null && (
                  <span className={`trending-change ${getChangeColor(priceChange)}`}>
                    {priceChange >= 0 ? <FiTrendingUp /> : <FiTrendingDown />}
                    {formatPercent(priceChange)}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
