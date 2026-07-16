import './Testimonials.css'

const featured = {
  quote:
    'We replaced three dashboards and a fragile alerting script with Nebula. It caught a checkout regression twelve minutes before our old monitoring would have — that alone paid for the year.',
  name: 'Amara Okafor',
  role: 'VP Data, Northwind',
  initials: 'AO',
}

const others = [
  {
    quote:
      'The forecasts are eerily good. Our capacity planning went from a monthly spreadsheet to a live view the whole team trusts.',
    name: 'Daniel Reyes',
    role: 'Head of Platform, Vertex',
    initials: 'DR',
  },
  {
    quote:
      'Set up in an afternoon. Anomaly alerts land in Slack with the context we used to spend an hour digging for.',
    name: 'Lena Fischer',
    role: 'Staff SRE, Cascade',
    initials: 'LF',
  },
  {
    quote:
      'Finally one place where product, growth and engineering look at the same numbers. No more “which dashboard is right?”.',
    name: 'Priya Nair',
    role: 'Director of Growth, Lumen',
    initials: 'PN',
  },
]

export function Testimonials() {
  return (
    <section className="tst section" id="testimonials">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Loved by data teams</span>
          <h2>The signal, not the noise.</h2>
        </div>

        <div className="tst__grid">
          <figure className="tst__feature reveal">
            <div className="tst__quote-mark" aria-hidden="true">“</div>
            <blockquote className="tst__feature-quote">{featured.quote}</blockquote>
            <figcaption className="tst__author">
              <span className="tst__avatar tst__avatar--lg">{featured.initials}</span>
              <span className="tst__author-meta">
                <span className="tst__name">{featured.name}</span>
                <span className="tst__role">{featured.role}</span>
              </span>
            </figcaption>
          </figure>

          <div className="tst__col">
            {others.map((t, i) => (
              <figure className="tst__card reveal" key={t.name} data-reveal-delay={i * 80}>
                <blockquote className="tst__card-quote">{t.quote}</blockquote>
                <figcaption className="tst__author">
                  <span className="tst__avatar">{t.initials}</span>
                  <span className="tst__author-meta">
                    <span className="tst__name">{t.name}</span>
                    <span className="tst__role">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
