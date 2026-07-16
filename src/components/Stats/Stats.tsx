import './Stats.css'

const stats = [
  { value: '2.4M', unit: '/sec', label: 'Events ingested at peak, per workspace' },
  { value: '98.6', unit: '%', label: 'Median forecast accuracy across models' },
  { value: '40', unit: '%', label: 'Faster time-to-decision reported by teams' },
  { value: '99.99', unit: '%', label: 'Platform uptime over the last 12 months' },
]

export function Stats() {
  return (
    <section className="stats section">
      <div className="container">
        <div className="stats__row reveal">
          {stats.map((s, i) => (
            <div className="stats__item" key={s.label} data-reveal-delay={i * 80}>
              <div className="stats__value">
                {s.value}
                <span className="stats__unit">{s.unit}</span>
              </div>
              <p className="stats__label">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
