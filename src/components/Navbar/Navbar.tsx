import { useEffect, useState } from 'react'
import { Button } from '../Button/Button'
import {
  NebulaMark,
  IconChevron,
  IconMenu,
  IconClose,
  IconPulse,
  IconForecast,
  IconRadar,
  IconGrid,
} from '../Icons/Icons'
import './Navbar.css'

const productMenu = [
  { icon: IconPulse, title: 'Live Streams', desc: 'Ingest millions of events per second' },
  { icon: IconForecast, title: 'Forecasting', desc: 'AI models that predict what comes next' },
  { icon: IconRadar, title: 'Anomaly Watch', desc: 'Catch the outliers before they cost you' },
  { icon: IconGrid, title: 'Integrations', desc: '80+ native sources and destinations' },
]

const links = [
  { label: 'Customers', href: '#testimonials' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Docs', href: '#' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when the mobile sheet is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__inner container">
        <a className="nav__brand" href="#top" aria-label="Nebula home">
          <NebulaMark className="nav__mark" />
          <span className="nav__wordmark">Nebula</span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          <div className="nav__item nav__item--has-menu">
            <button className="nav__link" aria-haspopup="true">
              Product
              <IconChevron className="nav__chevron" />
            </button>
            <div className="nav__dropdown" role="menu">
              <div className="nav__dropdown-grid">
                {productMenu.map(({ icon: Icon, title, desc }) => (
                  <a key={title} className="nav__menu-card" href="#features" role="menuitem">
                    <span className="nav__menu-icon">
                      <Icon width={20} height={20} />
                    </span>
                    <span className="nav__menu-text">
                      <span className="nav__menu-title">{title}</span>
                      <span className="nav__menu-desc">{desc}</span>
                    </span>
                  </a>
                ))}
              </div>
              <a className="nav__dropdown-foot" href="#features">
                Explore the full platform
                <IconChevron className="nav__chevron nav__chevron--right" />
              </a>
            </div>
          </div>

          {links.map((l) => (
            <a key={l.label} className="nav__link" href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <a className="nav__signin" href="#">
            Sign in
          </a>
          <Button as="a" href="#pricing" size="md">
            Start free
          </Button>
        </div>

        <button
          className="nav__burger"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <IconClose /> : <IconMenu />}
        </button>
      </div>

      {/* Mobile sheet */}
      <div className={`nav__mobile ${mobileOpen ? 'nav__mobile--open' : ''}`}>
        <div className="nav__mobile-inner">
          <a className="nav__mobile-link" href="#features" onClick={() => setMobileOpen(false)}>
            Product
          </a>
          {links.map((l) => (
            <a
              key={l.label}
              className="nav__mobile-link"
              href={l.href}
              onClick={() => setMobileOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <div className="nav__mobile-actions">
            <Button
              as="a"
              href="#"
              variant="secondary"
              size="lg"
              onClick={() => setMobileOpen(false)}
            >
              Sign in
            </Button>
            <Button as="a" href="#pricing" size="lg" onClick={() => setMobileOpen(false)}>
              Start free
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
