import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { WaterDropIcon, LeafIcon, BeakerIcon, HandshakeIcon } from '../components/Icons'
import './Team.css'

// Import team member images
import avyanaImg from '../assets/images/avyana.jpeg'
import ayanaaImg from '../assets/images/amiee.jpeg'
import ishaanImg from '../assets/images/ishan.jpeg'
import raghavImg from '../assets/images/raghav.jpeg'
import samairaImg from '../assets/images/samira.jpeg'

function Team() {
  const teamMembers = [
    {
      name: 'Avyana',
      role: 'Outreach Head',
      bio: 'Environmental science enthusiast focused on sustainable materials and systems that reduce ecological harm.',
      color: '#0EA5E9',
      image: avyanaImg
    },
    {
      name: 'Ayanaa',
      role: 'Design Head',
      bio: 'Artist and designer passionate about driving change through empathetic, meticulous design work.',
      color: '#0284C7',
      image: ayanaaImg
    },
    {
      name: 'Ishaan',
      role: 'Operations Head',
      bio: 'Researcher working at the intersection of climate justice and innovation for marginalized communities.',
      color: '#38BDF8',
      image: ishaanImg
    },
    {
      name: 'Raghav',
      role: 'Finance Head',
      bio: 'Aspiring entrepreneur building practical, scalable models bridging technology and market viability.',
      color: '#B45309',
      image: raghavImg
    },
    {
      name: 'Samaira',
      role: 'Research Head',
      bio: 'Researcher interested in problem-solving and building practical ideas for real-world impact.',
      color: '#0369A1',
      image: samairaImg
    }
  ]

  const values = [
    {
      icon: <WaterDropIcon size={24} color="#0EA5E9" />,
      title: 'Access for All',
      desc: 'Clean water is a fundamental right, not a luxury'
    },
    {
      icon: <LeafIcon size={24} color="#0EA5E9" />,
      title: 'Environmental Responsibility',
      desc: 'Sustainable for both people and planet'
    },
    {
      icon: <BeakerIcon size={24} color="#0EA5E9" />,
      title: 'Science-Based Innovation',
      desc: 'Every decision backed by testing and data'
    },
    {
      icon: <HandshakeIcon size={24} color="#0EA5E9" />,
      title: 'Community Partnership',
      desc: 'Solutions designed with communities'
    }
  ]

  return (
    <div className="team-page">
      <section className="section">
        <div className="container">
          <motion.div
            className="page-header"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h1 className="page-title">Who We Are</h1>
            <div className="page-divider"></div>
          </motion.div>
        </div>
      </section>

      {/* Origin Story */}
      <section className="story-section section">
        <div className="container">
          <motion.div
            className="story-box"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true }}
          >
            <h2>Our Story</h2>
            <p>
              HygroSphere began with a journey through Rajasthan's dry heartland. On a school trip 
              to the Aravalli hills, we saw villages where handpumps stood dry and queues lasted 
              hours beside water tankers for a few pots of water.
            </p>
            <p>
              With groundwater levels falling by over a metre each year and unreliable grid power, 
              we asked: <strong>what does a water solution look like when electricity, infrastructure, 
              and resources are sparse?</strong>
            </p>
            <p>
              Over months of iteration and refinement, HygroSphere emerged—an electricity-free 
              solution combining atmospheric water harvesting with solar disinfection, designed 
              specifically for arid regions. What started as a student project has grown into a 
              viable solution for billions facing water scarcity.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Members - 5 items: 3 + 2 centered */}
      <section className="members-section section">
        <div className="container">
          <h2 className="section-heading text-center">Meet the Team</h2>
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                className="team-card"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <div className="member-avatar" style={{ borderColor: member.color }}>
                  <img src={member.image} alt={member.name} />
                </div>
                <h3>{member.name}</h3>
                <div className="member-role" style={{ color: member.color }}>{member.role}</div>
                <p>{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values - 4 items */}
      <section className="values-section section">
        <div className="container">
          <h2 className="section-heading text-center">What Drives Us</h2>
          <div className="values-grid">
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="value-card"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <div className="value-icon">{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="contact-section section">
        <div className="container">
          <motion.div
            className="contact-box"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true }}
          >
            <h2>Get In Touch</h2>
            <p>Interested in partnering or learning more? We'd love to hear from you.</p>
            <div className="contact-buttons">
              <a href="mailto:Hygrosphere67@gmail.com" className="btn btn-primary">Contact Us</a>
              <Link to="/" className="btn btn-secondary">Back to Home</Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Team
