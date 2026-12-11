import portfolioData from '../data/portfolioData.js'

export default function AboutSection() {
  const { about, achievements, identity } = portfolioData

  return (
    <section className="section about-section section-shell" id="about" aria-labelledby="about-title">
      <div className="section-inner about-layout">
        <div className="about-art reveal" aria-hidden="true">
          <span className="about-art-index micro-label">A NOTE ON THE PROCESS</span>
          <span className="about-art-tag micro-label">B.TECH CE</span>
          <div className="about-art-monogram">{identity.monogram}</div>
          <span className="about-art-scribble">
            keep
            <br />
            making<span>.</span>
          </span>
          <span className="about-art-foot micro-label">LEARN / BUILD / SHARE</span>
        </div>

        <div className="about-copy reveal">
          <p className="micro-label section-kicker">
            <span className="eyebrow-line" />
            A bit about me
          </p>
          <h2 id="about-title">
            Good work starts with <em>curiosity.</em>
          </h2>
          <p className="about-lead">{identity.introduction}</p>
          <p className="about-body">{identity.about}</p>

          <ul className="achievement-list" aria-label="Highlights">
            {achievements.map((item) => (
              <li key={item.title}>
                <span className="achievement-dot" aria-hidden="true">✳</span>
                <span>
                  <strong>{item.title}</strong>
                  {item.description}
                </span>
              </li>
            ))}
          </ul>

          <div className="about-stats">
            {about.stats.map((stat) => (
              <div className="about-stat" key={stat.label}>
                <strong>
                  <span className="stat-count" data-target={stat.value}>
                    {stat.value}
                  </span>
                  {stat.suffix}
                </strong>
                <span className="micro-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
