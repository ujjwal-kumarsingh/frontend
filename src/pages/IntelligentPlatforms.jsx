import React from "react";
import "./IntelligentPlatforms.css";

export default function IntelligentPlatforms() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-section-3d">
        <h1 className="heading-3d-lg">Intelligent Platforms & Automation</h1>
        <p className="heading-3d-sm">
          Streamline operations with smart platforms and automated workflows
        </p>
      </section>

      {/* Image Section */}
      <section className="intelligent-platforms-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h2 className="section-title">Smarter Systems for Smarter Businesses</h2>
              <p className="section-description">
                At Graphic Trades, we infuse intelligence into business processes—automating repetitive tasks, integrating enterprise platforms, and accelerating digital workflows.
              </p>
              <ul className="custom-bullets">
                <li>🤖 Robotic Process Automation (RPA) for repetitive task handling</li>
                <li>🔧 Low-Code/No-Code platforms for rapid app development</li>
                <li>🔗 Salesforce CRM setup and customization</li>
                <li>🛠 SAP integration for enterprise resource planning</li>
                <li>🕴 ServiceNow for IT service management and automation</li>
              </ul>
              <p className="section-note">
                Our intelligent platforms reduce manual effort, improve accuracy, and enable faster decision-making.
              </p>
            </div>
            <div className="col-md-6 text-center">
              <img src="/img/intelligent-platforms.jpg" alt="Automation Robot Illustration" className="img-fluid rounded shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* AI Automation Section */}
      <section className="ai-automation-section">
        <div className="container">
          <h2 className="section-title text-center">AI-Powered Automation & Smart Intelligence</h2>
          <p className="section-description text-center">
            We help businesses unlock intelligent workflows using AI, machine learning, and smart automation.
          </p>

          <div className="row">
            {[
              { icon: "🧠", title: "Predictive Analytics", desc: "Use historical data to forecast trends, customer behavior, and operational risks." },
              { icon: "🤖", title: "AI Chatbots & Virtual Assistants", desc: "Automate customer support and internal workflows with intelligent conversational bots." },
              { icon: "📊", title: "Smart Dashboards", desc: "Visualize real-time insights with AI-enhanced dashboards and KPI tracking." }
            ].map((card, i) => (
              <div className="col-md-4 service-card" key={i}>
                <div className="card-icon">{card.icon}</div>
                <h4>{card.title}</h4>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>

          <div className="row mt-4">
            {[
              { icon: "🔍", title: "Intelligent Document Processing", desc: "Extract, classify, and analyze data from invoices, forms, and contracts using AI." },
              { icon: "⚙️", title: "AI-Driven Automation", desc: "Automate repetitive tasks and decision-making with machine learning models." },
              { icon: "🌐", title: "Cognitive Services Integration", desc: "Integrate vision, speech, and language APIs to build smarter applications." }
            ].map((card, i) => (
              <div className="col-md-4 service-card" key={i}>
                <div className="card-icon">{card.icon}</div>
                <h4>{card.title}</h4>
                <p>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
