import './FeatureCard.css'

function FeatureCard({ icon, title, description, variant = 'blue' }) {
  return (
    <div className={`feature-card feature-card-${variant}`}>
      <div className="feature-icon">{icon}</div>
      <h3 className="feature-title">{title}</h3>
      <p className="feature-description">{description}</p>
    </div>
  )
}

export default FeatureCard

