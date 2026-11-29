# 🪙 CryptoLens — Real-Time Crypto Dashboard

A modern, real-time cryptocurrency analytics and market tracking dashboard built with **React 19**, **Vite**, and **TradingView Lightweight Charts**, powered by the **CoinGecko API** and **Alternative.me Fear & Greed Index**.

> **Note:** For informational purposes only. Not financial advice.

**[🚀 Live Demo](https://crypto-vault-five-bice.vercel.app/)** · **[📦 GitHub Repository](https://github.com/CodeByTinku/CryptoLens)**

---

## 📸 Screenshots

![CryptoLens Dashboard Overview](./screenshot-1.png)

![CryptoLens Market Table & Coin Details](./screenshot-2.png)

---

## ✨ Features

- **📈 Interactive TradingView Charts** — Switch seamlessly between **Area/Line** and **Candlestick (OHLC)** views across `24h`, `7d`, `30d`, `90d`, and `1y` timeframes.
- **🌐 Global Market Overview** — Live metrics for Total Market Cap, 24h Trading Volume, BTC & ETH Dominance, and Active Cryptocurrencies.
- **🧭 Fear & Greed Index** — Dynamic speedometer gauge (0–100) visualizing real-time crypto market sentiment (*Extreme Fear* to *Extreme Greed*).
- **🎞️ Live Market Ticker** — Continuously scrolling ticker tape displaying live prices and 24h changes for the top 20 coins.
- **🔥 Trending Coins** — Displays the top 7 trending cryptocurrencies on CoinGecko.
- **📋 Sortable Market Table & Sparklines** — Top 20/50 coins with 1h, 24h, and 7d price changes, 7-day SVG sparklines, multi-column sorting, and a **Favorites/Watchlist** toggle persisted in `localStorage`.
- **🔎 Coin Detail Modal** — Click any coin to inspect ATH/ATL, 24h High/Low, circulating/total/max supply, project description, and official links (supports `Esc` to close).
- **🔍 Debounced Instant Search** — 400ms debounced coin search dropdown to quickly jump to any asset's chart.
- **⚡ Smart Caching & Auto-Refresh** — Built-in in-memory TTL caching (1–5 min) to respect CoinGecko's public rate limits, plus automatic background polling every 2 minutes.

---

## 🛠️ Tech Stack

- **Frontend:** React 19, Vite 8
- **Charting:** [Lightweight Charts](https://www.tradingview.com/lightweight-charts/) (TradingView)
- **Icons:** `react-icons` (Feather Icons)
- **APIs:**
  - [CoinGecko API v3](https://www.coingecko.com/en/api) (market data, OHLC, charts, search, trending — *no API key required*)
  - [Alternative.me API](https://alternative.me/crypto/fear-and-greed-index/) (Fear & Greed Index)

---

## 🚀 Getting Started

### Prerequisites

Make sure you have **Node.js** and **npm** installed.

### Installation & Running Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/CodeByTinku/Crypto_Vault.git
   cd Crypto_Vault
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open the local URL shown in your terminal (typically `http://localhost:5173`).

> **Note:** No `.env` file or API key is required. During development, `vite.config.js` proxies `/api/coingecko` requests directly to `https://api.coingecko.com/api/v3` to avoid CORS issues.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Builds the app for production into `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs ESLint across the project |

---

## 📁 Project Structure

```text
src/
├── api/
│   └── coingecko.js          # CoinGecko API client with in-memory TTL cache
├── hooks/
│   └── useCryptoData.js      # Data polling & chart fetching hooks
├── utils/
│   └── helpers.js            # Currency/number formatters, debounce, SVG sparklines
├── components/
│   ├── Header/               # Navigation, search bar, refresh & last-updated status
│   ├── MarketTicker/         # Infinite horizontal price ticker
│   ├── MarketOverview/       # Global market cap, volume & dominance cards
│   ├── PriceChart/           # TradingView Area & Candlestick charts
│   ├── FearGreedIndex/       # Sentiment gauge widget
│   ├── TrendingCoins/        # Top trending cryptocurrencies
│   ├── CoinTable/            # Sortable coin table with sparklines & favorites
│   ├── CoinDetail/           # Detailed coin statistics modal
│   └── SearchBar/            # Debounced coin search autocomplete
├── App.jsx                   # Main layout & state coordination
└── main.jsx                  # Application entry point
```

---

## 📜 License

This project is licensed under the [MIT License](LICENSE).
