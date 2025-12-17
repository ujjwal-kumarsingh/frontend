import React from "react";
import "./DataAnalytics.css";

export default function DataAnalytics() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-section-3d">
        <h1 className="heading-3d-lg">Data & Analytics</h1>
        <p className="heading-3d-sm">
          Real-time aerial intelligence powered by smart data analytics
        </p>
      </section>

      {/* Data Insights Section */}
      <section className="data-insights-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h2 className="section-title">Elevate Your Insights</h2>
              <p className="section-description">
                Graphic Trades' Data & Analytics services combine aerial data capture with advanced analytics to deliver actionable insights across industries.
              </p>
              <ul className="custom-bullets">
                <li>🗺️ High-resolution aerial mapping and surveying</li>
                <li>⚡ Real-time powered asset solutions</li>
                <li>📡 Line and tower monitoring with instant alerts</li>
                <li>🔍 Predictive insights for maintenance and planning</li>
                <li>📊 Custom dashboards and reporting tools</li>
              </ul>
              <p className="section-note">
                Want to unlock aerial intelligence for your business? Our drone-enabled analytics deliver clarity from above—turning data into decisions.
              </p>
              <a href="#demo" className="btn btn-primary mt-3">Request a Demo</a>
            </div>
            <div className="col-md-6 text-center">
              <img src="/img/Data-analytics.jpg" alt="Drone Data Analytics" className="img-fluid rounded shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Why It Matters */}
      <div className="why-matters">
        <h3>Why It Matters</h3>
        <p>
          Raw aerial data is just the beginning. Our analytics layer transforms visuals into strategic insights—helping you reduce risk, optimize resources, and stay ahead.
        </p>
      </div>

      {/* Use Cases */}
      <div className="use-cases">
        {[
          { title: "Construction Monitoring", desc: "Track progress, detect delays, and validate work with aerial analytics." },
          { title: "Environmental Audits", desc: "Analyze land use, vegetation health, and pollution patterns in real time." },
          { title: "Asset Inspection", desc: "Identify structural issues in bridges, towers, and pipelines using AI." }
        ].map((card, i) => (
          <div className="card" key={i}>
            <h4>{card.title}</h4>
            <p>{card.desc}</p>
          </div>
        ))}
      </div>

      {/* Data Services */}
      <section className="data-services py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-5">Data Engineering Strategies That Deliver Results</h2>
          <div className="row g-4">
            <div className="col-md-6">
              {[
                { title: "📊 Drive your business with data you can trust", desc: "Make crucial business decisions using datasets prepared with platforms like Snowflake and dbt." },
                { title: "📉 Reduce costs and prepare your data streams", desc: "Implement scalable data streams to handle growing information and reduce infrastructure costs." },
                { title: "📈 Forecast business and development risks", desc: "Predict market trends and evaluate potential risks using advanced analytics." },
                { title: "🔐 Protect privacy and reduce cloud costs", desc: "Support data-driven decisions using federated learning—ensuring privacy and reducing expenses." }
              ].map((box, i) => (
                <div className="service-box p-4 bg-white shadow-sm rounded mt-4" key={i}>
                  <h4>{box.title}</h4>
                  <p>{box.desc}</p>
                </div>
              ))}
            </div>

            <div className="col-md-6">
              {[
                { title: "💡 Prepare your data for AI", desc: "Ensure your data is AI-ready for safe and scalable implementation of LLMs." },
                { title: "🌐 Gather insightful data from multiple sources", desc: "Combine device-level and external data sources to build predictive models." },
                { title: "⚙️ Increase operational intelligence", desc: "Optimize performance, detect inefficiencies, and improve decision-making." },
                { title: "🧠 Behavior analysis & marketing automation", desc: "Analyze customer behavior, personalize offers, and automate marketing." }
              ].map((box, i) => (
                <div className="service-box p-4 bg-white shadow-sm rounded mt-4" key={i}>
                  <h4>{box.title}</h4>
                  <p>{box.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
