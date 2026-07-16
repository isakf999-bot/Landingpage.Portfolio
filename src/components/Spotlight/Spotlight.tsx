import { useState } from 'react'
import { IconArrow } from '../Icons/Icons'
import './Spotlight.css'

const steps = [
  {
    n: '01',
    title: 'Connect your sources',
    desc: 'Point Nebula at a warehouse, event stream or product SDK. Managed sync keeps it fresh — no pipelines to babysit.',
    code: [
      { t: 'nebula connect', c: 'cmd' },
      { t: '  --source postgres://prod', c: 'arg' },
      { t: '  --stream kafka://events', c: 'arg' },
      { t: '✓ 2 sources live · syncing', c: 'ok' },
    ],
  },
  {
    n: '02',
    title: 'Model every metric',
    desc: 'Nebula profiles each metric and fits a forecasting model automatically — seasonality, trend and confidence, out of the box.',
    code: [
      { t: 'nebula model checkout.revenue', c: 'cmd' },
      { t: '  seasonality: weekly + daily', c: 'arg' },
      { t: '  horizon: 14d', c: 'arg' },
      { t: '✓ accuracy 98.6% · deployed', c: 'ok' },
    ],
  },
  {
    n: '03',
    title: 'Act on what matters',
    desc: 'Route anomalies to Slack, trigger a webhook, or share a live view. The signal reaches the right person before it becomes a fire.',
    code: [
      { t: 'nebula alert checkout.latency', c: 'cmd' },
      { t: '  when: outside 99% band', c: 'arg' },
      { t: '  notify: #oncall', c: 'arg' },
      { t: '✓ alert armed · watching', c: 'ok' },
    ],
  },
]

export function Spotlight() {
  const [active, setActive] = useState(0)

  return (
    <section className="spotlight section" id="spotlight">
      <div className="spotlight__glow" aria-hidden="true" />
      <div className="container spotlight__grid">
        <div className="spotlight__left reveal">
          <span className="eyebrow">How it works</span>
          <h2 className="spotlight__title">Live in an afternoon, not a quarter.</h2>
          <p className="spotlight__lead">
            Three steps from raw data to a system that watches your business for you. Click through
            to see each one.
          </p>

          <div className="spotlight__steps">
            {steps.map((s, i) => (
              <button
                key={s.n}
                className={`spotlight__step ${active === i ? 'spotlight__step--active' : ''}`}
                onClick={() => setActive(i)}
                aria-pressed={active === i}
              >
                <span className="spotlight__step-n">{s.n}</span>
                <span className="spotlight__step-body">
                  <span className="spotlight__step-title">{s.title}</span>
                  <span className="spotlight__step-desc">{s.desc}</span>
                </span>
                <IconArrow className="spotlight__step-arrow" data-arrow />
              </button>
            ))}
          </div>
        </div>

        <div className="spotlight__right reveal" data-reveal-delay="120">
          <div className="spotlight__terminal">
            <div className="spotlight__term-bar">
              <span className="spotlight__dot" />
              <span className="spotlight__dot" />
              <span className="spotlight__dot" />
              <span className="spotlight__term-title">nebula — {steps[active].title.toLowerCase()}</span>
            </div>
            <pre className="spotlight__term-body" key={active}>
              {steps[active].code.map((line, i) => (
                <code key={i} className={`spotlight__line spotlight__line--${line.c}`}>
                  {line.c === 'cmd' && <span className="spotlight__prompt">$</span>}
                  {line.t}
                </code>
              ))}
            </pre>
          </div>
        </div>
      </div>
    </section>
  )
}
