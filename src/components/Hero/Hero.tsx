import { Button } from '../Button/Button'
import { ProductPreview } from '../ProductPreview/ProductPreview'
import { IconArrow, IconSparkle, IconPlay } from '../Icons/Icons'
import './Hero.css'

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__grid-lines" aria-hidden="true" />

      <div className="container hero__content">
        <a className="hero__badge" href="#features">
          <span className="hero__badge-icon">
            <IconSparkle />
          </span>
          <span className="hero__badge-text">Forecasting AI is now live</span>
          <IconArrow className="hero__badge-arrow" data-arrow />
        </a>

        <h1 className="hero__title">
          Turn raw events into
          <br />
          <span className="gradient-text">decisions in real time.</span>
        </h1>

        <p className="hero__sub">
          Nebula unifies every data stream, forecasts what happens next, and flags the
          anomalies that matter — so your team acts on signal, not stale dashboards.
        </p>

        <div className="hero__cta">
          <Button as="a" href="#pricing" size="lg">
            Start free
            <IconArrow data-arrow />
          </Button>
          <Button as="a" href="#spotlight" variant="secondary" size="lg">
            <IconPlay />
            Watch demo
          </Button>
        </div>

        <p className="hero__trust">
          No credit card&nbsp;·&nbsp;SOC&nbsp;2 Type&nbsp;II&nbsp;·&nbsp;Free for 14 days
        </p>
      </div>

      <div className="container hero__preview">
        <ProductPreview />
      </div>
    </section>
  )
}
