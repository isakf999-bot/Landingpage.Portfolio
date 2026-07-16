import { useState } from 'react'
import {
  NebulaMark,
  IconArrow,
  IconX,
  IconGithub,
  IconLinkedin,
} from '../Icons/Icons'
import './Footer.css'

const columns = [
  {
    title: 'Product',
    links: ['Overview', 'Forecasting', 'Anomaly watch', 'Integrations', 'Changelog'],
  },
  {
    title: 'Company',
    links: ['About', 'Careers', 'Customers', 'Blog', 'Contact'],
  },
  {
    title: 'Resources',
    links: ['Docs', 'API reference', 'Status', 'Security', 'System guarantees'],
  },
]

export function Footer() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setSent(true)
    setEmail('')
  }

  return (
    <footer className="footer">
      <div className="footer__glow" aria-hidden="true" />
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand-col">
            <a className="footer__brand" href="#top" aria-label="Nebula home">
              <NebulaMark className="footer__mark" />
              <span>Nebula</span>
            </a>
            <p className="footer__tag">
              The intelligence layer for modern teams. Turn raw events into decisions in real time.
            </p>

            <form className="footer__news" onSubmit={onSubmit}>
              <label className="footer__news-label" htmlFor="footer-email">
                Get the monthly changelog
              </label>
              <div className="footer__news-row">
                <input
                  id="footer-email"
                  className="footer__input"
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-label="Email address"
                  required
                />
                <button className="footer__submit" type="submit" aria-label="Subscribe">
                  <IconArrow data-arrow />
                </button>
              </div>
              <span className={`footer__note ${sent ? 'footer__note--ok' : ''}`}>
                {sent ? "You're on the list — welcome aboard." : 'No spam. Unsubscribe anytime.'}
              </span>
            </form>
          </div>

          <div className="footer__links">
            {columns.map((col) => (
              <div className="footer__col" key={col.title}>
                <h4 className="footer__col-title">{col.title}</h4>
                <ul>
                  {col.links.map((l) => (
                    <li key={l}>
                      <a className="footer__link" href="#">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">© {new Date().getFullYear()} Nebula Labs, Inc. All rights reserved.</p>
          <div className="footer__legal">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Security</a>
          </div>
          <div className="footer__social">
            <a href="#" className="footer__soc" aria-label="Nebula on X">
              <IconX />
            </a>
            <a href="#" className="footer__soc" aria-label="Nebula on GitHub">
              <IconGithub />
            </a>
            <a href="#" className="footer__soc" aria-label="Nebula on LinkedIn">
              <IconLinkedin />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
