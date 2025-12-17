import React from "react";
import "./ImmersiveTech.css";

export default function ImmersiveTech() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-section-3d">
        <h1 className="heading-3d-lg">Immersive Tech</h1>
        <p className="heading-3d-sm">
          Experience the future with AR/VR and Digital Twin solutions
        </p>
      </section>

      {/* Immersive Tech Overview */}
      <section className="immersive-tech-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h2 className="section-title">Step Into the Virtual World</h2>
              <p className="section-description">
                Graphic Trades' Immersive Tech services bring cutting-edge AR/VR and Digital Twin technologies to life.
              </p>
              <ul className="custom-bullets">
                <li>🕶️ Augmented Reality (AR) for product visualization and field support</li>
                <li>🎮 Virtual Reality (VR) for training, simulation, and storytelling</li>
                <li>🔁 Digital Twin modeling for real-time monitoring and predictive analysis</li>
                <li>🧠 Mixed Reality (MR) for real-time and interactive design</li>
                <li>📱 Cross-platform deployment for mobile, web, and headsets</li>
              </ul>
              <p className="section-note">
                Our immersive experiences are designed to captivate users, reduce training costs, and simulate complex environments.
              </p>
            </div>
            <div className="col-md-6 text-center">
              <img src="/img/immersive-tech.jpg" alt="Immersive Tech Illustration" className="img-fluid rounded shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Notes */}
      <p className="section-note">
        Imagine a world where your customers don’t just see your product—they interact with it.
      </p>
      <p className="section-note">
        Our immersive technologies—AR, VR, MR, and Digital Twins—transform static experiences into dynamic environments.
      </p>
      <p className="section-note">
        From mobile apps to headset-ready simulations, our cross-platform deployments ensure reach everywhere.
      </p>
      <p className="section-note">
        With Graphic Trades, you're not just stepping into the virtual world—you're leading it.
      </p>

      {/* Immersive Boxes */}
      <section className="immersive-section">
        <div className="immersive-container">
          {[
            { title: "🕶️ Augmented Reality (AR)", items: ["Product visualization & field support", "Interactive marketing & training guides", "AR overlays for real-time assistance"] },
            { title: "🎮 Virtual Reality (VR)", items: ["Simulation-based training", "Immersive walkthroughs & gamified learning", "VR booths for expos & events"] },
            { title: "🧠 Digital Twin", items: ["Real-time asset monitoring", "Predictive maintenance via IoT", "Virtual replicas for testing"] },
            { title: "🧪 Mixed Reality (MR)", items: ["Interactive design collaboration", "Gesture-controlled engineering views", "Remote diagnostics & assistance"] },
            { title: "📱 Cross-Platform Deployment", items: ["Mobile, WebGL, and Native App support", "Unity, Unreal Engine, WebXR builds", "Cloud infrastructure for global access"] }
          ].map((box, i) => (
            <div className="immersive-box" key={i}>
              <h2>{box.title}</h2>
              <ul>
                {box.items.map((item, j) => <li key={j}>{item}</li>)}
              </ul>
            </div>
          ))}

          {/* Visual Experience Box */}
          <div className="immersive-box">
            <h2>🖼️ Visual Experience</h2>
            <img
              src="https://miro.medium.com/v2/resize:fit:1358/1*_T6WR-v4jDD_TkVHiecN2g.jpeg"
              alt="Immersive Tech Experience"
              style={{ width: "100%", borderRadius: "8px" }}
            />
            <p style={{ marginTop: "10px" }}>
              Immersive technologies transforming customer experience.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
