import React from "react";
import "./TechnologyConsulting.css";

export default function TechnologyConsulting() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-section-3d">
        <div className="hero-content">
          <h1 className="heading-3d-lg">Technology Consulting</h1>
          <p className="heading-3d-sm">
            Innovative strategies to transform your digital future
          </p>
        </div>
      </section>

      {/* Expertise Section */}
      <div className="expertise-section">
        <div className="expertise-image">
          <img src="/img/technology-consulting.jpg" alt="Technology Consulting" />
        </div>
        <div className="expertise-content">
          <h2>Our Expertise</h2>
          <p>
            At GTPL, our Technology Consulting services help businesses embrace digital transformation with confidence.
            We offer strategic advisory, QA & testing, embedded software development, and team extension solutions.
            Our goal is to align your tech investments with long-term business outcomes.
          </p>
          <ul className="feature-list">
            <li>Digital Transformation Planning</li>
            <li>Advisory Services for Scalable Architecture</li>
            <li>Quality Assurance & Automation</li>
            <li>Embedded Software for Smart Devices</li>
            <li>Dedicated Team Extension Models</li>
          </ul>
        </div>
      </div>

      {/* Tech Consulting Section */}
      <section className="tech-consulting-section">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <h2 className="section-title">Technology Consulting</h2>
              <p className="section-description">
                At Graphic Trades, we empower businesses to navigate the digital landscape with precision and confidence.
              </p>
              <ul className="custom-bullets">
                <li>🔍 Strategic IT Roadmapping & Digital Audits</li>
                <li>🧩 Scalable Architecture & Cloud Migration</li>
                <li>🛡️ Cybersecurity Consulting & Risk Assessment</li>
                <li>⚙️ Automation Frameworks & QA Engineering</li>
                <li>📱 Embedded Systems for Smart Devices</li>
                <li>🤝 Dedicated Tech Teams & Agile Collaboration</li>
              </ul>
              <p className="section-note">
                Whether you're launching a new product or optimizing legacy systems, our consultants bring clarity, speed, and innovation to every step of your digital journey.
              </p>
            </div>
            <div className="col-md-6 text-center">
              <img src="/img/technology-consulting1.jpg" alt="Technology Consulting Graphic" className="img-fluid rounded shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-us">
        <div className="container">
          <div className="row">
            <div className="col-md-6 text-center">
              <img src="/img/technology-consulting2.jpg" alt="Digital Strategy Illustration" className="img-fluid rounded shadow" />
            </div>
            <div className="col-md-6">
              <h2 className="section-title">Why Choose Us</h2>
              <p className="section-description">
                We don’t just consult—we co-create your digital future.
              </p>
              <ul className="custom-bullets">
                <li>🚀 Proven Track Record in Enterprise Transformation</li>
                <li>🧠 Cross-Industry Expertise & Agile Methodologies</li>
                <li>🔐 Security-First Architecture & Compliance Readiness</li>
                <li>📊 Data-Driven Insights & Predictive Analytics</li>
                <li>🌐 Seamless Integration with Existing Ecosystems</li>
              </ul>
              <p className="section-note">
                From ideation to execution, we ensure every solution is tailored, tested, and trusted.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Smart Systems */}
      <section className="smart-systems">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <h2 className="section-title">Smart Systems in Action</h2>
              <p className="section-description">
                Our consulting goes beyond strategy—we bring intelligent systems to life.
              </p>
              <ul className="custom-bullets">
                <li>📈 Real-Time Data Visualization & KPI Tracking</li>
                <li>🧠 AI-Powered Decision Support Systems</li>
                <li>🔄 Seamless Integration with IoT & Cloud Platforms</li>
                <li>🛠️ Custom Dashboards Tailored to Your Workflow</li>
              </ul>
              <p className="section-note">
                The future of tech is visual, responsive, and intelligent—and we build it for you.
              </p>
            </div>
            <div className="col-md-6 text-center">
              <img src="/img/technology-consulting3.jpg" alt="Smart Dashboard UI" className="img-fluid rounded shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Tech Boxes */}
      <section className="tech-consulting">
        <div className="tech-container">
          <div className="tech-box">
            <h2>💡 Digital Transformation</h2>
            <ul>
              <li>Cloud migration & legacy modernization</li>
              <li>Workflow automation using AI/ML</li>
              <li>End-to-end strategy for scalable growth</li>
            </ul>
          </div>
          <div className="tech-box">
            <h2>🏗️ Architecture Advisory</h2>
            <ul>
              <li>Microservices & containerization</li>
              <li>API-first design & integrations</li>
              <li>High-availability & future-proof systems</li>
            </ul>
          </div>
          <div className="tech-box">
            <h2>📱 Smart Device Software</h2>
            <ul>
              <li>IoT & edge device development</li>
              <li>Real-time analytics & diagnostics</li>
              <li>Cross-platform mobile integration</li>
            </ul>
          </div>
          <div className="tech-box">
            <h2>👥 Team Extension</h2>
            <ul>
              <li>Agile-ready tech talent</li>
              <li>Full-stack, UI/UX, QA experts</li>
              <li>Sprint-based delivery & transparency</li>
            </ul>
          </div>
          <div className="tech-box">
            <h2>🖼️ Visual Strategy</h2>
            <img src="https://miro.medium.com/v2/resize:fit:1200/format:webp/1*3rZQJZzqvZKXkKxU9wFJxw.png" alt="Technology Consulting Strategy" style={{ width: "100%", borderRadius: "8px" }} />
            <p style={{ marginTop: "10px" }}>
              Strategic roadmap for digital transformation and scalable tech adoption.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
