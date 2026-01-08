import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Timeline from '../components/Timeline'
import { UsersIcon, BuildingIcon, WaterDropIcon, TargetIcon, GlobeIcon, BeakerIcon, BookIcon, AwardIcon, ArrowRightIcon } from '../components/Icons'
import './Vision.css'

function Vision() {
  const roadmapItems = [
    {
      label: 'Now – 6 months (2026)',
      title: 'Field Testing',
      points: [
        'Finalize lab prototypes into field-ready units',
        'Test with 5-10 households in Rajasthan village',
        'Validate performance and gather feedback',
        'Lock unit economics and pricing'
      ]
    },
    {
      label: '6-18 months (2027)',
      title: 'Village Pilots',
      points: [
        'Scale to 50-150 households across 1-2 villages',
        'Partner with local NGOs and Panchayats',
        'Develop school-focused model with lesson kit',
        'Set up micro-assembly process in Jaipur'
      ]
    },
    {
      label: '3-5 years (2029-2031)',
      title: 'Scale & Ecosystem',
      points: [
        'Partner with Jal Jeevan Mission',
        'Deploy in 100+ villages across Rajasthan',
        'Evolve to modular platform with add-ons',
        'Enable SHGs to run water kiosks'
      ]
    }
  ]

  const milestones = [
    { year: '2026', title: 'Proof of Concept', items: ['Field deployments', 'User feedback', 'Cost validation'] },
    { year: '2027', title: 'Village Scale', items: ['50-150 household pilots', 'NGO partnerships', 'School program'] },
    { year: '2028', title: 'Regional Expansion', items: ['Multi-village deploy', 'Supply chain scaling', 'Impact metrics'] },
    { year: '2029+', title: 'Systematic Scale', items: ['100+ villages', 'Gov. integration', 'Modular platform'] }
  ]

  const projections = [
    { icon: <UsersIcon size={24} color="#fff" />, value: '100K+', label: 'People reached' },
    { icon: <BuildingIcon size={24} color="#fff" />, value: '100+', label: 'Villages served' },
    { icon: <WaterDropIcon size={24} color="#fff" />, value: '50M+', label: 'Liters produced' },
    { icon: <TargetIcon size={24} color="#fff" />, value: '500+', label: 'Jobs created' }
  ]

  const visionBlocks = [
    { icon: <GlobeIcon size={24} color="#0EA5E9" />, title: 'Global Reach', desc: 'Expand to other water-stressed regions globally' },
    { icon: <BeakerIcon size={24} color="#0EA5E9" />, title: 'Continuous Innovation', desc: 'Next-gen technologies and IoT monitoring' },
    { icon: <BookIcon size={24} color="#0EA5E9" />, title: 'Open Knowledge', desc: 'Share deployment playbooks openly' },
    { icon: <AwardIcon size={24} color="#0EA5E9" />, title: 'Empowerment', desc: 'Build educational programs with deployments' }
  ]

  return (
    <div className="vision-page">
      <section className="section">
        <div className="container">
          <motion.div
            className="page-header"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h1 className="page-title">Where We're Going</h1>
            <div className="page-divider"></div>
          </motion.div>
        </div>
      </section>

      <section className="roadmap-section section">
        <div className="container">
          <h2 className="section-heading text-center">Three-Phase Roadmap</h2>
          <Timeline items={roadmapItems} variant="blue" />
        </div>
      </section>

      <section className="milestones-section section">
        <div className="container">
          <h2 className="section-heading text-center">Key Milestones</h2>
          <div className="milestones-grid">
            {milestones.map((m, index) => (
              <motion.div
                key={index}
                className="milestone-card"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <div className="milestone-year">{m.year}</div>
                <h3>{m.title}</h3>
                <ul>
                  {m.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="projections-section section">
        <div className="container">
          <motion.div
            className="projections-box"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true }}
          >
            <h2>Projected Impact by 2031</h2>
            <div className="projections-grid">
              {projections.map((p, index) => (
                <div key={index} className="projection-item">
                  <div className="projection-icon">{p.icon}</div>
                  <div className="projection-value">{p.value}</div>
                  <div className="projection-label">{p.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="long-term-section section">
        <div className="container">
          <h2 className="section-heading text-center">Beyond 2031</h2>
          <div className="vision-blocks-grid">
            {visionBlocks.map((block, index) => (
              <motion.div
                key={index}
                className="vision-block"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <div className="vision-block-icon">{block.icon}</div>
                <h3>{block.title}</h3>
                <p>{block.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="vision-cta">
            <Link to="/team" className="btn btn-primary">
              Meet the Team
              <ArrowRightIcon size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Vision
