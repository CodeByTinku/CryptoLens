import { useEffect, useRef, useState } from 'react';
import { createChart, CandlestickSeries, AreaSeries } from 'lightweight-charts';
import { useCoinChart } from '../../hooks/useCryptoData';
import { FiBarChart2 } from 'react-icons/fi';
import './PriceChart.css';

const TIME_RANGES = [
  { label: '24h', days: 1 },
  { label: '7d', days: 7 },
  { label: '30d', days: 30 },
  { label: '90d', days: 90 },
  { label: '1y', days: 365 },
];

const CHART_TYPES = [
  { label: 'Line', value: 'line' },
  { label: 'Candle', value: 'candle' },
];

export default function PriceChart({ selectedCoin }) {
  const chartContainerRef = useRef(null);
  const chartRef = useRef(null);
  const [days, setDays] = useState(7);
  const [chartType, setChartType] = useState('line');
  const coinId = selectedCoin?.id || 'bitcoin';
  const coinName = selectedCoin?.name || 'Bitcoin';

  const { chartData, ohlcData, loading } = useCoinChart(coinId, days);

  useEffect(() => {
    if (!chartContainerRef.current) return;

    // Don't render chart if no data yet
    const hasLineData = chartData?.prices && chartData.prices.length > 0;
    const hasCandleData = ohlcData && ohlcData.length > 0;
    if (!hasLineData && !hasCandleData) return;

    // Clean up previous chart
    if (chartRef.current) {
      chartRef.current.remove();
      chartRef.current = null;
    }

    const container = chartContainerRef.current;

    const chart = createChart(container, {
      width: container.clientWidth,
      height: 400,
      layout: {
        background: { type: 'solid', color: 'transparent' },
        textColor: '#94a3b8',
        fontFamily: "'Inter', sans-serif",
        fontSize: 11,
      },
      grid: {
        vertLines: { color: 'rgba(148, 163, 184, 0.06)' },
        horzLines: { color: 'rgba(148, 163, 184, 0.06)' },
      },
      crosshair: {
        mode: 0,
        vertLine: {
          width: 1,
          color: 'rgba(99, 102, 241, 0.4)',
          style: 2,
          labelBackgroundColor: '#6366f1',
        },
        horzLine: {
          width: 1,
          color: 'rgba(99, 102, 241, 0.4)',
          style: 2,
          labelBackgroundColor: '#6366f1',
        },
      },
      rightPriceScale: {
        borderColor: 'rgba(148, 163, 184, 0.1)',
        scaleMargins: { top: 0.1, bottom: 0.1 },
      },
      timeScale: {
        borderColor: 'rgba(148, 163, 184, 0.1)',
        timeVisible: days <= 1,
        secondsVisible: false,
      },
      handleScroll: { vertTouchDrag: false },
    });

    chartRef.current = chart;

    // Add data based on chart type (v5 API: addSeries)
    if (chartType === 'candle' && hasCandleData) {
      const candleSeries = chart.addSeries(CandlestickSeries, {
        upColor: '#10b981',
        downColor: '#ef4444',
        borderDownColor: '#ef4444',
        borderUpColor: '#10b981',
        wickDownColor: '#ef4444',
        wickUpColor: '#10b981',
      });

      const formattedOHLC = ohlcData.map(([time, open, high, low, close]) => ({
        time: Math.floor(time / 1000),
        open,
        high,
        low,
        close,
      }));

      candleSeries.setData(formattedOHLC);
    } else if (hasLineData) {
      const areaSeries = chart.addSeries(AreaSeries, {
        lineColor: '#6366f1',
        topColor: 'rgba(99, 102, 241, 0.28)',
        bottomColor: 'rgba(99, 102, 241, 0.02)',
        lineWidth: 2,
        crosshairMarkerBackgroundColor: '#6366f1',
        crosshairMarkerBorderColor: '#fff',
        crosshairMarkerRadius: 5,
      });

      const formattedPrices = chartData.prices.map(([time, price]) => ({
        time: Math.floor(time / 1000),
        value: price,
      }));

      areaSeries.setData(formattedPrices);
    }

    chart.timeScale().fitContent();

    // Handle resize
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        chart.applyOptions({ width: entry.contentRect.width });
      }
    });
    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      if (chartRef.current) {
        chartRef.current.remove();
        chartRef.current = null;
      }
    };
  }, [chartData, ohlcData, chartType, days]);

  return (
    <div className="price-chart-wrapper">
      <div className="chart-header">
        <div className="chart-title-group">
          <h2 className="section-title">
            <FiBarChart2 className="section-icon" />
            {coinName} Price Chart
          </h2>
        </div>
        <div className="chart-controls">
          <div className="chart-type-toggle">
            {CHART_TYPES.map((type) => (
              <button
                key={type.value}
                className={`chart-type-btn ${chartType === type.value ? 'active' : ''}`}
                onClick={() => setChartType(type.value)}
              >
                {type.label}
              </button>
            ))}
          </div>
          <div className="time-range-toggle">
            {TIME_RANGES.map((range) => (
              <button
                key={range.days}
                className={`time-range-btn ${days === range.days ? 'active' : ''}`}
                onClick={() => setDays(range.days)}
              >
                {range.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="chart-container" ref={chartContainerRef}>
        {loading && (
          <div className="chart-loading">
            <div className="chart-spinner" />
            <span>Loading chart data...</span>
          </div>
        )}
      </div>
    </div>
  );
}
