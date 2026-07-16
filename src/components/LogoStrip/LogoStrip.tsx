import './LogoStrip.css'

const logos = ['Northwind', 'Lumen', 'Vertex', 'Cascade', 'Foundry', 'Halcyon']

export function LogoStrip() {
  return (
    <section className="logos" aria-label="Companies using Nebula">
      <div className="container">
        <p className="logos__caption">Trusted by data teams at fast-moving companies</p>
        <div className="logos__row">
          {logos.map((name) => (
            <span key={name} className="logos__item">
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
