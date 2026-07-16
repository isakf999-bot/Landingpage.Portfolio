import { Button } from '../Button/Button'
import { IconArrow } from '../Icons/Icons'
import './CTA.css'

export function CTA() {
  return (
    <section className="cta section">
      <div className="container">
        <div className="cta__card reveal">
          <div className="cta__glow" aria-hidden="true" />
          <div className="cta__stars" aria-hidden="true" />
          <div className="cta__content">
            <h2 className="cta__title">
              Stop watching dashboards.
              <br />
              Let them watch your business.
            </h2>
            <p className="cta__sub">
              Connect your first source in minutes and see Nebula forecast, alert and explain — free
              for 14 days, no credit card.
            </p>
            <div className="cta__actions">
              <Button as="a" href="#pricing" size="lg">
                Start free
                <IconArrow data-arrow />
              </Button>
              <Button as="a" href="#" variant="secondary" size="lg">
                Book a demo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
