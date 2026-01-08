import { useState } from 'react'
import { motion } from 'framer-motion'
import { SunIcon, CheckCircleIcon, RefreshIcon, WaterDropIcon } from '../components/Icons'
import './Technology.css'

function Technology() {
  // Water Calculator State
  const [humidity, setHumidity] = useState(60)
  
  // Calculate water production based on humidity
  // At 30% humidity: ~0.5L/day, at 90% humidity: ~2.5L/day
  const calculateWaterProduction = (h) => {
    const minProduction = 0.5
    const maxProduction = 2.5
    const normalizedHumidity = (h - 30) / 60 // 30-90 range normalized to 0-1
    return (minProduction + (maxProduction - minProduction) * Math.pow(normalizedHumidity, 0.8)).toFixed(1)
  }
  
  const waterProduction = calculateWaterProduction(humidity)
  const otherComponents = [
    {
      num: '03',
      icon: <SunIcon size={24} color="#FBBF24" />,
      title: 'Photochromic UV Strip',
      points: [
        'Clear → Yellow (3 hours)',
        'Yellow → Dark Blue (6 hours)',
        'Auto-resets overnight',
        '200+ cycles per strip'
      ]
    },
    {
      num: '04',
      icon: <RefreshIcon size={24} color="#0EA5E9" />,
      title: 'Ballcock Float Valve',
      points: [
        '24-hour pressure tested',
        'Zero leaks under operation',
        'Flow calibrated at 0.45 L/hr',
        'Easy to repair and replace'
      ]
    }
  ]

  const perfStats = [
    { value: '1-2L', label: 'Daily Production' },
    { value: '3-4h', label: 'Disinfection Time' },
    { value: '99.9%', label: 'Pathogen Removal' },
    { value: '0W', label: 'Power Required' }
  ]

  return (
    <div className="technology-page">
      <section className="section">
        <div className="container">
          <motion.div
            className="page-header"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h1 className="page-title">How It Works</h1>
            <div className="page-divider"></div>
            <p className="page-subtitle">Engineering and science behind HygroSphere</p>
          </motion.div>
        </div>
      </section>

      {/* Condensation Module */}
      <section className="tech-module section">
        <div className="container">
          <div className="module-grid">
            <motion.div
              className="module-visual"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="module-diagram blue">
                <span className="module-num">01</span>
                <h3>Condensation</h3>
                <p>Atmospheric Moisture Capture</p>
              </div>
            </motion.div>
            
            <motion.div
              className="module-info"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
            >
              <h2>Condensation Module</h2>
              <p className="module-desc">
                Uses radiative cooling technology to condense moisture from air without external power.
              </p>
              <div className="spec-list">
                <div className="spec-item">
                  <span className="spec-label">Structure</span>
                  <span className="spec-value">1.2m fibre-cement cylinder with BaSO₄ coating</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Cooling Effect</span>
                  <span className="spec-value">6–9°C below ambient temperature</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Mesh Pattern</span>
                  <span className="spec-value">3×3 hydrophilic/hydrophobic grid</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Performance</span>
                  <span className="spec-value">40–80 ml/hour, 1–2 L/day</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SODIS Module */}
      <section className="tech-module alt section">
        <div className="container">
          <div className="module-grid reverse">
            <motion.div
              className="module-info"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
            >
              <h2>Solar Disinfection (SODIS)</h2>
              <p className="module-desc">
                Accelerated solar disinfection using UV-A radiation—twice as fast as traditional methods.
              </p>
              <div className="spec-list">
                <div className="spec-item">
                  <span className="spec-label">Design</span>
                  <span className="spec-value">Horizontal transparent resin chamber</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Enhancement</span>
                  <span className="spec-value">Mylar reflector base maximizes UV-A</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Time</span>
                  <span className="spec-value">3–4 hours (vs 6h for PET bottles)</span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">Efficacy</span>
                  <span className="spec-value">3.5–4 log reduction in E. coli</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="module-visual"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="module-diagram yellow">
                <span className="module-num">02</span>
                <h3>SODIS</h3>
                <p>Solar Purification</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Other Components */}
      <section className="components-section section">
        <div className="container">
          <h2 className="section-heading text-center">Additional Components</h2>
          <div className="components-grid">
            {otherComponents.map((comp, index) => (
              <motion.div
                key={index}
                className="component-card"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <div className="component-header">
                  <div className="component-num">{comp.num}</div>
                  <div className="component-icon">{comp.icon}</div>
                </div>
                <h3>{comp.title}</h3>
                <ul>
                  {comp.points.map((point, i) => (
                    <li key={i}>
                      <CheckCircleIcon size={14} color="#0EA5E9" />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Water Production Calculator */}
      <section className="calculator-section section">
        <div className="container">
          <motion.div
            className="calculator-box"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="calculator-header">
              <WaterDropIcon size={32} color="#0EA5E9" />
              <h2>Water Production Calculator</h2>
              <p>Estimate daily water output based on your local humidity</p>
            </div>
            
            <div className="calculator-content">
              <div className="humidity-control">
                <label htmlFor="humidity-slider">
                  <span>Humidity Level</span>
                  <span className="humidity-value">{humidity}%</span>
                </label>
                <input
                  type="range"
                  id="humidity-slider"
                  min="30"
                  max="90"
                  value={humidity}
                  onChange={(e) => setHumidity(Number(e.target.value))}
                  className="humidity-slider"
                />
                <div className="humidity-labels">
                  <span>30% (Arid)</span>
                  <span>60% (Moderate)</span>
                  <span>90% (Humid)</span>
                </div>
              </div>
              
              <div className="production-result">
                <div className="result-visual">
                  <div 
                    className="water-fill" 
                    style={{ height: `${(waterProduction / 2.5) * 100}%` }}
                  />
                  <div className="droplet-icon">
                    <WaterDropIcon size={48} color="#fff" />
                  </div>
                </div>
                <div className="result-text">
                  <span className="result-value">{waterProduction}L</span>
                  <span className="result-label">Estimated Daily Production</span>
                  <span className="result-note">Per HygroSphere unit</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Performance */}
      <section className="performance-section section">
        <div className="container">
          <motion.div
            className="performance-box"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true }}
          >
            <h2>System Performance</h2>
            <div className="perf-grid">
              {perfStats.map((stat, index) => (
                <div key={index} className="perf-item">
                  <div className="perf-value">{stat.value}</div>
                  <div className="perf-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Technology
