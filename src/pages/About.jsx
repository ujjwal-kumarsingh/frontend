import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';

const About = () => {
  return (
    <div className="about-container">
      {/* Header Section */}
      <div className="about-header">
        <div className="container">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><Link to="/">Home</Link></li>
              
              <li className="breadcrumb-item active">About</li>
            </ol>
          </nav>
          <h1>About Us</h1>
        </div>
      </div>

      {/* Main About Section */}
      <div className="container main-content">
        {/* Company Intro */}
        <div className="company-intro">
          <div className="row align-items-center">
            <div className="col-md-6">
              <p className="company-tag">WE ARE COMPUTER SUPPORT AND SERVICES IN PATNA, BIHAR COMPANY</p>
              <h2 className="main-heading">Making Your Vision Come True At The Basics.</h2>
              <p className="company-description">
                To become a globally recognized IT company by providing top-notch solutions that empower businesses to achieve digital excellence.
              </p>
            </div>
            <div className="col-md-6">
              <div className="company-image">
                <img src="/img/about-main.jpg" alt="Graphic Trades Office" />
              </div>
            </div>
          </div>
        </div>

        {/* Who We Are */}
        <section className="content-section">
          <h2 className="section-title">WHO WE ARE</h2>
          <div className="row">
            <div className="col-md-6">
              <div className="info-item">
                <strong>Founded:</strong> Originally established as Graphic Trades in 2001, incorporated as a Private Limited entity in 2016.
              </div>
              <div className="info-item">
                <strong>Certification:</strong> ISO 9001:2015, 14001:2015 & 27001:2016 certified. Registered with NSIC and Ministry of Corporate Affairs, Govt. of India.
              </div>
              <div className="info-item">
                <strong>Operational Reach:</strong> Jharkhand, West Bengal, Odisha, Mizoram, Tripura, Uttar Pradesh, Madhya Pradesh, Rajasthan.
              </div>
              <div className="info-item">
                <strong>Corporate Identity:</strong> Registered under Companies Act, 2013.
              </div>
            </div>
            <div className="col-md-6">
              <div className="info-item">
                <strong>Legacy:</strong> 15+ years of experience. Trusted for quality and translation services recognized by Registrar of Companies.
              </div>
              <div className="info-item">
                <strong>What We Serve:</strong> Printing, packaging, educational content, software/web/mobile app development.
              </div>
              <div className="info-item">
                <strong>Technology Edge:</strong> Collaborates with CISCO, HP, IBM, LENOVO, MICROSOFT, EPSON, DELL for customized IT solutions.
              </div>
              <div className="info-item">
                <strong>Philosophy:</strong> Engineering environments—not just delivering services. Multi-dimensional approach for optimal solutions.
              </div>
            </div>
          </div>
        </section>

        {/* What We Do */}
        <section className="content-section">
          <h2 className="section-title">WHAT WE DO</h2>
          <div className="row">
            <div className="col-md-6">
              <div className="service-item">
                <strong>Printing & Publishing:</strong> Official documents, digital computer printing for private and government sectors.
              </div>
              <div className="service-item">
                <strong>Educational Solutions:</strong> Curriculum development, translations, and content for institutions nationwide.
              </div>
            </div>
            <div className="col-md-6">
              <div className="service-item">
                <strong>Packaging Solutions:</strong> Custom packaging for technology products with precision and quality assurance.
              </div>
              <div className="service-item">
                <strong>IT System Integration:</strong> Turnkey AI & IT consulting, software development, and facility management services.
              </div>
            </div>
          </div>
          <div className="service-description">
            <p>
              Our work is not just service delivery—it's strategic partnership. We collaborate closely with clients to understand their vision, challenges, and long-term goals. Every project is a reflection of our commitment to excellence, innovation, and measurable impact.
            </p>
          </div>
        </section>

        {/* Our Legacy */}
        <section className="content-section">
          <h2 className="section-title">OUR LEGACY</h2>
          <div className="row">
            <div className="col-md-6">
              <p>
                With over <strong>25 years of excellence</strong>, Graphic Trades has evolved from a visionary idea into a structured name in technology, publishing, and innovation.
              </p>
              <ul className="legacy-list">
                <li>Trusted by enterprises for mission-critical IT deployments</li>
                <li>Proven expertise in scalable, secure, and future-ready digital solutions</li>
                <li>A legacy shaped by innovation, defined by vision, and driven by purpose</li>
                <li>We don't follow trends—we set them</li>
              </ul>
            </div>
            <div className="col-md-6">
              <p>
                From humble beginnings to national recognition, our journey has been defined by relentless innovation, client trust, and a commitment to excellence. We've empowered industries across India with tailored digital strategies, robust infrastructure, and a human-first approach to technology.
              </p>
              <p>
                Our legacy is not just built on years—it's built on impact. Whether it's transforming government systems, enabling startups, or scaling enterprise platforms, we've always stood at the intersection of reliability and innovation.
              </p>
            </div>
          </div>
        </section>

        {/* Our Commitment */}
        <section className="content-section">
          <h2 className="section-title">OUR COMMITMENT</h2>
          <div className="row">
            <div className="col-md-6">
              <ul className="commitment-list">
                <li>Technically sound and strategically aligned solutions</li>
                <li>Personalized attention, transparent communication, and measurable outcomes</li>
                <li>Commitment to ethical practices and integrity</li>
                <li>Embracing challenges, adapting to change, and delivering with integrity</li>
              </ul>
            </div>
            <div className="col-md-6">
              <div className="commitment-item">
                <strong>Strategic Excellence:</strong> Solutions crafted with deep technical insight and aligned with long-term business goals.
              </div>
              <div className="commitment-item">
                <strong>Client-Centric Approach:</strong> Transparent, adaptive, and vision-driven delivery.
              </div>
              <div className="commitment-item">
                <strong>Integrity First:</strong> Ethical practices and honest communication at every step.
              </div>
              <div className="commitment-item">
                <strong>Agility & Innovation:</strong> Embracing change and delivering impactful results.
              </div>
              <div className="commitment-item">
                <strong>Quality Without Compromise:</strong> Pixel-perfect design and robust code execution.
              </div>
            </div>
          </div>
        </section>

        {/* Technology Partnerships */}
        <section className="content-section">
          <h2 className="section-title">TECHNOLOGY PARTNERSHIPS</h2>
          <p>We collaborate with global leaders to deliver cutting-edge solutions:</p>
          <div className="row">
            <div className="col-md-6">
              <ul className="partnership-list">
                <li>CISCO, DELL, MICROSOFT, HP, IBM, LENOVO, EPSON</li>
                <li>System Integration and VAS services</li>
                <li>Enterprise system monitoring and G&G mapping</li>
                <li>Office automation and facility management</li>
              </ul>
            </div>
            <div className="col-md-6">
              <ul className="partnership-list">
                <li><strong>GIS Mapping Solutions:</strong> Location intelligence for smarter decision-making.</li>
                <li><strong>Office Automation:</strong> Streamlined workflows through smart devices and integrated systems.</li>
                <li><strong>Facility Management:</strong> Tech-enabled control over physical infrastructure and operations.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="content-section team-section">
          <h2 className="section-title">Expert Team Members</h2>
          <div className="row justify-content-center;">
            <div className="col-md-4">
              <div className="team-member">
                <div className="member-photo">
                  <img src="/img/team-1.jpg" alt="Ajay Maitin" />
                </div>
                <h4>Ajay Maitin</h4>
                <p>CEO</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="team-member">
                <div className="member-photo">
                  <img src="/img/team-2.jpg" alt="Dilip Kumar" />
                </div>
                <h4>Dilip Kumar</h4>
                <p>DIRECTOR</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;