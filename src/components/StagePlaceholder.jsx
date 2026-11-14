export default function StagePlaceholder({ id, title, stage, summary, status }) {
  return (
    <section className="stage-placeholder" id={id} aria-labelledby={`${id}-title`}>
      <div className="stage-placeholder-inner">
        <p className="micro-label"><span className="eyebrow-line" />{stage} / {status}</p>
        <h2 id={`${id}-title`}>{title}<em>.</em></h2>
        <p>{summary}</p>
      </div>
    </section>
  )
}
