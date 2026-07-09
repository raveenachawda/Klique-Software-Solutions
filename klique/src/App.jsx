import { useState, useEffect } from 'react';
import AboutSection from './components/AboutSection';
import ManagedServices from './components/ManagedServices';
import WhyChooseUs from './components/WhyChooseUs';
import LatestNews from './components/LatestNews';
import Footer from './components/Footer';

function App() {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Monitor scroll for sticky navbar glassmorphism intensity
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services', hasDropdown: true },
    { name: 'Blog', href: '#blog' },
    { name: 'Career', href: '#career' },
    { name: 'Contact Us', href: '#contact' },
  ];

  const servicesList = [
    {
      title: 'Salesforce',
      description: 'Custom CRM workflows, system integrations, and automation pipelines.',
      icon: (
        <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      )
    },
    {
      title: 'Data Analytics',
      description: 'Insightful KPI dashboards, business intelligence, and database automation.',
      icon: (
        <svg className="w-5 h-5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" />
        </svg>
      )
    },
    {
      title: 'Website and App Development',
      description: 'High-performance responsive web platforms and dynamic mobile apps.',
      icon: (
        <svg className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      )
    },
    {
      title: 'SEO',
      description: 'Search optimization, keyword rankings, audit compliance, and organic growth.',
      icon: (
        <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      )
    },
    {
      title: 'Social Media Management',
      description: 'Strategic content campaigns, growth analytics, and brand positioning.',
      icon: (
        <svg className="w-5 h-5 text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 10.742l8.99 4.994m-8.99-5.856l8.99-4.994M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: 'PDF Remediation',
      description: 'ADA compliance, Section 508 accessibility tagging, and PDF/UA verification.',
      icon: (
        <svg className="w-5 h-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a12] text-slate-100 flex flex-col font-sans selection:bg-purple-600 selection:text-white">


      {/* Navigation Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
            ? 'bg-[#0a0a12]/80 border-b border-white/5 backdrop-blur-md py-3 shadow-lg shadow-black/20'
            : 'bg-transparent py-5'
          }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo - Klique Software Solutions with tech circuit dots */}
          <a href="#home" className="flex items-center gap-2 group z-50">
            <svg width="220" height="50" viewBox="0 0 220 50" fill="none" xmlns="http://www.w3.org/2000/svg">
              <text x="5" y="28" fontFamily="'Outfit', sans-serif" fontWeight="900" fontSize="28" fill="#FFFFFF" letterSpacing="1">
                KLIQUE
              </text>
              <text x="6" y="42" fontFamily="'Plus Jakarta Sans', sans-serif" fontWeight="700" fontSize="8" fill="#8C7CFF" letterSpacing="1.8">
                SOFTWARE SOLUTIONS
              </text>
              {/* Circuit Design */}
              <path d="M125 22 H142" stroke="#5746FF" strokeWidth="2" strokeLinecap="round" />
              <path d="M142 22 L150 14 H165" stroke="#5746FF" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="165" cy="14" r="2.5" fill="#00E5FF" className="tech-dot-pulse" style={{ animationDelay: '0.2s' }} />
              <path d="M142 22 H172" stroke="#8C7CFF" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="172" cy="22" r="3" fill="#5746FF" className="tech-dot-pulse" style={{ animationDelay: '0.6s' }} />
              <path d="M142 22 L150 30 H160" stroke="#5746FF" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="160" cy="30" r="2.5" fill="#00E5FF" className="tech-dot-pulse" style={{ animationDelay: '1.0s' }} />
            </svg>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-white/5 border border-white/5 px-2 py-1.5 rounded-full backdrop-blur-sm">
            {navItems.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => item.hasDropdown && setIsServicesOpen(true)}
                onMouseLeave={() => item.hasDropdown && setIsServicesOpen(false)}
              >
                {item.hasDropdown ? (
                  <button
                    onClick={() => setIsServicesOpen(!isServicesOpen)}
                    className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium text-slate-300 hover:text-white transition-all duration-200 hover:bg-white/5"
                  >
                    {item.name}
                    <svg
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${isServicesOpen ? 'rotate-180 text-purple-400' : 'text-slate-400'}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                ) : (
                  <a
                    href={item.href}
                    className="block px-4 py-1.5 rounded-full text-sm font-medium text-slate-300 hover:text-white transition-all duration-200 hover:bg-white/5"
                  >
                    {item.name}
                  </a>
                )}

                {/* Dropdown Menu for Services */}
                {item.hasDropdown && (
                  <div
                    className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[600px] p-4 rounded-2xl glass-panel shadow-2xl transition-all duration-300 origin-top z-50 ${isServicesOpen
                        ? 'opacity-100 scale-100 pointer-events-auto visible'
                        : 'opacity-0 scale-95 pointer-events-none invisible'
                      }`}
                  >
                    <div className="grid grid-cols-2 gap-2">
                      {servicesList.map((service) => (
                        <a
                          key={service.title}
                          href="#services"
                          className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-all duration-200 group/item"
                        >
                          <div className="p-2 bg-slate-900/60 rounded-lg border border-white/5 group-hover/item:border-purple-500/20 group-hover/item:bg-purple-950/20 transition-all duration-200 shrink-0">
                            {service.icon}
                          </div>
                          <div>
                            <h4 className="text-sm font-semibold text-white group-hover/item:text-purple-400 transition-colors">
                              {service.title}
                            </h4>
                            <p className="text-xs text-slate-400 leading-normal mt-0.5">
                              {service.description}
                            </p>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Contact Button & Mobile Toggle */}
          <div className="flex items-center gap-4">
            {/* CTA Button "Contact Now" */}
            <a
              href="#contact"
              className="relative hidden sm:inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-semibold text-white rounded-full group bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 hover:shadow-[0_0_20px_rgba(140,120,255,0.4)] transition-all duration-300 active:scale-95"
            >
              <span className="relative px-5 py-2.5 transition-all ease-in duration-200 bg-slate-950 rounded-full group-hover:bg-opacity-0">
                Contact Now
              </span>
            </a>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-slate-300 hover:text-white focus:outline-none transition-colors"
              aria-label="Toggle menu"
            >
              <div className="w-6 h-5 relative flex flex-col justify-between">
                <span className={`w-full h-0.5 bg-current rounded-full transition-transform duration-300 origin-left ${mobileMenuOpen ? 'rotate-45 translate-y-[2px]' : ''}`} />
                <span className={`w-3/4 h-0.5 bg-current rounded-full transition-all duration-200 self-end ${mobileMenuOpen ? 'opacity-0 w-0' : ''}`} />
                <span className={`w-full h-0.5 bg-current rounded-full transition-transform duration-300 origin-left ${mobileMenuOpen ? '-rotate-45 -translate-y-[2px]' : ''}`} />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <div
          className={`fixed inset-x-0 top-[70px] bottom-0 bg-[#0a0a12]/95 backdrop-blur-xl border-t border-white/5 z-40 transition-all duration-300 md:hidden flex flex-col justify-between p-6 ${mobileMenuOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-4 pointer-events-none invisible'
            }`}
        >
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <div key={item.name} className="border-b border-white/5 pb-3">
                {item.hasDropdown ? (
                  <div>
                    <span className="text-lg font-medium text-slate-400 block mb-2">{item.name}</span>
                    <div className="grid grid-cols-1 gap-2 pl-4">
                      {servicesList.map((service) => (
                        <a
                          key={service.title}
                          href="#services"
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center gap-2 py-1.5 text-slate-300 hover:text-purple-400"
                        >
                          <span className="p-1.5 bg-slate-900 rounded-md border border-white/5">{service.icon}</span>
                          <span className="text-sm font-semibold">{service.title}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                ) : (
                  <a
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-xl font-semibold text-slate-200 hover:text-white block"
                  >
                    {item.name}
                  </a>
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-3.5 px-6 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold rounded-xl shadow-lg shadow-indigo-500/20 transition-all duration-200"
            >
              Contact Now
            </a>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow z-10 flex flex-col items-center">
        {/* Hero Section with Integrated Zenith Background */}
        <section id="home" className="relative min-h-screen w-full flex items-center justify-start overflow-hidden z-10 border-b border-white/5">
          {/* Zenith Background Elements nested directly inside Hero Section */}
          <div className="zenith-container absolute inset-0 w-full h-full pointer-events-none z-0">
            <div className="grid-overlay" />
            <div className="glow-left" />
            <div className="glow-1" />
            <div className="swirl" />
            <div className="highlight" />
          </div>

          <div className="hero-wrapper z-10 w-full">
            <div className="hero-content-block">
              <div className="hero-badge">
                <span className="hero-badge-dot"></span> Salesforce certified partner
              </div>

              <h1 className="hero-h1">
                Smarter software.<br />
                <span className="grad">Stronger business.</span>
              </h1>

              <p className="hero-subtext">
                Salesforce CRM se lekar custom web aur app development tak — hum aisi software solutions banate hain jo aapke business ko simplify aur scale karti hain.
              </p>

              <div className="hero-cta-row">
                <a href="#contact" className="hero-btn-primary">Start your project &rarr;</a>
                <a href="#services" className="hero-btn-secondary">Explore services</a>

              </div>

              <div className="hero-trust-row">
                <div><strong>50+</strong> projects delivered</div>
                <span className="sep">|</span>
                <div>Salesforce certified</div>
                <span className="sep">|</span>
                <div><strong>4.9★</strong> client rating</div>
              </div>
            </div>
          </div>
        </section>

        {/* About Us Section */}
        <AboutSection />

        {/* Managed Services Section */}
        <ManagedServices />

        {/* Why Choose Us Section */}
        <WhyChooseUs />

        {/* Latest News Section */}
        <LatestNews />
        {/* Services Section */}
    
      </main>

      {/* Footer Section */}
      <Footer />
    </div>
  );
}

export default App;
