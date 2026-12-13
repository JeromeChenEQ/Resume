const SectionWrapper = ({ title, sectionKey, expanded, onToggle, children }) => {
  const contentId = `section-${sectionKey}`

  return (
    <section className="resume-section">
      <h2 className="section-title">
        <button
          type="button"
          className="section-toggle"
          aria-expanded={expanded}
          aria-controls={contentId}
          onClick={() => onToggle(sectionKey)}
        >
          <span>{title}</span>
          <svg className={`chevron${expanded ? ' open' : ''}`} viewBox="0 0 24 24" aria-hidden="true">
            <path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </h2>
      {expanded && (
        <div id={contentId} className="section-content">
          {children}
        </div>
      )}
    </section>
  )
}

export default SectionWrapper
