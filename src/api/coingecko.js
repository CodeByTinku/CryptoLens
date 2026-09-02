const BASE_URL = '/api/coingecko';

// Simple cache to avoid hitting rate limits
const cache = new Map();
const CACHE_DURATION = 60_000; // 1 minute

async function fetchWithCache(url, duration = CACHE_DURATION) {
  const cached = cache.get(url);
  if (cached && Date.now() - cached.timestamp < duration) {
    return cached.data;
  }

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  const data = await response.json();
  cache.set(url, { data, timestamp: Date.now() });
  return data;
}

// Get top coins by market cap
export async function getTopCoins(currency = 'usd', perPage = 50, page = 1) {
  const url = `${BASE_URL}/coins/markets?vs_currency=${currency}&order=market_cap_desc&per_page=${perPage}&page=${page}&sparkline=true&price_change_percentage=1h%2C24h%2C7d`;
  return fetchWithCache(url);
}

// Get global market data
export async function getGlobalData() {
  const url = `${BASE_URL}/global`;
  return fetchWithCache(url);
}

// Get trending coins
export async function getTrendingCoins() {
  const url = `${BASE_URL}/search/trending`;
  return fetchWithCache(url);
}

// Get coin details
export async function getCoinDetails(coinId) {
  const url = `${BASE_URL}/coins/${coinId}?localization=false&tickers=false&community_data=false&developer_data=false`;
  return fetchWithCache(url, 120_000);
}

// Get coin OHLC data for chart
export async function getCoinOHLC(coinId, currency = 'usd', days = 7) {
  const url = `${BASE_URL}/coins/${coinId}/ohlc?vs_currency=${currency}&days=${days}`;
  return fetchWithCache(url, 300_000);
}

// Get coin market chart data
export async function getCoinChart(coinId, currency = 'usd', days = 7) {
  const url = `${BASE_URL}/coins/${coinId}/market_chart?vs_currency=${currency}&days=${days}`;
  return fetchWithCache(url, 120_000);
}

// Search coins
export async function searchCoins(query) {
  const url = `${BASE_URL}/search?query=${encodeURIComponent(query)}`;
  return fetchWithCache(url, 300_000);
}
