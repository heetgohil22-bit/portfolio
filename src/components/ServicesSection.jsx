import portfolioData from '../data/portfolioData.js'

function ServiceIcon({ index }) {
  switch (index) {
    case 0:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      )
    case 1:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M3.6 9h16.8M3.6 15h16.8" />
          <path d="M12 3a14.5 14.5 0 0 0 0 18 14.5 14.5 0 0 0 0-18Z" />
        </svg>
      )
    case 2:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="6" height="6" rx="1.5" />
          <rect x="14" y="14" width="6" height="6" rx="1.5" />
          <path d="M10 7h4a2 2 0 0 1 2 2v5" />
          <path d="M7 10v5a2 2 0 0 0 2 2h5" />
        </svg>
      )
    case 3:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="6" rx="1.5" />
          <rect x="3" y="14" width="18" height="6" rx="1.5" />
          <circle cx="7" cy="7" r="1" fill="currentColor" />
          <circle cx="7" cy="17" r="1" fill="currentColor" />
        </svg>
      )
    case 4:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
          <path d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      )
  }
}

export default function ServicesSection() {
  return (
    <section className="section services-section section-shell" id="services" aria-labelledby="services-title">
      <div className="section-inner">
        <div className="section-heading reveal">
          <div>
            <p className="micro-label section-kicker">
              <span className="eyebrow-line" />
              Areas I enjoy
            </p>
            <h2 id="services-title">
              What I <em>do.</em>
            </h2>
          </div>
          <p className="section-intro">
            Ways I like to turn what I’m learning into practical, thoughtful work.
          </p>
        </div>

        <div className="services-grid">
          {portfolioData.services.map((service, index) => (
            <article className="service-card reveal" key={service.title}>
              <div className="service-card-top">
                <span className="micro-label service-number">0{index + 1} / 06</span>
                <span className="service-icon" aria-hidden="true">
                  <ServiceIcon index={index} />
                </span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
