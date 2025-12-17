import React from "react";
import "./SoftwareProductEngineering.css";

export default function SoftwareProductEngineering() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-section-3d">
        <h1 className="heading-3d-lg">Software Product Engineering</h1>
        <p className="heading-3d-sm">
          Building scalable, secure, and high-performance digital products
        </p>
      </section>

      {/* Engineering Overview */}
      <section className="software-engineering-section">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <h2 className="section-title">Software Product Engineering</h2>
              <p className="section-description">
                At Graphic Trades, we help businesses build robust, scalable, and user-centric digital products.
              </p>
              <ul className="custom-bullets">
                <li>🛠️ Custom Software Development tailored to your business needs</li>
                <li>✅ End-to-end QA & Testing for flawless performance</li>
                <li>🔄 Application Modernization to upgrade legacy systems</li>
                <li>⚡ Agile Development Methodologies for faster delivery</li>
                <li>🎨 UI/UX Optimization for better user engagement</li>
              </ul>
              <p className="section-note">
                Whether you're building a new product or refining an existing one, our engineering team ensures every line of code aligns with your business goals.
              </p>
            </div>
            <div className="col-md-6 text-center">
              <img src="/img/software-engineering.jpg" alt="Software Engineering" className="img-fluid rounded shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="tech-stack-section">
        <div className="container text-center">
          <h2 className="section-title">Tech Stack We Use</h2>
          <p className="section-description">
            We build with the best. Our engineering team uses cutting-edge technologies to deliver scalable, secure, and high-performance solutions.
          </p>
          <div className="tech-scroll-wrapper">
            <div className="tech-scroll">
              {["software-engineering1", "software-engineering2", "software-engineering3", "software-engineering4", "software-engineering5", "software-engineering6", "software-engineering7", "software-engineering8", "software-engineering9"].map((img, i) => (
                <div className="tech-item" key={i}>
                  <img src={`/img/${img}.jpg`} alt={`Tech ${i + 1}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Agile + Testimonials + Industries */}
      <section className="agile-testimonial-industries">
        <div className="container">
          <div className="section-block">
            <h2 className="section-title text-center">Our Agile Development Process</h2>
            <div className="row text-center process-row">
              {[
                { icon: "🔍", title: "Discovery", desc: "Understanding your goals, users, and technical needs." },
                { icon: "🧩", title: "Planning", desc: "Defining scope, tech stack, and sprint roadmap." },
                { icon: "⚙️", title: "Development", desc: "Iterative coding, testing, and feedback loops." },
                { icon: "🚀", title: "Launch", desc: "Deployment, monitoring, and post-launch support." }
              ].map((step, i) => (
                <div className="col-md-3 process-step" key={i}>
                  <div className="icon">{step.icon}</div>
                  <h4>{step.title}</h4>
                  <p>{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="section-block">
            <h2 className="section-title text-center">What Our Clients Say</h2>
            <div className="testimonial-scroll">
              {[
                { quote: "Graphic Trades helped us modernize our legacy systems with zero downtime. Their team is brilliant!", name: "— CEO, FinTech Co." },
                { quote: "Their UI/UX team transformed our platform into a sleek, intuitive experience. Highly recommended!", name: "— Product Head, EduTech" },
                { quote: "From ideation to deployment, they were proactive, responsive, and technically sound.", name: "— CTO, HealthTech Startup" }
              ].map((t, i) => (
                <div className="testimonial-card" key={i}>
                  <p>"{t.quote}"</p>
                  <h5>{t.name}</h5>
                </div>
              ))}
            </div>
          </div>

          <div className="section-block">
            <h2 className="section-title text-center">Industries We Serve</h2>
            <div className="row text-center industry-row">
              {["🏥 Healthcare", "💰 FinTech", "📚 Education", "🛒 E-Commerce", "🚗 Automotive", "🏢 Enterprise SaaS"].map((industry, i) => (
                <div className="col-md-2 industry-icon" key={i}>{industry.replace(" ", "")}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SPE Boxes */}
      <section className="spe-section">
        <div className="spe-container">
          {[
            { title: "💡 Ideation & Strategy", items: ["Market research & MVP planning", "User journey mapping", "ROI-driven product roadmap"] },
            { title: "🏗️ Architecture & Design", items: ["Microservices & API-first design", "Responsive UI/UX across devices", "Modular components for iteration"] },
            { title: "⚙️ Development & Engineering", items: ["Full-stack & embedded systems", "DevOps CI/CD pipelines", "AI/ML model integration"] },
            { title: "🧪 Testing & QA", items: ["Manual + automated testing", "Performance & security audits", "Real-time bug tracking"] },
            { title: "🚀 Deployment & Support", items: ["Cloud-native deployment", "Monitoring & analytics dashboards", "Continuous updates & SLA support"] }
          ].map((box, i) => (
            <div className="spe-box" key={i}>
              <h2>{box.title}</h2>
              <ul>
                {box.items.map((item, j) => <li key={j}>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
