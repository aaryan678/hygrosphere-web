import './Timeline.css'

function Timeline({ items, variant = 'blue' }) {
  return (
    <div className={`timeline timeline-${variant}`}>
      {items.map((item, index) => (
        <div key={index} className="timeline-item">
          <div className="timeline-marker">
            <div className="timeline-dot"></div>
            {index < items.length - 1 && <div className="timeline-line"></div>}
          </div>
          <div className="timeline-content">
            {item.label && <div className="timeline-label">{item.label}</div>}
            <h3 className="timeline-title">{item.title}</h3>
            {item.description && (
              <p className="timeline-description">{item.description}</p>
            )}
            {item.points && (
              <ul className="timeline-points">
                {item.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export default Timeline

