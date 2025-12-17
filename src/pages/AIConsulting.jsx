import React from "react";
import "./AIConsulting.css";

export default function AIConsulting() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-section-3d">
        <h1 className="heading-3d-lg">AI Consulting & Implementation</h1>
        <p className="heading-3d-sm">
          Transform your business with intelligent automation and data-driven insights
        </p>
      </section>

      {/* AI Consulting Overview */}
      <section className="ai-consulting-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h2 className="section-title">Smarter Decisions with Smarter Systems</h2>
              <p className="section-description">
                At Graphic Trades, we harness the power of AI to automate processes, transform customer experiences, and drive innovation.
              </p>
              <ul className="custom-bullets">
                <li>🧠 Machine Learning for predictive analytics and automation</li>
                <li>👁️ Computer Vision for image recognition and surveillance</li>
                <li>🗣️ Natural Language Processing (NLP) for chatbots and voice interfaces</li>
                <li>📈 AI strategy, implementation and change management</li>
                <li>🛠️ Custom AI model development and deployment</li>
              </ul>
              <p className="section-note">
                From recommendation engines to AI-powered customer support, our solutions elevate every touchpoint.
              </p>
              <a href="#contact" className="btn btn-primary mt-3">Bring AI into Your Business</a>
            </div>
            <div className="col-md-6 text-center">
              <img src="/img/ai-consulting.jpg" alt="AI Robot Illustration" className="img-fluid rounded shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* AI & ML Services */}
      <section className="ai-ml-services py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-5">Our Artificial Intelligence & Machine Learning Services</h2>
          <div className="row g-4">
            <div className="col-md-6">
              {[
                { title: "🧠 Computer Vision", desc: "Interpret and analyze visual data using ML models—image classification, object detection, and facial recognition." },
                { title: "🔧 MLOps", desc: "Streamline development, monitoring, and deployment of ML models using TensorFlow and PyTorch." },
                { title: "🛡️ AI Governance", desc: "Ensure ethical, transparent, and compliant AI practices with frameworks for risk mitigation." },
                { title: "🧍 Facial Recognition", desc: "Enhance security and user experience by identifying individuals in images or videos." }
              ].map((box, i) => (
                <div className="service-box p-4 bg-white shadow-sm rounded mt-4" key={i}>
                  <h4>{box.title}</h4>
                  <p>{box.desc}</p>
                </div>
              ))}
            </div>

            <div className="col-md-6">
              {[
                { title: "🔮 Predictive Maintenance", desc: "Use AI to anticipate failures before they occur—minimizing downtime and reducing costs." },
                { title: "☁️ Cloud-based AI & ML", desc: "Leverage cloud infrastructure for scalable, flexible, and cost-effective AI/ML model development." },
                { title: "🌐 Text Translation", desc: "Convert language across systems using NLP models—supporting multilingual communication." },
                { title: "💬 Sentiment Analysis", desc: "Analyze customer opinions and emotions to understand market trends." }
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

      {/* AI Section Boxes */}
      <section className="ai-section">
        <div className="ai-container">
          <div className="ai-box">
            <h2>🧠 AI Consulting</h2>
            <p>Unlock strategic value with tailored AI roadmaps, ethical frameworks, and ROI-driven planning.</p>
            <ul>
              <li>AI Readiness Assessment</li>
              <li>Use Case Identification & ROI Mapping</li>
              <li>Data Strategy & Governance Planning</li>
              <li>Ethical AI Frameworks & Risk Mitigation</li>
              <li>Scalable AI Adoption Roadmaps</li>
            </ul>
          </div>

          <div className="ai-box">
            <h2>⚙️ AI Implementation</h2>
            <p>Deploy, monitor, and optimize AI models with cloud-native infrastructure and MLOps best practices.</p>
            <ul>
              <li>Model Development (Python, TensorFlow, PyTorch)</li>
              <li>Cloud Deployment (AWS, Azure, GCP)</li>
              <li>MLOps Integration (CI/CD, Docker, Kubernetes)</li>
              <li>Real-Time Monitoring & Feedback Loops</li>
              <li>Post-Deployment Support & Retraining</li>
            </ul>
          </div>

          <div className="ai-box">
            <h2>🖼️ Visual Workflow</h2>
            <img
              src="https://www.anubavam.com/sites/default/files/inline-images/AI%20Consulting%20implementation%20process.png"
              alt="AI Consulting Workflow"
              style={{ width: "100%", borderRadius: "8px" }}
            />
            <p style={{ marginTop: "10px" }}>
              A visual overview of our AI consulting and implementation process.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
