import portfolioData from '../data/portfolioData.js'

export default function Hero() {
  const { hero, identity } = portfolioData

  return (
    <section className="hero section-shell" id="home" aria-labelledby="hero-title">
      <div className="hero-backdrop" aria-hidden="true">
        <span className="backdrop-orbit backdrop-orbit-one" />
        <span className="backdrop-orbit backdrop-orbit-two" />
        <span className="backdrop-cross">+</span>
      </div>
      <div className="hero-content">
        <div className="hero-copy">
          <p className="micro-label hero-eyebrow"><span className="eyebrow-line" />{hero.eyebrow}</p>
          <h1 className="hero-title" id="hero-title">
            <span className="hero-line hero-line-first">{hero.firstLine}</span>
            <span className="hero-line hero-line-second"><em>{hero.accentWord}</em><span className="title-period">.</span></span>
          </h1>
          <p className="hero-role">{identity.role}<span className="role-divider">/</span><span className="hero-study">{identity.study}</span></p>
          <p className="hero-description">{identity.tagline}</p>
          <div className="hero-buttons">
            <a className="button button-lime" href="#work">{hero.workLinkLabel}<span aria-hidden="true">↗</span></a>
            <a className="button button-quiet" href="#about">{hero.aboutLinkLabel}<span aria-hidden="true">↓</span></a>
          </div>
        </div>

        <div className="hero-art" aria-label={identity.name + ' monogram artwork'}>
          <div className="hero-art-halo" aria-hidden="true" />
          <div className="hero-art-grid" aria-hidden="true" />
          <span className="hero-art-label micro-label">DESIGN / DEVELOP / REPEAT</span>
          <div className="hero-monogram-wrap" aria-hidden="true">
            <span className="hero-monogram">{identity.monogram}</span>
            <span className="hero-monogram-outline">{identity.monogram}</span>
          </div>
          <span className="hero-art-word hero-art-word-back" aria-hidden="true">CURIOUS</span>
          <span className="hero-art-word hero-art-word-front" aria-hidden="true">BY DEFAULT</span>
          <span className="hero-art-caption micro-label">A LITTLE BIT OF CODE.<br />A LOT OF CURIOSITY.</span>
        </div>

        <div className="hero-status micro-label">
          <span className="status-dot" />
          {identity.availability}
        </div>
        <a className="hero-scroll" href="#work" aria-label={hero.scrollLinkLabel}>
          <span className="scroll-copy">SCROLL TO EXPLORE</span>
          <span className="scroll-icon" aria-hidden="true">↓</span>
        </a>
      </div>

      <div className="hero-marquee">
        <div className="marquee-track" aria-hidden="true">
          {[...hero.marquee, ...hero.marquee].map((phrase, index) => (
            <span className="marquee-item" key={phrase + '-' + index}>{phrase}<span>✳</span></span>
          ))}
        </div>
      </div>
    </section>
  )
}
