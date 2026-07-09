import { useState, useEffect, useRef } from 'react';
import newsOneImg from '../assets/latestnew/latestnewone.jpg';
import newsTwoImg from '../assets/latestnew/latestnewtwo.jpg';
import newsThreeImg from '../assets/latestnew/latestnewthree.jpg';
import newsFourImg from '../assets/latestnew/latestnewfour.jpg';

const ARTICLES_DATA = [
  {
    title: "Customer Data Platform (formerly Salesforce CDP)",
    desc: "Customer Data Platform, formerly Salesforce CDP, unifies customer data across every touchpoint...",
    img: newsOneImg
  },
  {
    title: "Einstein",
    desc: "Einstein makes it easier for service agents to find knowledge and resolve cases faster...",
    img: newsTwoImg
  },
  {
    title: "Commerce",
    desc: "Commerce Cloud enhancements include new and updated features for a seamless shopping experience...",
    img: newsThreeImg
  },
  {
    title: "Development",
    desc: "Development, whether you're using Lightning components, Visualforce, Apex, or our latest tools...",
    img: newsFourImg
  }
];

function LatestNews() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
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
    <section ref={sectionRef} id="news" className="news-section w-full">
      <div className="news-glow" />

      <div className="max-w-7xl mx-auto w-full px-6">
        <div className={`news-heading-block ${isVisible ? 'animate-in' : ''}`}>
          <div className="news-eyebrow">Latest news</div>
          <h2>Articles from resources and news</h2>
        </div>

        <div className="news-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ARTICLES_DATA.map((article, idx) => (
            <div
              key={article.title}
              className={`news-card ${isVisible ? 'animate-in' : ''}`}
              style={{ transitionDelay: `${0.1 + idx * 0.15}s` }}
            >
              <div className="news-img-wrap">
                <img src={article.img} alt={article.title} />
              </div>
              <div className="news-body">
                <h3>{article.title}</h3>
                <p>{article.desc}</p>
                <a href="#" className="news-read-more" onClick={(e) => e.preventDefault()}>
                  Read more &rarr;
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LatestNews;
