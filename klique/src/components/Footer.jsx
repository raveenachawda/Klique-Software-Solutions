import { useEffect, useState } from 'react';

function Footer() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="footer-section">
      <div className="footer-glow" />

      <div className="footer-main max-w-7xl mx-auto">
        <div className="col">
          <div className="logo-name">KLIQUE <span>⟵</span></div>
          <div className="tagline">SOFTWARE SOLUTIONS</div>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">in</a>
        </div>

        <div className="col">
          <h4>Quick links</h4>
          <ul>
            <li><a href="#blog"><span className="arrow-ic">→</span> Blog</a></li>
            <li><a href="#services"><span className="arrow-ic">→</span> Services</a></li>
            <li><a href="#contact"><span className="arrow-ic">→</span> Contact us</a></li>
          </ul>
        </div>

        <div className="col">
          <h4>Career</h4>
          <ul>
            <li><a href="#trainer"><span className="arrow-ic">→</span> Trainer</a></li>
            <li><a href="#trainee"><span className="arrow-ic">→</span> Trainee</a></li>
            <li><a href="#freelancer"><span className="arrow-ic">→</span> Freelancer</a></li>
          </ul>
        </div>

        <div className="col">
          <h4>Contact info</h4>
          <div className="contact-item">
            <span className="ic">📍</span>
            <span>202, Pragati Nagar, Kotra 305004, Ajmer, Rajasthan, India</span>
          </div>
          <div className="contact-item">
            <span className="ic">✉</span>
            <a href="mailto:hr@kliquesoftwaresolutions.com">hr@kliquesoftwaresolutions.com</a>
          </div>
          <div className="contact-item">
            <span className="ic">📞</span>
            <a href="tel:+917014294738">+91-7014-294-738</a>
          </div>
        </div>

        <div className="col">
          <h4>About us</h4>
          <p className="about-text">KLIQUE, the global leader in empowering businesses worldwide and committed to providing world-class CRM solutions that help businesses of all sizes grow and succeed.</p>
        </div>
      </div>

      {isVisible && (
        <button className="scroll-top" onClick={scrollToTop} aria-label="Scroll to top">
          ↑
        </button>
      )}

      <div className="footer-bottom">
        All rights reserved by <strong>Klique Software Solutions</strong>. Copyright {new Date().getFullYear()}.
      </div>
    </footer>
  );
}

export default Footer;
