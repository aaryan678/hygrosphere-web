import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Model3D from '../components/Model3D'
import { ZapIcon, ShieldIcon, PackageIcon, DollarIcon, ArrowRightIcon } from '../components/Icons'
import './Solution.css'

function Solution() {
  const features = [
    {
      icon: <ZapIcon size={24} color="#fff" />,
      title: 'Off-grid & electricity-free',
      description: 'Works entirely without power using passive water harvesting and natural solar energy.',
      variant: 'blue'
    },
    {
      icon: <ShieldIcon size={24} color="#fff" />,
      title: 'Removes pathogens',
      description: '3-4 log reduction in bacteria plus >90% microplastic removal via membrane filtration.',
      variant: 'blue'
    },
    {
      icon: <PackageIcon size={24} color="#fff" />,
      title: 'Portable & manufacturable',
      description: 'Simple design using readily available materials allows for local production.',
      variant: 'blue'
    },
    {
      icon: <DollarIcon size={24} color="#1f2937" />,
      title: 'Minimal recurring costs',
      description: 'Near-zero operational expenses. No fuel, chemicals, or replacement cartridges.',
      variant: 'yellow'
    }
  ]

  const steps = [
    {
      num: '01',
      title: 'Atmospheric Condensation',
      desc: 'Radiative cooling causes moisture to condense on the hydrophilic mesh.'
    },
    {
      num: '02',
      title: 'Storage & Pre-heating',
      desc: 'Water flows to the black-coated storage chamber and is naturally preheated.'
    },
    {
      num: '03',
      title: 'Solar Disinfection',
      desc: 'SODIS chamber achieves 3-4 log pathogen reduction in 3-4 hours.'
    },
    {
      num: '04',
      title: 'Final Filtration',
      desc: 'Membrane filter removes microplastics before dispensing clean water.'
    }
  ]

  return (
    <div className="solution-page">
      <section className="section">
        <div className="container">
          <motion.div
            className="page-header"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h1 className="page-title">What is HygroSphere?</h1>
            <div className="page-divider"></div>
          </motion.div>

          <motion.p
            className="solution-intro"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            A <strong>passive water system</strong> that pulls moisture from the air and disinfects it 
            using accelerated solar disinfection—without electricity or added chemicals.
          </motion.p>
        </div>
      </section>

      <section className="model-section section">
        <div className="container">
          <h2 className="section-heading text-center">Interactive 3D Model</h2>
          <p className="section-description">
            Click on components to learn about their function and specifications.
          </p>
          <Model3D />
        </div>
      </section>

      <section className="features-section section">
        <div className="container">
          <h2 className="section-heading text-center">Key Features</h2>
          <div className="solution-features-grid">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className={`solution-feature-card ${feature.variant}`}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <div className="solution-feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="process-section section">
        <div className="container">
          <h2 className="section-heading text-center">The Process</h2>
          <div className="process-grid">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                className="process-step"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <div className="step-num">{step.num}</div>
                <div className="step-content">
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="process-cta">
            <Link to="/technology" className="btn btn-primary">
              Explore Technology
              <ArrowRightIcon size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Solution
