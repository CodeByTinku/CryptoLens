import { useState, useEffect, useCallback } from 'react';
import { getTopCoins, getGlobalData, getTrendingCoins, getCoinOHLC, getCoinChart } from '../api/coingecko';

export function useCryptoData() {
  const [coins, setCoins] = useState([]);
  const [globalData, setGlobalData] = useState(null);
  const [trending, setTrending] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      setError(null);
      const [coinsData, globalResult, trendingResult] = await Promise.allSettled([
        getTopCoins('usd', 50),
        getGlobalData(),
        getTrendingCoins(),
      ]);

      if (coinsData.status === 'fulfilled') {
        setCoins(coinsData.value);
      }
      if (globalResult.status === 'fulfilled') {
        setGlobalData(globalResult.value.data);
      }
      if (trendingResult.status === 'fulfilled') {
        setTrending(trendingResult.value.coins?.slice(0, 7) || []);
      }

      setLastUpdated(new Date());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 120_000); // Refresh every 2 min
    return () => clearInterval(interval);
  }, [fetchData]);

  return { coins, globalData, trending, loading, error, lastUpdated, refetch: fetchData };
}

export function useCoinChart(coinId, days = 7) {
  const [chartData, setChartData] = useState(null);
  const [ohlcData, setOhlcData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchChart = useCallback(async () => {
    if (!coinId) return;
    setLoading(true);
    try {
      const [chart, ohlc] = await Promise.allSettled([
        getCoinChart(coinId, 'usd', days),
        getCoinOHLC(coinId, 'usd', days),
      ]);
      if (chart.status === 'fulfilled') setChartData(chart.value);
      if (ohlc.status === 'fulfilled') setOhlcData(ohlc.value);
    } catch (err) {
      console.error('Chart fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, [coinId, days]);

  useEffect(() => {
    fetchChart();
  }, [fetchChart]);

  return { chartData, ohlcData, loading };
}
