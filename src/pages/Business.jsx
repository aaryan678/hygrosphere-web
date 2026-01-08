import { motion } from 'framer-motion'
import { FactoryIcon, PackageIcon, ToolIcon, TrendingUpIcon } from '../components/Icons'
import './Business.css'

function Business() {
  const scalability = [
    {
      icon: <FactoryIcon size={24} color="#0EA5E9" />,
      title: 'Local Manufacturing',
      desc: 'Simple assembly enables local production facilities'
    },
    {
      icon: <PackageIcon size={24} color="#0EA5E9" />,
      title: 'Available Materials',
      desc: 'All components use locally-sourceable materials'
    },
    {
      icon: <ToolIcon size={24} color="#0EA5E9" />,
      title: 'Easy Maintenance',
      desc: 'Simple design allows community-level repairs'
    },
    {
      icon: <TrendingUpIcon size={24} color="#0EA5E9" />,
      title: 'Growing Market',
      desc: '2.2B people lack safe water globally'
    }
  ]

  return (
    <div className="business-page">
      <section className="section">
        <div className="container">
          <motion.div
            className="page-header"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h1 className="page-title">Can This Scale?</h1>
            <div className="page-divider"></div>
          </motion.div>
        </div>
      </section>

      {/* Pricing */}
      <section className="pricing-section section">
        <div className="container">
          <h2 className="section-heading text-center">Cost & Pricing</h2>
          <div className="pricing-grid">
            <motion.div
              className="cost-card"
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
            >
              <h3>Production Cost</h3>
              <div className="cost-lines">
                <div className="cost-line">
                  <span>Materials</span>
                  <span>₹245</span>
                </div>
                <div className="cost-line">
                  <span>Manufacturing</span>
                  <span>₹100</span>
                </div>
                <div className="cost-line total">
                  <span>Total Cost</span>
                  <span>₹345</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="arrow-box"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#0EA5E9" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12"/>
                <polyline points="12 5 19 12 12 19"/>
              </svg>
            </motion.div>

            <motion.div
              className="price-card"
              initial={{ opacity: 0, x: 15 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
            >
              <h3>Selling Price</h3>
              <div className="price-display">
                <span className="rupee">₹</span>
                <span className="amount">400</span>
              </div>
              <div className="margin-info">
                <span className="margin-label">Gross Margin</span>
                <span className="margin-value">~15.5%</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Distribution */}
      <section className="distribution-section section">
        <div className="container">
          <h2 className="section-heading text-center">How We Reach Users</h2>
          <div className="distribution-grid">
            <motion.div
              className="pie-container"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
            >
              <svg viewBox="0 0 200 200" className="pie-chart">
                <circle cx="100" cy="100" r="80" fill="none" stroke="#0EA5E9" strokeWidth="50" strokeDasharray="201 503" strokeDashoffset="0" transform="rotate(-90 100 100)"/>
                <circle cx="100" cy="100" r="80" fill="none" stroke="#0284C7" strokeWidth="50" strokeDasharray="176 503" strokeDashoffset="-201" transform="rotate(-90 100 100)"/>
                <circle cx="100" cy="100" r="80" fill="none" stroke="#FCD34D" strokeWidth="50" strokeDasharray="125 503" strokeDashoffset="-377" transform="rotate(-90 100 100)"/>
                <circle cx="100" cy="100" r="45" fill="white"/>
              </svg>
              <div className="pie-legend">
                <div className="legend-item">
                  <span className="legend-dot" style={{background: '#0EA5E9'}}></span>
                  D2C (40%)
                </div>
                <div className="legend-item">
                  <span className="legend-dot" style={{background: '#0284C7'}}></span>
                  B2G (35%)
                </div>
                <div className="legend-item">
                  <span className="legend-dot" style={{background: '#FCD34D'}}></span>
                  B2B (25%)
                </div>
              </div>
            </motion.div>

            <motion.div
              className="channels-list"
              initial={{ opacity: 0, x: 15 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="channel-item">
                <div className="channel-tag d2c">D2C</div>
                <div className="channel-text">
                  <h4>Direct to Consumer</h4>
                  <p>Local shops and community entrepreneurs sell directly to families. SHGs act as distribution partners.</p>
                </div>
              </div>
              <div className="channel-item">
                <div className="channel-tag b2g">B2G</div>
                <div className="channel-text">
                  <h4>Business to Government</h4>
                  <p>Panchayats and state programs deploy units. Integration with Jal Jeevan Mission.</p>
                </div>
              </div>
              <div className="channel-item">
                <div className="channel-tag b2b">B2B</div>
                <div className="channel-text">
                  <h4>Business to Business</h4>
                  <p>NGOs and CSR projects buy in bulk for schools, anganwadis, and relief sites.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Scalability - 4 items */}
      <section className="scalability-section section">
        <div className="container">
          <h2 className="section-heading text-center">Scalability Advantages</h2>
          <div className="scalability-grid">
            {scalability.map((item, index) => (
              <motion.div
                key={index}
                className="scalability-card"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <div className="scalability-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Business
