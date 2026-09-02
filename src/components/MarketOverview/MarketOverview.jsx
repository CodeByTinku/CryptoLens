import { FiTrendingUp, FiTrendingDown, FiDollarSign, FiBarChart2, FiActivity } from 'react-icons/fi';
import { formatCurrency, formatNumber, formatPercent, formatDominance, getChangeColor } from '../../utils/helpers';
import './MarketOverview.css';

export default function MarketOverview({ globalData, loading }) {
  if (loading || !globalData) {
    return (
      <div className="market-overview">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="overview-card skeleton-card">
            <div className="skeleton" style={{ width: '80px', height: '14px' }} />
            <div className="skeleton" style={{ width: '120px', height: '24px', marginTop: '8px' }} />
            <div className="skeleton" style={{ width: '60px', height: '14px', marginTop: '6px' }} />
          </div>
        ))}
      </div>
    );
  }

  const {
    total_market_cap,
    total_volume,
    market_cap_percentage,
    market_cap_change_percentage_24h_usd,
    active_cryptocurrencies,
  } = globalData;

  const cards = [
    {
      label: 'Total Market Cap',
      value: formatCurrency(total_market_cap?.usd, 'usd', true),
      change: market_cap_change_percentage_24h_usd,
      icon: <FiDollarSign />,
      accent: 'purple',
    },
    {
      label: '24h Volume',
      value: formatCurrency(total_volume?.usd, 'usd', true),
      change: null,
      icon: <FiBarChart2 />,
      accent: 'cyan',
    },
    {
      label: 'BTC Dominance',
      value: formatDominance(market_cap_percentage?.btc),
      change: null,
      icon: <FiTrendingUp />,
      accent: 'orange',
    },
    {
      label: 'ETH Dominance',
      value: formatDominance(market_cap_percentage?.eth),
      change: null,
      icon: <FiActivity />,
      accent: 'blue',
    },
    {
      label: 'Active Coins',
      value: formatNumber(active_cryptocurrencies, 0),
      change: null,
      icon: <FiBarChart2 />,
      accent: 'green',
    },
  ];

  return (
    <div className="market-overview">
      {cards.map((card, i) => (
        <div
          key={card.label}
          className={`overview-card accent-${card.accent}`}
          style={{ animationDelay: `${i * 80}ms` }}
        >
          <div className="overview-card-header">
            <span className="overview-label">{card.label}</span>
            <span className={`overview-icon accent-${card.accent}`}>{card.icon}</span>
          </div>
          <div className="overview-value">{card.value}</div>
          {card.change !== null && card.change !== undefined && (
            <div className={`overview-change ${getChangeColor(card.change)}`}>
              {card.change >= 0 ? <FiTrendingUp /> : <FiTrendingDown />}
              <span>{formatPercent(card.change)}</span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
