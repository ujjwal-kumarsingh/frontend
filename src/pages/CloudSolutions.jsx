import React from "react";
import "./CloudSolutions.css";

export default function CloudSolutions() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <h1>Cloud Solutions & Consulting</h1>
        <p>Scalable, secure, and future-ready cloud infrastructure for your business</p>
      </section>

      {/* Cloud Solutions Overview */}
      <section className="cloud-solutions-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h2 className="section-title">Empowering Your Digital Transformation</h2>
              <p className="section-description">
                Our Cloud Solutions & Consulting services help businesses migrate, manage, and optimize their cloud infrastructure.
              </p>
              <ul className="custom-bullets">
                <li>🚀 Cloud Migration Strategy & Execution</li>
                <li>🧩 Cloud Native Application Development</li>
                <li>📡 Infrastructure Management & Monitoring</li>
                <li>🔗 Hybrid & Multi-Cloud Architecture Design</li>
                <li>🔐 Security, Compliance & Cost Optimization</li>
              </ul>
              <p className="section-note">
                Whether you're moving to AWS, Azure, or a hybrid setup, our experts ensure a smooth transition with zero disruption.
              </p>
            </div>
            <div className="col-md-6 text-center">
              <img src="/img/cloud-solutions.jpg" alt="Cloud Solutions Illustration" className="img-fluid rounded shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* DevOps Section */}
      <section className="devops-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h2 className="section-title">DevOps & CI/CD Automation</h2>
              <p className="section-description">
                We streamline development and deployment with automated pipelines, integrated testing, and continuous delivery.
              </p>
              <ul className="custom-bullets">
                <li>⚙️ Continuous Integration & Delivery (CI/CD)</li>
                <li>📦 Containerization with Docker & Kubernetes</li>
                <li>🔁 Automated Build, Test & Deploy Pipelines</li>
                <li>📊 Monitoring & Logging with Prometheus, Grafana</li>
                <li>🔐 Secure DevOps with Secrets Management & RBAC</li>
                <li>🚀 GitOps & Infrastructure as Code (IaC)</li>
              </ul>
              <p className="section-note">
                From code commit to production, our DevOps workflows reduce friction and accelerate innovation.
              </p>
            </div>
            <div className="col-md-6 text-center">
              <img src="/img/cloud-solutions1.jpg" alt="DevOps Illustration" className="img-fluid rounded shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Data Analytics Section */}
      <section className="data-analytics-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h2 className="section-title">Data Analytics & Visualization</h2>
              <p className="section-description">
                Unlock the power of your data with advanced analytics and visualization services.
              </p>
              <ul className="custom-bullets">
                <li>📊 Interactive Dashboards with Power BI & Tableau</li>
                <li>📈 Real-Time Data Monitoring & Alerts</li>
                <li>🧠 Predictive Analytics using AI/ML Models</li>
                <li>📦 Data Warehousing & ETL Pipelines</li>
                <li>🔍 KPI Tracking & BI Reports</li>
                <li>🌐 Cloud-Based Analytics Integration</li>
              </ul>
              <p className="section-note">
                Our visual dashboards make data-driven decisions effortless.
              </p>
            </div>
            <div className="col-md-6 text-center">
              <img src="/img/cloud-solutions2.jpg" alt="Data Analytics Illustration" className="img-fluid rounded shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center text-info fw-bold mb-2">Cloud Solutions & Consulting</h2>
          <p className="text-center text-muted mb-4 fs-5">
            Accelerate Innovation. Empower Scalability. Secure Your Future.
          </p>

          <div className="row g-4">
            {[
              { icon: "bi bi-diagram-3", title: "Cloud Architecture & Strategy", desc: "Roadmap design for public, private, or hybrid cloud." },
              { icon: "bi bi-arrow-repeat", title: "Cloud Migration & Modernization", desc: "Seamless lift-and-shift or re-platforming." },
              { icon: "bi bi-boxes", title: "Cloud-Native Application", desc: "Microservices, containers, and serverless functions." },
              { icon: "bi bi-lightning", title: "DevOps & Automation", desc: "CI/CD, IaC, and automated testing." },
              { icon: "bi bi-shield-lock", title: "Security & Compliance", desc: "IAM, encryption, GDPR frameworks." },
              { icon: "bi bi-bar-chart-line", title: "Cloud Monitoring & Optimization", desc: "Dashboards, predictive analytics, cost control." },
              { icon: "bi bi-clouds", title: "Multi-Cloud & Hybrid Solutions", desc: "Integrate AWS, Azure, GCP, private clouds." },
              { icon: "bi bi-plug", title: "Cloud Integration & API Management", desc: "Secure APIs and middleware for seamless data flow." }
            ].map((item, i) => (
              <div className="col-md-6 col-lg-3" key={i}>
                <div className="bg-info-subtle p-4 rounded shadow-sm h-100 text-center">
                  <div className="mb-3"><i className={`${item.icon} fs-1 text-info`}></i></div>
                  <h6 className="fw-semibold">{item.title}</h6>
                  <p className="text-muted">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
