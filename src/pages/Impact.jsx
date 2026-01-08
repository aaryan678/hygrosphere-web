import { motion } from 'framer-motion'
import ComparisonTable from '../components/ComparisonTable'
import CountUpMetric from '../components/CountUpMetric'
import { HomeIcon, BookIcon, AlertIcon, LeafIcon, ClockIcon, WaterDropIcon, DollarIcon, BuildingIcon, UsersIcon, HandshakeIcon } from '../components/Icons'
import './Impact.css'

function Impact() {
  const targetUsers = [
    {
      icon: <HomeIcon size={24} color="#0EA5E9" />,
      title: 'Rural Households',
      description: 'Low-income families in water-stressed regions'
    },
    {
      icon: <BookIcon size={24} color="#0EA5E9" />,
      title: 'Schools & Anganwadis',
      description: 'Off-grid educational institutions'
    },
    {
      icon: <AlertIcon size={24} color="#0EA5E9" />,
      title: 'Emergency Relief',
      description: 'Disaster-affected communities'
    },
    {
      icon: <LeafIcon size={24} color="#0EA5E9" />,
      title: 'Agricultural Communities',
      description: 'Farming areas with depleting groundwater'
    }
  ]

  const buyers = [
    {
      tag: 'B2G',
      icon: <BuildingIcon size={20} color="#0EA5E9" />,
      title: 'Government',
      examples: ['Panchayats', 'State programs', 'Jal Jeevan Mission']
    },
    {
      tag: 'B2B',
      icon: <HandshakeIcon size={20} color="#FBBF24" />,
      title: 'Organizations',
      examples: ['NGOs', 'CSR programs', 'Relief agencies']
    },
    {
      tag: 'D2C',
      icon: <UsersIcon size={20} color="#0EA5E9" />,
      title: 'Direct Sales',
      examples: ['Local shops', 'SHGs', 'Entrepreneurs']
    }
  ]

  const metrics = [
    { icon: <ClockIcon size={28} color="#fff" />, value: 200, suffix: 'M+', label: 'Hours saved daily' },
    { icon: <WaterDropIcon size={28} color="#fff" />, value: 10, suffix: 'K+', label: 'Lives impacted' },
    { icon: <LeafIcon size={28} color="#fff" />, value: 0, displayText: 'Zero', label: 'Carbon footprint' },
    { icon: <DollarIcon size={28} color="#fff" />, value: 8, prefix: '₹', suffix: 'K+', label: 'Savings/year' }
  ]

  return (
    <div className="impact-page">
      <section className="section">
        <div className="container">
          <motion.div
            className="page-header"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h1 className="page-title">Impact & Reach</h1>
            <div className="page-divider"></div>
          </motion.div>
        </div>
      </section>

      {/* Target Users - 4 items */}
      <section className="users-section section">
        <div className="container">
          <h2 className="section-heading text-center">Who We Serve</h2>
          <div className="users-grid">
            {targetUsers.map((user, index) => (
              <motion.div
                key={index}
                className="user-card"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <div className="user-icon">{user.icon}</div>
                <h3>{user.title}</h3>
                <p>{user.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Distribution - 3 items */}
      <section className="buyers-section section">
        <div className="container">
          <h2 className="section-heading text-center">Distribution Channels</h2>
          <div className="buyers-grid">
            {buyers.map((buyer, index) => (
              <motion.div
                key={index}
                className="buyer-card"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <div className="buyer-header">
                  <span className={`buyer-tag ${buyer.tag.toLowerCase()}`}>{buyer.tag}</span>
                  <div className="buyer-icon">{buyer.icon}</div>
                </div>
                <h3>{buyer.title}</h3>
                <ul>
                  {buyer.examples.map((ex, i) => (
                    <li key={i}>{ex}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Metrics - 4 items */}
      <section className="metrics-section section">
        <div className="container">
          <motion.div
            className="metrics-box"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true }}
          >
            <h2>Projected Impact at Scale</h2>
            <div className="metrics-grid">
              {metrics.map((metric, index) => (
                <div key={index} className="metric-item">
                  <div className="metric-icon">{metric.icon}</div>
                  <div className="metric-value">
                    {metric.displayText ? (
                      metric.displayText
                    ) : (
                      <CountUpMetric 
                        value={metric.value} 
                        prefix={metric.prefix || ''} 
                        suffix={metric.suffix || ''} 
                      />
                    )}
                  </div>
                  <div className="metric-label">{metric.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="comparison-section section">
        <div className="container">
          <h2 className="section-heading text-center">HygroSphere vs Competitors</h2>
          <ComparisonTable />
        </div>
      </section>
    </div>
  )
}

export default Impact
