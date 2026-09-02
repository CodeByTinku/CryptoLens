import { useState, useCallback } from 'react';
import { useCryptoData } from './hooks/useCryptoData';
import Header from './components/Header/Header';
import MarketTicker from './components/MarketTicker/MarketTicker';
import MarketOverview from './components/MarketOverview/MarketOverview';
import PriceChart from './components/PriceChart/PriceChart';
import FearGreedIndex from './components/FearGreedIndex/FearGreedIndex';
import TrendingCoins from './components/TrendingCoins/TrendingCoins';
import CoinTable from './components/CoinTable/CoinTable';
import CoinDetail from './components/CoinDetail/CoinDetail';
import './App.css';

function App() {
  const { coins, globalData, trending, loading, error, lastUpdated, refetch } = useCryptoData();
  const [selectedCoin, setSelectedCoin] = useState(null);
  const [detailCoin, setDetailCoin] = useState(null);
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('crypto_favorites')) || [];
    } catch {
      return [];
    }
  });

  const handleSelectCoin = useCallback((coin) => {
    // From search bar or table click
    const coinData = coins.find((c) => c.id === coin.id) || coin;
    setSelectedCoin(coinData);
  }, [coins]);

  const handleCoinDetail = useCallback((coin) => {
    setDetailCoin(coin);
    setSelectedCoin(coin);
  }, []);

  const handleToggleFavorite = useCallback((coinId) => {
    setFavorites((prev) => {
      const updated = prev.includes(coinId)
        ? prev.filter((id) => id !== coinId)
        : [...prev, coinId];
      localStorage.setItem('crypto_favorites', JSON.stringify(updated));
      return updated;
    });
  }, []);

  return (
    <div className="app">
      <Header
        lastUpdated={lastUpdated}
        onRefresh={refetch}
        onSelectCoin={handleSelectCoin}
        loading={loading}
      />

      <MarketTicker coins={coins} />

      {error && (
        <div className="error-banner">
          <span>⚠️ {error}</span>
          <button onClick={refetch}>Retry</button>
        </div>
      )}

      <main className="app-main">
        {/* Market Overview Cards */}
        <section className="section" id="market-overview">
          <MarketOverview globalData={globalData} loading={loading} />
        </section>

        {/* Chart + Sidebar */}
        <section className="section chart-section" id="chart-section">
          <div className="chart-main">
            <PriceChart selectedCoin={selectedCoin} />
          </div>
          <div className="chart-sidebar">
            <FearGreedIndex />
            <TrendingCoins trending={trending} loading={loading} />
          </div>
        </section>

        {/* Coin Table */}
        <section className="section" id="coin-table-section">
          <CoinTable
            coins={coins}
            loading={loading}
            onSelectCoin={handleCoinDetail}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
          />
        </section>

        {/* Footer */}
        <footer className="app-footer">
          <div className="footer-content">
            <span className="footer-brand">CryptoVault</span>
            <span className="footer-info">
              Powered by CoinGecko API • Data updates every 2 minutes
            </span>
            <span className="footer-disclaimer">
              For informational purposes only. Not financial advice.
            </span>
          </div>
        </footer>
      </main>

      {/* Coin Detail Modal */}
      {detailCoin && (
        <CoinDetail
          coin={detailCoin}
          onClose={() => setDetailCoin(null)}
        />
      )}
    </div>
  );
}

export default App;
