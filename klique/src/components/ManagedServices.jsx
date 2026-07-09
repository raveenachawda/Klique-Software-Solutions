import { useState, useEffect, useRef } from 'react';
import salesCloudImg from '../assets/Managed Services/sales-cloud.jpg';
import serviceCloudImg from '../assets/Managed Services/service-cloud.jpg';
import fieldServiceImg from '../assets/Managed Services/field-service.jpg';
import financialForceImg from '../assets/Managed Services/financial-force.jpg';
import cpqImg from '../assets/Managed Services/cpq.jpg';
import industrialCloudImg from '../assets/Managed Services/industrial-cloud.jpg';
import marketingCloudImg from '../assets/Managed Services/marketing-cloud.jpg';

const SERVICES_DATA = [
  {
    title: "Sales cloud",
    desc: "With Sales cloud, you can streamline processes reduce duplication, set priorities, access information, and improve communication on the go. Here you can get a consolidated view of history and status, generate workflows and increase efficiency. With the use of the sales cloud, you can make speedier and high-quality business decisions to boost sales with the use of dashboards analytics, and forecasting tools.",
    img: salesCloudImg
  },
  {
    title: "Service cloud",
    desc: "It aids in responding to customer queries more intelligently and quickly. With Service cloud, you can achieve increased customer engagements, organize and prioritize issues and reply to client tickets more quickly. Thus accelerating the case resolution.",
    img: serviceCloudImg
  },
  {
    title: "Field service lightning",
    desc: "It is now known as Salesforce field service, which provides services that extend beyond your workplace. Field service is part of an organization that employs a worker to perform services for a customer. Field service often becomes the only way for direct communication between customers and the company. Basically, Field service lightning management coordinates resources between an organization and the customer to provide in-person service.",
    img: fieldServiceImg
  },
  {
    title: "Financial force",
    desc: "known as Financial Cloud, customize your services to be perfectly tailored to your customer’s financial needs and goals. With financial force, you can reach your potential by delivering quality insurance, wealth management, and banking services. You can connect with customers in an improved way by integrating the sales service and marketing units.",
    img: financialForceImg
  },
  {
    title: "CPQ",
    desc: "CPQ Salesforce, or Configure, Price, Quote Software by Salesforce is a sales tool for companies to provide accurate pricing with any given product configuration scenario. CPQ applications take into account optional features, customizations, quantities, and discounts, allowing sales reps to quote prices quickly and accurately. Salesforce CPQ gives your sales team easy to use software, available on any device due to it’s cloud based platform. Hosted within the Sales Cloud platform giving you a direct link with your CRM to make the most impactful sales decisions.",
    img: cpqImg
  },
  {
    title: "Industrial cloud",
    desc: "An Industrial cloud is an application designed for connecting machines, and systems by integrating industrial components. It provides solutions for analyzing various industries’ unique needs and provides solutions and applications designed for any specific industry.",
    img: industrialCloudImg
  },
  {
    title: "Marketing cloud",
    desc: "With this, you can store and collect data from different marketing channels for a consolidated view. Here you can optimize data, and engage with relevant information to establish a strong client relationship. With marketing cloud, you can collect useable, reliable, and insightful data,",
    img: marketingCloudImg
  }
];

function ManagedServices() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeService = SERVICES_DATA[activeIdx];

  const [bannerVisible, setBannerVisible] = useState(false);
  const [servicesVisible, setServicesVisible] = useState(false);

  const bannerRef = useRef(null);
  const servicesRef = useRef(null);

  useEffect(() => {
    const bannerObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setBannerVisible(true);
          bannerObserver.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );

    const servicesObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setServicesVisible(true);
          servicesObserver.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );

    if (bannerRef.current) bannerObserver.observe(bannerRef.current);
    if (servicesRef.current) servicesObserver.observe(servicesRef.current);

    return () => {
      if (bannerRef.current) bannerObserver.unobserve(bannerRef.current);
      if (servicesRef.current) servicesObserver.unobserve(servicesRef.current);
    };
  }, []);

  return (
    <div className="w-full">
      {/* Banner Section */}
      <section ref={bannerRef} className="managed-banner">
        <div className="managed-banner-glow" />
        <div className={`managed-banner-content max-w-7xl mx-auto w-full px-6 flex items-center justify-between gap-10 flex-wrap ${bannerVisible ? 'animate-in' : ''}`}>
          <div className="managed-banner-text">
            <h2>Salesforce CRM management</h2>
            <p>
              We help B2B and B2C companies solve their business problems with technology and get the best out of Salesforce's products.
            </p>
          </div>
          <a href="#contact" className="managed-banner-btn flex items-center justify-center">
            Contact now
          </a>
        </div>
      </section>

      {/* Managed Services Tabbed Section */}
      <section ref={servicesRef} className="managed-services-section">
        <div className="managed-services-glow" />

        <div className={`managed-heading-block max-w-7xl mx-auto px-6 mb-16 text-center ${servicesVisible ? 'animate-in' : ''}`}>
          <div className="managed-eyebrow">Klique platform</div>
          <h2 className="managed-heading-h2">Managed services</h2>
        </div>

        <div className={`managed-wrap max-w-7xl mx-auto px-6 mb-16 ${servicesVisible ? 'animate-in' : ''}`}>
          <div className="managed-frame">
            <div className="managed-services-grid">
              {/* Tabs Menu */}
              <div className="managed-tabs">
                {SERVICES_DATA.map((service, idx) => (
                  <button
                    key={service.title}
                    className={`managed-tab-btn ${activeIdx === idx ? 'active' : ''}`}
                    onClick={() => setActiveIdx(idx)}
                  >
                    <span className="arrow">→</span> {service.title}
                  </button>
                ))}
              </div>

              {/* Active Panel Viewport */}
              <div className="managed-panel">
                {/* Setting key={activeIdx} automatically triggers remounting and runs panelFade CSS entry keyframe */}
                <div className="managed-panel-content" key={activeIdx}>
                  <div className="managed-img-frame">
                    <img src={activeService.img} alt={activeService.title} className="managed-panel-img" />
                  </div>
                  <div className="managed-panel-text">
                    <div className="managed-tag">Klique platform</div>
                    <h3>{activeService.title}</h3>
                    <p>{activeService.desc}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className={`managed-stats-row max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center ${servicesVisible ? 'animate-in' : ''}`}>
          <div className="managed-stat">
            <div className="num">100</div>
            <div className="label">Successful projects</div>
          </div>
          <div className="managed-stat">
            <div className="num">500+</div>
            <div className="label">Satisfied customers</div>
          </div>
          <div className="managed-stat">
            <div className="num">20+</div>
            <div className="label">Connected cities</div>
          </div>
          <div className="managed-stat">
            <div className="num">25</div>
            <div className="label">Awards achieved</div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ManagedServices;
