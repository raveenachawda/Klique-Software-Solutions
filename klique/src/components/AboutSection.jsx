import { useState, useEffect, useRef } from 'react';
import aboutImg1 from '../assets/aboutklique1.jpg';
import aboutImg2 from '../assets/aboutklique2.jpg';

function AboutSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Disconnect observer once it becomes visible so it doesn't trigger repeatedly
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.15, // Triggers when 15% of the element is visible in the viewport
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section id="about" ref={sectionRef} className="about-section w-full">
      <div className="about-glow-a"></div>
      <div className="about-glow-b"></div>

      <div className="about-wrapper">
        {/* Animated Image Stack - Triggered on Scroll */}
        <div className="about-img-stack">
          <img 
            className={`about-img-1 ${isVisible ? 'animate-in' : ''}`} 
            src={aboutImg1} 
            alt="Klique team" 
          />
          <img 
            className={`about-img-2 ${isVisible ? 'animate-in' : ''}`} 
            src={aboutImg2} 
            alt="Klique office" 
          />
        </div>

        {/* Text and Features Section - Triggered on Scroll */}
        <div className={`about-text-side ${isVisible ? 'animate-in' : ''}`}>
          <div className="about-eyebrow">About Klique</div>
          <h2 className="about-title">We are fully dedicated to support</h2>

          <div className="about-feature">
            <div className="about-feature-icon">🎯</div>
            <div>
              <h3>Our mission</h3>
              <p>
                We want to transform the current environment, where developers have a robotic tendency 
                to offer a simple fix without regard for the end-user. Along with our specialised 
                Salesforce solutions, we make a strong effort to restore that empathy and compassion.
              </p>
            </div>
          </div>

          <div className="about-feature">
            <div className="about-feature-icon">📄</div>
            <div>
              <h3>Our story</h3>
              <p>
                Our solutions, services, and products have assisted our clients in maximising their potential 
                for growth thanks to our cutting-edge, best-in-class industry solutions that are supported 
                by the most recent technology.
              </p>
            </div>
          </div>

          <a href="#contact" className="about-cta-btn">
            About us 
            <span>&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
