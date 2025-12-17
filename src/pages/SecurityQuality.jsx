import React from "react";
import "./SecurityQuality.css";

export default function SecurityQuality() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-section-3d">
        <h1 className="heading-3d-lg">Security & Quality</h1>
        <p className="heading-3d-sm">
          Protecting your digital assets with precision and reliability
        </p>
      </section>

      {/* Security Section */}
      <section className="security-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h2 className="section-title">Secure. Stable. Trusted.</h2>
              <p className="section-description">
                At Graphic Trades, we safeguard your digital future. Our Security & Quality solutions protect your infrastructure, mitigate operational disruptions, and maintain industry compliance.
              </p>
              <ul className="custom-bullets">
                <li>🛡️ Penetration Testing to uncover system vulnerabilities</li>
                <li>🔍 Security Assessment & Compliance Audits</li>
                <li>🔄 Business Continuity Planning & Disaster Recovery</li>
                <li>🧬 Code Quality Reviews & Performance Testing</li>
                <li>🔐 Data Protection & Access Control Strategies</li>
              </ul>
              <p className="section-note">
                From penetration testing to disaster recovery, our comprehensive security stack shields your business from risks.
              </p>
              <a href="contact.html" className="btn btn-primary mt-3">
                Talk to Our Security Experts
              </a>
            </div>
            <div className="col-md-6 text-center">
              <img
                src="/img/security-quality.jpg"
                alt="Cybersecurity Illustration"
                className="img-fluid rounded shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="info-section">
        <div className="info-container">
          {/* Security Block */}
          <div className="info-box">
            <h2>🔐 Security</h2>
            <p>
              We implement multi-layered security protocols to safeguard your data, infrastructure, and digital assets.
            </p>
            <ul>
              <li><strong>SSL/TLS Encryption:</strong> Secure data exchange across platforms</li>
              <li><strong>Role-Based Access Control:</strong> Limits access to sensitive modules</li>
              <li><strong>Vulnerability Scans:</strong> Automated + manual threat detection</li>
              <li><strong>Secure Authentication:</strong> OAuth, 2FA, biometrics</li>
              <li><strong>Data Backup & Recovery:</strong> Daily backups, disaster recovery</li>
              <li><strong>Firewall & Intrusion Detection:</strong> Real-time threat monitoring</li>
            </ul>
            <p><strong>Compliance:</strong> ISO 27001, GDPR, HIPAA, OWASP Top 10</p>
          </div>

          {/* Quality Assurance Block */}
          <div className="info-box">
            <h2>🧪 Quality Assurance</h2>
            <p>
              Our QA process ensures flawless performance, bug-free delivery, and consistent user experience.
            </p>
            <ul>
              <li><strong>Manual Testing:</strong> UI/UX, functional, edge-case coverage</li>
              <li><strong>Automated Testing:</strong> Selenium, Cypress, CI/CD integration</li>
              <li><strong>Performance Testing:</strong> Load, stress, scalability</li>
              <li><strong>Cross-Browser Testing:</strong> Consistent behavior across devices</li>
              <li><strong>Regression Testing:</strong> Post-update stability checks</li>
              <li><strong>Accessibility Testing:</strong> WCAG compliance</li>
            </ul>
            <p><strong>Tools:</strong> Jira, TestRail, Postman, BrowserStack, Lighthouse</p>
            <p><strong>Metrics:</strong> Bug density, test coverage, uptime, satisfaction score</p>
          </div>

          {/* Infrastructure Block */}
          <div className="info-box">
            <h2>🔧 Infrastructure & Reliability</h2>
            <p>
              We build scalable, cloud-native infrastructure that ensures high availability, fast performance, and future-proof deployment.
            </p>
            <ul>
              <li><strong>Cloud Hosting:</strong> AWS, Azure, GCP with auto-scaling</li>
              <li><strong>99.9% Uptime SLA:</strong> Guaranteed availability</li>
              <li><strong>Containerization:</strong> Docker & Kubernetes</li>
              <li><strong>Monitoring & Alerts:</strong> Prometheus, Grafana</li>
              <li><strong>DevOps Integration:</strong> CI/CD pipelines</li>
              <li><strong>Global CDN:</strong> Fast content delivery</li>
            </ul>
            <p><strong>Scalability:</strong> Designed to grow with your business</p>
          </div>
        </div>
      </section>
    </>
  );
}
