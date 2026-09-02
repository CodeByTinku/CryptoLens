import { useEffect, useState } from 'react';
import { FiActivity } from 'react-icons/fi';
import './FearGreedIndex.css';

const LABELS = {
  'Extreme Fear': { color: '#ef4444', emoji: '😰' },
  'Fear': { color: '#f97316', emoji: '😟' },
  'Neutral': { color: '#eab308', emoji: '😐' },
  'Greed': { color: '#22c55e', emoji: '😏' },
  'Extreme Greed': { color: '#10b981', emoji: '🤑' },
};

export default function FearGreedIndex() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://api.alternative.me/fng/?limit=1')
      .then((res) => res.json())
      .then((result) => {
        if (result?.data?.[0]) setData(result.data[0]);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading || !data) {
    return (
      <div className="fear-greed-card">
        <h3 className="section-title">
          <FiActivity className="section-icon" />
          Fear & Greed Index
        </h3>
        <div className="fg-loading">
          <div className="skeleton" style={{ width: '120px', height: '120px', borderRadius: '50%' }} />
        </div>
      </div>
    );
  }

  const value = parseInt(data.value, 10);
  const label = data.value_classification;
  const meta = LABELS[label] || LABELS['Neutral'];
  const rotation = (value / 100) * 180 - 90; // -90 to 90 degrees

  return (
    <div className="fear-greed-card">
      <h3 className="section-title">
        <FiActivity className="section-icon" />
        Fear & Greed Index
      </h3>

      <div className="fg-gauge-wrapper">
        <svg viewBox="0 0 200 120" className="fg-gauge">
          {/* Background arc */}
          <defs>
            <linearGradient id="fgGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ef4444" />
              <stop offset="25%" stopColor="#f97316" />
              <stop offset="50%" stopColor="#eab308" />
              <stop offset="75%" stopColor="#22c55e" />
              <stop offset="100%" stopColor="#10b981" />
            </linearGradient>
          </defs>
          
          {/* Gauge track */}
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="rgba(148,163,184,0.1)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          
          {/* Gauge fill */}
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="url(#fgGradient)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={`${(value / 100) * 251.2} 251.2`}
            className="fg-arc"
          />

          {/* Needle */}
          <g transform={`rotate(${rotation}, 100, 100)`}>
            <line
              x1="100"
              y1="100"
              x2="100"
              y2="35"
              stroke={meta.color}
              strokeWidth="2.5"
              strokeLinecap="round"
              className="fg-needle"
            />
            <circle cx="100" cy="100" r="5" fill={meta.color} />
          </g>
        </svg>

        <div className="fg-value-display">
          <span className="fg-emoji">{meta.emoji}</span>
          <span className="fg-value" style={{ color: meta.color }}>{value}</span>
          <span className="fg-label" style={{ color: meta.color }}>{label}</span>
        </div>
      </div>

      <div className="fg-scale">
        <span className="fg-scale-label">Extreme Fear</span>
        <span className="fg-scale-label">Extreme Greed</span>
      </div>
    </div>
  );
}
