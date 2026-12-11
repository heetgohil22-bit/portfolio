function ProjectArtwork({ project, index }) {
  return (
    <div className={'project-art project-art-' + (index + 1)} aria-hidden="true">
      <div className="art-orbit" />
      <div className="art-window">
        <div className="art-toolbar">
          <div className="art-dots">
            <span />
            <span />
            <span />
          </div>
          <b>FIELD NOTES / 0{index + 1}</b>
          <span className="art-live-badge">LIVE ↗</span>
        </div>
        <div className="art-window-content">
          <p className="micro-label art-category">{project.category}</p>
          <h3 className="art-title">{project.title}</h3>

          {index === 0 && (
            <div className="art-dashboard">
              <div className="art-metric">
                <span>Live Telemetry</span>
                <strong>
                  84.6<span>%</span>
                </strong>
                <i />
                <div className="art-submetrics">
                  <span>SYNC: 12ms</span>
                  <span>NODES: 24</span>
                </div>
              </div>
              <div className="art-bars">
                {[36, 58, 44, 78, 63, 92, 74].map((height, bar) => (
                  <i style={{ height: height + '%' }} key={bar} />
                ))}
              </div>
            </div>
          )}

          {index === 1 && (
            <div className="art-calculator">
              <div className="art-calc-display">
                <small>sin(45°) × 1,248</small>
                <div>
                  1,248<span>.00</span>
                </div>
              </div>
              {['AC', '±', '%', '÷', '7', '8', '9', '×', '4', '5', '6', '−'].map((key) => (
                <i key={key}>{key}</i>
              ))}
            </div>
          )}

          {index === 2 && (
            <div className="art-swatches">
              <i />
              <i />
              <i />
              <i />
              <div className="art-swatches-meta">
                <span>
                  MADE TO MEASURE
                  <br />
                  WITH CARE
                </span>
                <b>BESPOKE / EST.</b>
              </div>
            </div>
          )}

          {index === 3 && (
            <div className="art-alert">
              <span>QUICK ACCESS / 24H</span>
              <strong>
                Help is
                <br />
                within reach.
              </strong>
              <div className="art-alert-chips">
                <span>112 SOS</span>
                <span>MEDICAL</span>
                <span>FIRE</span>
              </div>
              <i>
                Emergency services <b>→</b>
              </i>
            </div>
          )}

          {index === 4 && (
            <div className="art-grades">
              <span>STUDENT OVERVIEW</span>
              <strong>
                Semester <em>01</em>
              </strong>
              <div className="art-grade-bars">
                <i />
                <i />
                <i />
              </div>
              <div className="art-grade-foot">
                <b>GPA&nbsp;&nbsp;3.82</b>
                <span>ON TRACK</span>
              </div>
            </div>
          )}
        </div>
      </div>
      <span className="art-corner-label micro-label">HG / 0{index + 1}</span>
    </div>
  )
}

export default function ProjectCard({ project, index }) {
  return (
    <article className="project-card reveal">
      <a
        className="project-link"
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={'Visit ' + project.title + ' (opens in a new tab)'}
      >
        <ProjectArtwork project={project} index={index} />
        <div className="project-info">
          <div className="project-info-head">
            <div>
              <p className="micro-label project-category">
                <span className="project-num">0{index + 1}</span>
                {project.category}
              </p>
              <h3 className="project-title">{project.title}</h3>
            </div>
            <span className="project-arrow" aria-hidden="true">↗</span>
          </div>
          <p className="project-description">{project.description}</p>
          <div className="project-footer">
            <ul className="project-stack" aria-label="Built with">
              {project.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <span className="project-cta micro-label" aria-hidden="true">
              View live ↗
            </span>
          </div>
        </div>
      </a>
    </article>
  )
}
