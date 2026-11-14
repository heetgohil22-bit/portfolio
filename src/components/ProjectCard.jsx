function ProjectArtwork({ project, index }) {
  return (
    <div className={'project-art project-art-' + (index + 1)} aria-hidden="true">
      <div className="art-orbit" />
      <div className="art-window">
        <div className="art-toolbar"><span /><span /><span /><b>FIELD NOTES / 0{index + 1}</b></div>
        <div className="art-window-content">
          <p className="micro-label art-category">{project.category}</p>
          <h3 className="art-title">{project.title}</h3>
          {index === 0 && (
            <div className="art-dashboard">
              <div className="art-metric"><span>Overview</span><strong>84.6<span>%</span></strong><i /></div>
              <div className="art-bars">{[34, 57, 45, 78, 62, 91, 71].map((height, bar) => <i style={{ height: height + '%' }} key={bar} />)}</div>
              <div className="art-lines"><i /><i /><i /></div>
            </div>
          )}
          {index === 1 && (
            <div className="art-calculator">
              <div className="art-calc-display">1,248<span>.00</span></div>
              {['AC', '±', '%', '÷', '7', '8', '9', '×', '4', '5', '6', '−'].map((key) => <i key={key}>{key}</i>)}
            </div>
          )}
          {index === 2 && (
            <div className="art-swatches"><i /><i /><i /><i /><span>MADE TO MEASURE<br />WITH CARE</span></div>
          )}
          {index === 3 && (
            <div className="art-alert"><span>QUICK ACCESS / 24H</span><strong>Help is<br />within reach.</strong><i>Emergency services <b>→</b></i></div>
          )}
          {index === 4 && (
            <div className="art-grades"><span>STUDENT OVERVIEW</span><strong>Semester <em>01</em></strong><i /><i /><i /><b>GPA&nbsp;&nbsp; 3.82</b></div>
          )}
        </div>
      </div>
      <span className="art-corner-label micro-label">HG / PORTFOLIO</span>
    </div>
  )
}

export default function ProjectCard({ project, index }) {
  return (
    <article className="project-card reveal">
      <a className="project-link" href={project.link} target="_blank" rel="noopener noreferrer" aria-label={'Visit ' + project.title + ' (opens in a new tab)'}>
        <ProjectArtwork project={project} index={index} />
        <div className="project-info">
          <div>
            <p className="micro-label project-category">{project.category}</p>
            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">{project.description}</p>
          </div>
          <span className="project-arrow" aria-hidden="true">↗</span>
          <ul className="project-stack" aria-label="Built with">
            {project.stack.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </a>
    </article>
  )
}
