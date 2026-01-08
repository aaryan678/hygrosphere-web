import { motion } from 'framer-motion'
import Timeline from '../components/Timeline'
import { BeakerIcon, BarChartIcon, RefreshIcon, CheckCircleIcon } from '../components/Icons'
import './Evidence.css'

function Evidence() {
  const timelineItems = [
    {
      label: 'Phase 1',
      title: 'Atmospheric Condensation Tests',
      description: 'Tested Raschel mesh patterns at 15-60% RH humidity levels.',
      points: [
        'Multiple hydrophilic/hydrophobic patterns tested',
        '1.5-2× yield improvement with 3×3 grid',
        '40-80 ml/hour condensation rates documented'
      ]
    },
    {
      label: 'Phase 2',
      title: 'Radiative Cooling Experiments',
      description: 'Evaluated BaSO₄ paint effectiveness for passive cooling.',
      points: [
        '6-9°C temperature drop below ambient',
        'Tested durability under direct sunlight',
        'Optimized coating thickness'
      ]
    },
    {
      label: 'Phase 3',
      title: 'Microbial Disinfection Testing',
      description: 'Laboratory validation against PET bottle controls.',
      points: [
        '3.5-4 log reduction in E. coli achieved',
        'Disinfection time reduced to 3-4 hours',
        'Various solar intensity conditions tested'
      ]
    },
    {
      label: 'Current',
      title: 'Prototype Development',
      description: 'Integration of validated modules.',
      points: [
        'Lab-validated modules ready',
        '3D CAD model finalized',
        'Preparing for field deployment'
      ]
    }
  ]

  const methods = [
    {
      icon: <BeakerIcon size={24} color="#0EA5E9" />,
      title: 'Laboratory Testing',
      desc: 'Controlled environment testing under standardized conditions'
    },
    {
      icon: <BarChartIcon size={24} color="#0EA5E9" />,
      title: 'Performance Metrics',
      desc: 'Quantitative measurements across multiple trials'
    },
    {
      icon: <RefreshIcon size={24} color="#0EA5E9" />,
      title: 'Iterative Refinement',
      desc: 'Data-driven design iterations'
    },
    {
      icon: <CheckCircleIcon size={24} color="#0EA5E9" />,
      title: 'Validation',
      desc: 'Results validated against WHO guidelines'
    }
  ]

  const findings = [
    { stat: '1.5-2×', label: 'Yield Improvement' },
    { stat: '6-9°C', label: 'Cooling Effect' },
    { stat: '99.9%', label: 'Pathogen Reduction' },
    { stat: '40%', label: 'Time Reduction' }
  ]

  return (
    <div className="evidence-page">
      <section className="section">
        <div className="container">
          <motion.div
            className="page-header"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h1 className="page-title">What We've Tested</h1>
            <div className="page-divider"></div>
          </motion.div>
        </div>
      </section>

      <section className="timeline-section section">
        <div className="container">
          <Timeline items={timelineItems} variant="blue" />
        </div>
      </section>

      <section className="methods-section section">
        <div className="container">
          <h2 className="section-heading text-center">Testing Methodology</h2>
          <div className="methods-grid">
            {methods.map((method, index) => (
              <motion.div
                key={index}
                className="method-card"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <div className="method-icon">{method.icon}</div>
                <h3>{method.title}</h3>
                <p>{method.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="findings-section section">
        <div className="container">
          <motion.div
            className="findings-box"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true }}
          >
            <h2>Key Findings</h2>
            <div className="findings-grid">
              {findings.map((item, index) => (
                <div key={index} className="finding-item">
                  <div className="finding-stat">{item.stat}</div>
                  <div className="finding-label">{item.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Evidence
