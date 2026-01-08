import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { WaterDropIcon, WalkingIcon, SkullIcon, GlobeIcon, BabyIcon, ClockIcon, MountainIcon, ZapIcon, DollarIcon, BeakerIcon, ArrowRightIcon } from '../components/Icons'
import './Problem.css'

function Problem() {
  const waterFacts = [
    "💧 2.2 billion people lack access to safe drinking water",
    "🚶 Women in Africa walk 6km daily on average to collect water",
    "⏰ 200 million hours spent globally each day collecting water",
    "🌍 By 2025, half of the world's population will live in water-stressed areas",
    "💀 3.4 million people die each year from water-related diseases",
    "👶 Every 2 minutes, a child dies from a water-borne illness",
  ]
  const stats = [
    {
      icon: <WaterDropIcon size={28} color="#0EA5E9" />,
      number: '2.2B',
      label: 'People lack safe drinking water',
      description: 'Billions struggling with water access'
    },
    {
      icon: <WalkingIcon size={28} color="#0EA5E9" />,
      number: '25M',
      label: 'Women walk up to 5km daily',
      description: 'Hours spent fetching water'
    },
    {
      icon: <SkullIcon size={28} color="#0EA5E9" />,
      number: '3.5M',
      label: 'Deaths from inadequate water',
      description: 'Preventable deaths annually'
    },
    {
      icon: <GlobeIcon size={28} color="#0EA5E9" />,
      number: '40%',
      label: 'Global population faces scarcity',
      description: 'Nearly half the world affected'
    },
    {
      icon: <BabyIcon size={28} color="#0EA5E9" />,
      number: '1M',
      label: 'Children die annually',
      description: 'From water-related diseases'
    },
    {
      icon: <ClockIcon size={28} color="#0EA5E9" />,
      number: '200M',
      label: 'Hours spent daily',
      description: 'Collecting water globally'
    }
  ]

  const challenges = [
    {
      icon: <MountainIcon size={24} color="#0EA5E9" />,
      title: 'Arid Regions',
      description: 'Desertification and falling groundwater make traditional water sources unreliable.'
    },
    {
      icon: <ZapIcon size={24} color="#0EA5E9" />,
      title: 'Off-Grid Communities',
      description: 'Unreliable electricity renders electric purification systems ineffective.'
    },
    {
      icon: <DollarIcon size={24} color="#0EA5E9" />,
      title: 'Economic Constraints',
      description: 'Low-income families cannot afford expensive filters or recurring costs.'
    },
    {
      icon: <BeakerIcon size={24} color="#0EA5E9" />,
      title: 'Water Contamination',
      description: 'Pathogens and microplastics contaminate available water sources.'
    }
  ]

  return (
    <div className="problem-page">
      {/* Water Facts Ticker */}
      <div className="facts-ticker-container">
        <div className="facts-ticker">
          <div className="facts-ticker-content">
            {[...waterFacts, ...waterFacts].map((fact, index) => (
              <span key={index} className="fact-item">{fact}</span>
            ))}
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <motion.div
            className="page-header"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h1 className="page-title">Why HygroSphere?</h1>
            <div className="page-divider"></div>
          </motion.div>

          <motion.div
            className="problem-intro"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <h2>Water Scarcity Remains a Global Crisis</h2>
            <p>
              In rural and disaster-affected regions, access to safe drinking water 
              is still a daily struggle. Existing solutions leave communities underserved.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="stats-section section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="stat-card"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
                <div className="stat-desc">{stat.description}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="challenges-section section">
        <div className="container">
          <h2 className="section-heading text-center">The Challenges</h2>
          <div className="challenges-grid">
            {challenges.map((item, index) => (
              <motion.div
                key={index}
                className="challenge-card"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <div className="challenge-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section section">
        <div className="container">
          <motion.div
            className="problem-cta"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true }}
          >
            <h2>A Solution is Needed</h2>
            <p>
              These communities need a water solution that works without electricity, 
              infrastructure, or recurring costs.
            </p>
            <Link to="/solution" className="btn btn-primary">
              Discover Our Solution
              <ArrowRightIcon size={18} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Problem
