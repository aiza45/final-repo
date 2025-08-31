import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Calendar, ExternalLink, Award, BookOpen, Code, Heart } from 'lucide-react';
import './App.css';

const MudaserPortfolio = () => {
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section');
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 100) {
          setActiveSection(section.id);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
    setActiveSection(sectionId);
  };

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="nav">
        <div className="container nav-content">
          <h1 className="nav-title">Mudaser Rahman</h1>
          <div className="nav-links">
            {['about', 'experience', 'education', 'projects', 'skills', 'contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`nav-link ${activeSection === item ? 'active' : ''}`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <div className="container hero-content">
          <h1 className="hero-title">Mudaser Rahman</h1>
          <h2 className="hero-subtitle">Flutter Developer</h2>
          <p className="hero-description">
            Passionate about creating high-quality mobile applications with Flutter, BLoC, and Firebase.
          </p>
          <div className="hero-buttons">
            
            <a 
              href="https://www.linkedin.com/in/mudasser-khan-flutter-dev-03359756272-50352922b/" 
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              LinkedIn <ExternalLink size={16} />
            </a>
             <a href="#contact" className="btn-primary">Get In Touch</a>
  <a 
    href="/Mudaser_CV1.pdf" 
    target="_blank" 
    rel="noopener noreferrer" 
    className="btn-secondary"
  >
    View CV <ExternalLink size={16} />
  </a>
          </div>
        </div>
      </header>
     

      <main className="main container">
        {/* About Section */}
        <section id="about" className="section">
          <h2 className="section-title">About Me</h2>
          <div className="card">
            <p className="text-lg mb-6">
              I have completed a Bachelor of Science in Computer Science from the USTB, Bannu. 
              I also have hands-on professional experience with Flutter, BLoC, Sqflite, and Firebase. 
            </p>
            <p className="text-lg">
              I am committed to delivering high-quality work and dedicated to advancing my career in mobile app development.
            </p>
            <div className="about-content">
              <div className="about-item">
                <Calendar className="icon-blue" />
                <span>Date of birth: 03/08/2003</span>
              </div>
              <div className="about-item">
                <MapPin className="icon-blue" />
                <span>Bannu, Pakistan</span>
              </div>
              <div className="about-item">
                <Phone className="icon-blue" />
                <span>(+92) 3359756272</span>
              </div>
              <div className="about-item">
                <Mail className="icon-blue" />
                <span>mudaserrahman7@gmail.com</span>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="section">
          <h2 className="section-title">Work Experience</h2>
          <div className="card">
            <div className="exp-item">
              <div className="exp-icon">
                <Code size={24} />
              </div>
              <div>
                <h3 className="exp-title">Flutter Developer</h3>
                <p className="exp-company">Techshare - Bannu, Pakistan</p>
                <p className="exp-date">07/03/2024 – Current</p>
                <ul className="exp-list">
                  <li>Develop and maintain cross-platform mobile apps using Flutter and Dart</li>
                  <li>Create responsive user interfaces and integrate features like APIs, local databases, and state management</li>
                  <li>Ensure app performance, fix bugs, and regularly update existing apps for better functionality</li>
                  <li>Continuously learn new technologies to enhance app quality and development efficiency</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="section">
          <h2 className="section-title">Education</h2>
          <div className="card">
            <div className="exp-item">
              <div className="exp-icon">
                <BookOpen size={24} />
              </div>
              <div>
                <h3 className="exp-title">Bachelor of Computer Science</h3>
                <p className="exp-company">University of Science and Technology Bannu, KP, Pakistan</p>
                <p className="exp-date">08/08/2021 – 09/05/2025</p>
                <a 
                  href="https://www.ustb.edu.pk" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  University Website <ExternalLink size={16} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="section">
          <h2 className="section-title">Projects</h2>
          <div className="card-grid">
            <div className="card-sm">
              <h3 className="project-title">Nearby Medicine Finder App</h3>
              <p className="project-description">Final year project developed with Flutter, integrating Google Maps, OCR, and barcode scanning to locate and compare medicine availability in nearby pharmacies.</p>
              <div className="project-tags">
                <span className="project-tag">Flutter</span>
                <span className="project-tag">Google Maps</span>
                <span className="project-tag">OCR</span>
              </div>
            </div>

            <div className="card-sm">
              <h3 className="project-title">Covid-19 Tracker App</h3>
              <p className="project-description">A mobile application to track COVID-19 cases and provide relevant information to users.</p>
              <div className="project-tags">
                <span className="project-tag">Flutter</span>
                <span className="project-tag">API Integration</span>
              </div>
            </div>

            <div className="card-sm">
              <h3 className="project-title">Voice AI Chat Bot</h3>
              <p className="project-description">An AI-powered chatbot using Gemini API with voice capabilities for natural interaction.</p>
              <div className="project-tags">
                <span className="project-tag">Flutter</span>
                <span className="project-tag">Gemini API</span>
                <span className="project-tag">Voice Recognition</span>
              </div>
            </div>

            <div className="card-sm">
              <h3 className="project-title">Grocery App</h3>
              <p className="project-description">A mobile application for grocery shopping with features like product listing, cart, and checkout.</p>
              <div className="project-tags">
                <span className="project-tag">Flutter</span>
                <span className="project-tag">Firebase</span>
                <span className="project-tag">E-commerce</span>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="section">
          <h2 className="section-title">Skills & Certifications</h2>
          <div className="card">
            <h3 className="exp-title">Technical Skills</h3>
            <div className="skills-tags">
              <span className="skill-tag">Flutter</span>
              <span className="skill-tag">Dart</span>
              <span className="skill-tag">BLoC</span>
              <span className="skill-tag">Sqflite</span>
              <span className="skill-tag">Firebase</span>
              <span className="skill-tag">REST APIs</span>
              <span className="skill-tag">Git</span>
            </div>

            <h3 className="exp-title mt-16">Certifications</h3>
            <div className="certification">
              <Award className="icon-blue" />
              <p>Earned certifications in UI/UX Design and Flutter Development from Coursera, with hands-on experience in user-centric design and building cross-platform mobile apps.</p>
            </div>
          </div>
        </section>

        {/* Activities Section */}
        <section className="section">
          <h2 className="section-title">Social Activities</h2>
          <div className="card">
            <div className="activity-item">
              <div className="activity-icon">
                <Heart size={24} />
              </div>
              <div>
                <h3 className="exp-title">Blood Donor Activities</h3>
                <p className="exp-company">Volunteer Member of Blood Donor Society</p>
                <p className="exp-date">University of Science and Technology Bannu</p>
                <p className="text-lg">Committed to giving back to the community through regular blood donation and awareness campaigns.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section">
          <h2 className="section-title">Get In Touch</h2>
          <div className="card">
            <div className="contact-grid">
              <div>
                <h3 className="exp-title">Contact Information</h3>
                <div className="contact-info">
                  <div className="contact-item">
                    <Phone className="icon-blue" />
                    <span>(+92) 3359756272</span>
                  </div>
                  <div className="contact-item">
                    <Mail className="icon-blue" />
                    <span>mudaserrahman7@gmail.com</span>
                  </div>
                  <div className="contact-item">
                    <MapPin className="icon-blue" />
                    <span>Bannu kpk, Pakistan, Amandi Shah Jakhan Near Army Cantt, 28100, Bannu, Pakistan</span>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="exp-title">Send a Message</h3>
                <form className="contact-form">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">Name</label>
                    <input type="text" id="name" className="form-input" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input type="email" id="email" className="form-input" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="message" className="form-label">Message</label>
                    <textarea id="message" rows="4" className="form-textarea"></textarea>
                  </div>
                  <button type="submit" className="btn-primary">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-content">
          <p>© {new Date().getFullYear()} Mudaser Rahman. All rights reserved.</p>
          <div className="footer-links">
            <a href="https://www.linkedin.com/in/mudasser-khan-flutter-dev-03359756272-50352922b/" className="footer-link">
              LinkedIn
            </a>
            <a href="mailto:mudaserrahman7@gmail.com" className="footer-link">
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MudaserPortfolio;