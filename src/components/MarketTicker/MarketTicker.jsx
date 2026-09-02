import { formatCurrency, formatPercent, getChangeColor } from '../../utils/helpers';
import { FiTrendingUp, FiTrendingDown } from 'react-icons/fi';
import './MarketTicker.css';

export default function MarketTicker({ coins }) {
  if (!coins || coins.length === 0) return null;

  const tickerCoins = coins.slice(0, 20);
  // Duplicate for seamless scroll
  const allItems = [...tickerCoins, ...tickerCoins];

  return (
    <div className="market-ticker">
      <div className="ticker-track">
        {allItems.map((coin, i) => {
          const change = coin.price_change_percentage_24h;
          return (
            <div key={`${coin.id}-${i}`} className="ticker-item">
              <img src={coin.image} alt={coin.name} className="ticker-coin-img" />
              <span className="ticker-symbol">{coin.symbol?.toUpperCase()}</span>
              <span className="ticker-price">{formatCurrency(coin.current_price)}</span>
              <span className={`ticker-change ${getChangeColor(change)}`}>
                {change >= 0 ? <FiTrendingUp /> : <FiTrendingDown />}
                {formatPercent(change)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
