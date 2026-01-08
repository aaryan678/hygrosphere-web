import './Footer.css'
import logoImg from '../assets/images/logo.jpg'

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-brand">
              <img src={logoImg} alt="HygroSphere" className="footer-logo" />
              <h3 className="footer-title">HygroSphere</h3>
            </div>
            <p className="footer-tagline">Clean water where the grid ends.</p>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Contact Us</h4>
            <div className="footer-links">
              <a href="mailto:Hygrosphere67@gmail.com" className="footer-link">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                Hygrosphere67@gmail.com
              </a>
              <a 
                href="https://www.instagram.com/hygrosphere" 
                target="_blank" 
                rel="noopener noreferrer"
                className="footer-link"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
                @hygrosphere
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Quick Links</h4>
            <div className="footer-links">
              <a href="/solution" className="footer-link">Our Solution</a>
              <a href="/technology" className="footer-link">Technology</a>
              <a href="/team" className="footer-link">Our Team</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-note">
            Created for the <strong>Conrad Challenge Innovation Summit</strong>
          </p>
          <p className="footer-copyright">
            © 2026 HygroSphere. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

