import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { WaterDropIcon, SunIcon, GlobeIcon, ArrowRightIcon } from '../components/Icons'
import './Home.css'

function Home() {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  })
  
  // Parallax transforms
  const dropletY = useTransform(scrollYProgress, [0, 1], [0, 150])
  const dropletScale = useTransform(scrollYProgress, [0, 1], [1, 0.8])
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 50])
  return (
    <div className="home-page">
      <section className="hero-section" ref={heroRef}>
        <motion.div className="hero-bg" style={{ y: bgY }} />
        
        {/* Floating Water Particles */}
        <div className="water-particles">
          {[...Array(12)].map((_, i) => (
            <div key={i} className={`particle particle-${i + 1}`} />
          ))}
        </div>
        
        <div className="container">
          <div className="hero-grid">
            <motion.div 
              className="hero-content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="hero-title">HygroSphere</h1>
              <p className="hero-tagline">Clean water. Off-grid. No power.</p>
              <p className="hero-description">
                A passive atmospheric water and solar disinfection system designed 
                for low-income, off-grid communities in water-stressed regions.
              </p>
              <div className="hero-buttons">
                <Link to="/solution" className="btn btn-primary">
                  How it works
                  <ArrowRightIcon size={18} />
                </Link>
              </div>
            </motion.div>
            
            <motion.div 
              className="hero-visual"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              style={{ y: dropletY, scale: dropletScale }}
            >
              <div className="water-droplet">
                <svg viewBox="0 0 120 150" fill="none">
                  <path 
                    d="M60 10C60 10 10 60 10 95C10 120 32 140 60 140C88 140 110 120 110 95C110 60 60 10 60 10Z" 
                    fill="url(#waterGrad)"
                    stroke="#0EA5E9"
                    strokeWidth="2"
                  />
                  <defs>
                    <linearGradient id="waterGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.7" />
                      <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.9" />
                    </linearGradient>
                  </defs>
                  <circle cx="60" cy="75" r="10" fill="white" opacity="0.3" />
                  <circle cx="80" cy="90" r="6" fill="white" opacity="0.2" />
                </svg>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            <motion.div 
              className="feature-item"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="feature-icon">
                <WaterDropIcon size={28} color="#0EA5E9" />
              </div>
              <h3>Passive Water Harvesting</h3>
              <p>Pulls moisture from air using radiative cooling technology</p>
            </motion.div>

            <motion.div 
              className="feature-item"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="feature-icon yellow">
                <SunIcon size={28} color="#FBBF24" />
              </div>
              <h3>Solar Disinfection</h3>
              <p>Purifies water in 3-4 hours using natural sunlight</p>
            </motion.div>

            <motion.div 
              className="feature-item"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="feature-icon">
                <GlobeIcon size={28} color="#0EA5E9" />
              </div>
              <h3>Off-Grid Ready</h3>
              <p>No electricity or chemicals required</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <motion.div 
            className="cta-box"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true }}
          >
            <h2>Ready to learn more?</h2>
            <p>Explore how HygroSphere brings clean water to communities in need.</p>
            <div className="cta-buttons">
              <Link to="/problem" className="btn btn-primary">
                Why HygroSphere?
              </Link>
              <Link to="/team" className="btn btn-secondary">
                Meet the Team
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home
