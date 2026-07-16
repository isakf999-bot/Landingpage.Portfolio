import {
  IconPulse,
  IconForecast,
  IconRadar,
  IconOrbitTeam,
  IconShield,
  IconGrid,
  IconBolt,
} from '../Icons/Icons'
import './Features.css'

export function Features() {
  return (
    <section className="features section" id="features">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">The platform</span>
          <h2>
            Everything you need to move
            <br />
            from raw signal to decision.
          </h2>
          <p>
            One connected surface for ingestion, prediction and action — no glue code, no
            warehouse round-trips, no waiting for tomorrow's report.
          </p>
        </div>

        <div className="features__bento">
          {/* Large feature — spans two columns */}
          <article className="feature feature--wide reveal">
            <div className="feature__body">
              <span className="feature__icon">
                <IconForecast />
              </span>
              <h3 className="feature__title">Forecasts you can act on</h3>
              <p className="feature__desc">
                Nebula trains a model per metric automatically and projects the next hours or
                weeks with calibrated confidence bands — so you're planning against what's
                coming, not what already happened.
              </p>
            </div>
            <div className="feature__visual" aria-hidden="true">
              <svg viewBox="0 0 420 150" preserveAspectRatio="none" className="feature__chart">
                <defs>
                  <linearGradient id="fcFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgba(123,92,255,0.35)" />
                    <stop offset="100%" stopColor="rgba(123,92,255,0)" />
                  </linearGradient>
                </defs>
                {/* confidence band */}
                <path
                  className="feature__band"
                  d="M215 78 C260 70 300 44 340 40 C370 37 400 34 420 30 L420 92 C400 84 370 84 340 88 C300 92 260 104 215 108 Z"
                />
                {/* history */}
                <path className="feature__hist" d="M0 96 C40 92 70 70 110 78 C150 86 175 60 215 66" />
                {/* forecast (dashed) */}
                <path
                  className="feature__fc"
                  d="M215 66 C260 58 300 34 340 32 C380 30 405 26 420 22"
                />
                <path className="feature__fcfill" d="M0 96 C40 92 70 70 110 78 C150 86 175 60 215 66 L215 150 L0 150 Z" />
                <line className="feature__now" x1="215" y1="8" x2="215" y2="140" />
                <circle className="feature__pt" cx="215" cy="66" r="4" />
              </svg>
              <span className="feature__now-label">now</span>
            </div>
          </article>

          {/* Tall feature */}
          <article className="feature feature--tall reveal" data-reveal-delay="60">
            <span className="feature__icon">
              <IconRadar />
            </span>
            <h3 className="feature__title">Anomaly watch</h3>
            <p className="feature__desc">
              Every stream is scored continuously. When a metric drifts outside its expected
              envelope, Nebula alerts the right channel with root-cause context attached.
            </p>
            <ul className="feature__mini">
              <li><span className="feature__mini-dot feature__mini-dot--high" />checkout-api · latency</li>
              <li><span className="feature__mini-dot feature__mini-dot--med" />auth · error rate</li>
              <li><span className="feature__mini-dot feature__mini-dot--low" />edge · cache drift</li>
            </ul>
          </article>

          {/* Standard cells */}
          <article className="feature reveal" data-reveal-delay="0">
            <span className="feature__icon">
              <IconPulse />
            </span>
            <h3 className="feature__title">Real-time pipelines</h3>
            <p className="feature__desc">
              Sub-second ingestion from any source. Query the live stream and the last two years
              in the same breath.
            </p>
          </article>

          <article className="feature reveal" data-reveal-delay="80">
            <span className="feature__icon">
              <IconOrbitTeam />
            </span>
            <h3 className="feature__title">Built for teams</h3>
            <p className="feature__desc">
              Shared views, comments and annotations. Everyone sees the same numbers, updated the
              same instant.
            </p>
          </article>

          <article className="feature reveal" data-reveal-delay="160">
            <span className="feature__icon">
              <IconGrid />
            </span>
            <h3 className="feature__title">80+ integrations</h3>
            <p className="feature__desc">
              Warehouses, queues, product analytics and billing — connect a source in minutes with
              managed sync.
            </p>
          </article>

          {/* Wide bottom feature with dual points */}
          <article className="feature feature--split reveal">
            <div className="feature__split-item">
              <span className="feature__icon feature__icon--sm">
                <IconShield />
              </span>
              <div>
                <h3 className="feature__title feature__title--sm">SOC 2 &amp; role-based access</h3>
                <p className="feature__desc">
                  Row-level policies, audit logs and encryption in transit and at rest by default.
                </p>
              </div>
            </div>
            <div className="feature__split-divider" aria-hidden="true" />
            <div className="feature__split-item">
              <span className="feature__icon feature__icon--sm">
                <IconBolt />
              </span>
              <div>
                <h3 className="feature__title feature__title--sm">Millisecond queries</h3>
                <p className="feature__desc">
                  A columnar engine tuned for time-series keeps dashboards instant, even at billions
                  of rows.
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
