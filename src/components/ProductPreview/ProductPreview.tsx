import {
  NebulaMark,
  IconPulse,
  IconForecast,
  IconRadar,
  IconOrbitTeam,
  IconGrid,
  IconShield,
} from '../Icons/Icons'
import './ProductPreview.css'

const nav = [
  { icon: IconPulse, label: 'Overview', active: true },
  { icon: IconForecast, label: 'Forecasts' },
  { icon: IconRadar, label: 'Anomalies' },
  { icon: IconOrbitTeam, label: 'Segments' },
  { icon: IconGrid, label: 'Sources' },
]

const stats = [
  { label: 'Live throughput', value: '2.41M', unit: '/s', delta: '+18.2%', trend: 'up', spark: 'M2 30 L14 26 L26 27 L38 20 L50 22 L62 14 L74 16 L86 8 L98 11 L110 4' },
  { label: 'Forecast accuracy', value: '98.6', unit: '%', delta: '+2.1%', trend: 'up', spark: 'M2 28 L14 24 L26 25 L38 18 L50 19 L62 13 L74 15 L86 10 L98 9 L110 6' },
  { label: 'Active anomalies', value: '12', unit: '', delta: '-34%', trend: 'down', spark: 'M2 8 L14 12 L26 10 L38 16 L50 15 L62 20 L74 19 L86 24 L98 22 L110 27' },
]

const anomalies = [
  { sev: 'high', source: 'checkout-api', note: 'Latency spike +240ms', time: '2m' },
  { sev: 'med', source: 'auth-service', note: 'Error rate 3.1%', time: '9m' },
  { sev: 'low', source: 'cdn-edge-eu', note: 'Cache miss drift', time: '14m' },
]

export function ProductPreview() {
  return (
    <div className="preview" role="img" aria-label="Nebula analytics dashboard preview showing live throughput, forecast accuracy and anomaly monitoring">
      <div className="preview__floor" aria-hidden="true" />

      {/* top bar */}
      <div className="preview__bar">
        <div className="preview__search">
          <span className="preview__search-dot" />
          Search or type a command
          <kbd className="preview__kbd">⌘K</kbd>
        </div>
        <div className="preview__bar-right">
          <span className="preview__pill preview__pill--accent">+ New view</span>
          <span className="preview__bell" />
          <span className="preview__avatar" />
        </div>
      </div>

      <div className="preview__body">
        {/* sidebar */}
        <aside className="preview__sidebar">
          <div className="preview__brand">
            <NebulaMark width={22} height={22} />
            <span>Nebula</span>
          </div>
          <nav className="preview__nav">
            {nav.map(({ icon: Icon, label, active }) => (
              <span
                key={label}
                className={`preview__nav-item ${active ? 'preview__nav-item--active' : ''}`}
              >
                <Icon width={17} height={17} />
                {label}
              </span>
            ))}
          </nav>
          <span className="preview__nav-item preview__nav-item--foot">
            <IconShield width={17} height={17} />
            Governance
          </span>
        </aside>

        {/* main */}
        <div className="preview__main">
          <div className="preview__stats">
            {stats.map((s) => (
              <div className="preview__stat" key={s.label}>
                <span className="preview__stat-label">{s.label}</span>
                <div className="preview__stat-value">
                  {s.value}
                  <span className="preview__stat-unit">{s.unit}</span>
                </div>
                <div className="preview__stat-foot">
                  <span className={`preview__delta preview__delta--${s.trend}`}>{s.delta}</span>
                  <svg className="preview__spark" viewBox="0 0 112 34" preserveAspectRatio="none">
                    <path d={s.spark} className={`preview__spark-line preview__spark-line--${s.trend}`} />
                  </svg>
                </div>
              </div>
            ))}
          </div>

          <div className="preview__panels">
            {/* main chart */}
            <div className="preview__chart">
              <div className="preview__chart-head">
                <div>
                  <span className="preview__chart-title">Event throughput</span>
                  <span className="preview__chart-sub">Last 24 hours · live</span>
                </div>
                <div className="preview__tabs">
                  <span className="preview__tab preview__tab--active">24h</span>
                  <span className="preview__tab">7d</span>
                  <span className="preview__tab">30d</span>
                </div>
              </div>

              <div className="preview__chart-plot">
                <svg viewBox="0 0 560 200" preserveAspectRatio="none" className="preview__area">
                  <defs>
                    <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgba(123,92,255,0.45)" />
                      <stop offset="100%" stopColor="rgba(123,92,255,0)" />
                    </linearGradient>
                    <linearGradient id="areaLine" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#9d86ff" />
                      <stop offset="100%" stopColor="#4f6cff" />
                    </linearGradient>
                  </defs>
                  {/* grid */}
                  <g className="preview__grid">
                    <line x1="0" y1="50" x2="560" y2="50" />
                    <line x1="0" y1="100" x2="560" y2="100" />
                    <line x1="0" y1="150" x2="560" y2="150" />
                  </g>
                  <path
                    className="preview__area-fill"
                    d="M0 150 C60 140 90 110 140 118 C190 126 210 70 270 82 C320 92 350 50 410 58 C470 66 500 30 560 40 L560 200 L0 200 Z"
                  />
                  <path
                    className="preview__area-stroke"
                    d="M0 150 C60 140 90 110 140 118 C190 126 210 70 270 82 C320 92 350 50 410 58 C470 66 500 30 560 40"
                  />
                  <circle className="preview__area-dot" cx="410" cy="58" r="4.5" />
                </svg>
                <div className="preview__tooltip">
                  <span className="preview__tooltip-value">1.24M</span>
                  <span className="preview__tooltip-time">09:00 · peak</span>
                </div>
              </div>
            </div>

            {/* anomalies */}
            <div className="preview__side">
              <div className="preview__side-head">
                <span className="preview__chart-title">Live anomalies</span>
                <span className="preview__live">
                  <span className="preview__live-dot" />
                  live
                </span>
              </div>
              <ul className="preview__anoms">
                {anomalies.map((a) => (
                  <li className="preview__anom" key={a.source}>
                    <span className={`preview__sev preview__sev--${a.sev}`} />
                    <span className="preview__anom-text">
                      <span className="preview__anom-source">{a.source}</span>
                      <span className="preview__anom-note">{a.note}</span>
                    </span>
                    <span className="preview__anom-time">{a.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
