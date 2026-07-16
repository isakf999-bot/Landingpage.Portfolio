import { useState } from 'react'
import { Button } from '../Button/Button'
import { IconCheck } from '../Icons/Icons'
import './Pricing.css'

type Billing = 'monthly' | 'annual'

interface Plan {
  name: string
  tagline: string
  monthly: number
  annual: number
  featured?: boolean
  cta: string
  variant: 'secondary' | 'primary'
  features: string[]
}

const plans: Plan[] = [
  {
    name: 'Starter',
    tagline: 'For side projects and first pipelines.',
    monthly: 0,
    annual: 0,
    cta: 'Start for free',
    variant: 'secondary',
    features: [
      '2 live sources',
      '10M events / month',
      '7-day retention',
      'Community support',
    ],
  },
  {
    name: 'Growth',
    tagline: 'For teams shipping on live data.',
    monthly: 79,
    annual: 63,
    featured: true,
    cta: 'Start free trial',
    variant: 'primary',
    features: [
      'Unlimited sources',
      '1B events / month',
      'AI forecasting + anomaly watch',
      '1-year retention',
      'Slack & webhook alerts',
      'Priority support',
    ],
  },
  {
    name: 'Enterprise',
    tagline: 'For scale, security and control.',
    monthly: -1,
    annual: -1,
    cta: 'Talk to sales',
    variant: 'secondary',
    features: [
      'Everything in Growth',
      'SSO / SAML + audit logs',
      'Custom retention & residency',
      'Dedicated environment',
      '99.99% SLA + solutions engineer',
    ],
  },
]

export function Pricing() {
  const [billing, setBilling] = useState<Billing>('annual')

  return (
    <section className="pricing section" id="pricing">
      <div className="container">
        <div className="section-head pricing__head reveal">
          <span className="eyebrow">Pricing</span>
          <h2>Start free. Scale when the signal pays for itself.</h2>
          <p>Every plan includes the full analytics engine. Upgrade for scale, AI and controls.</p>

          <div className="pricing__toggle" role="tablist" aria-label="Billing period">
            <button
              role="tab"
              aria-selected={billing === 'monthly'}
              className={`pricing__toggle-btn ${billing === 'monthly' ? 'is-on' : ''}`}
              onClick={() => setBilling('monthly')}
            >
              Monthly
            </button>
            <button
              role="tab"
              aria-selected={billing === 'annual'}
              className={`pricing__toggle-btn ${billing === 'annual' ? 'is-on' : ''}`}
              onClick={() => setBilling('annual')}
            >
              Annual
              <span className="pricing__save">−20%</span>
            </button>
            <span
              className={`pricing__toggle-thumb pricing__toggle-thumb--${billing}`}
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="pricing__grid">
          {plans.map((p, i) => {
            const price = billing === 'monthly' ? p.monthly : p.annual
            return (
              <article
                key={p.name}
                className={`plan ${p.featured ? 'plan--featured' : ''} reveal`}
                data-reveal-delay={i * 90}
              >
                {p.featured && <span className="plan__badge">Most popular</span>}
                <h3 className="plan__name">{p.name}</h3>
                <p className="plan__tagline">{p.tagline}</p>

                <div className="plan__price">
                  {price < 0 ? (
                    <span className="plan__custom">Custom</span>
                  ) : (
                    <>
                      <span className="plan__amount">${price}</span>
                      <span className="plan__period">/ mo{price > 0 ? '' : ''}</span>
                    </>
                  )}
                </div>
                {price > 0 && billing === 'annual' && (
                  <span className="plan__billed">billed annually</span>
                )}
                {price === 0 && <span className="plan__billed">free forever</span>}
                {price < 0 && <span className="plan__billed">tailored to your scale</span>}

                <Button
                  as="a"
                  href="#"
                  variant={p.variant}
                  size="lg"
                  className="plan__cta"
                >
                  {p.cta}
                </Button>

                <ul className="plan__features">
                  {p.features.map((f) => (
                    <li key={f} className="plan__feature">
                      <span className="plan__check">
                        <IconCheck />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
