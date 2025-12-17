import React from "react";
import "./EmbeddedIoT.css";

export default function EmbeddedIoT() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-section-3d">
        <h1 className="heading-3d-lg">Embedded & IoT Solutions</h1>
        <p className="heading-3d-sm">
          Smart, connected systems for the future of automation
        </p>
      </section>

      {/* Embedded IoT Overview */}
      <section className="embedded-iot-section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h2 className="section-title">Embedded & IoT Solutions</h2>
              <p className="section-description">
                At Graphic Trades, we transform everyday devices into intelligent systems. Our Embedded & IoT services are designed to drive automation, efficiency, and real-time insights across industries.
              </p>
              <ul className="custom-bullets">
                <li>🔧 Embedded Software Development for custom hardware</li>
                <li>📡 Sensor Integration & Real-Time Data Capture</li>
                <li>🌐 IoT Gateway, Cloud Connectivity & Mobile App Development</li>
                <li>🔒 Device Security including OTA Firmware Updates</li>
                <li>📊 Remote Monitoring & Predictive Maintenance</li>
              </ul>
              <p className="section-note">
                Whether you're building smart wearables, industrial controllers, or connected vehicles, our team ensures seamless integration from chip to cloud.
              </p>
            </div>
            <div className="col-md-6 text-center">
              <img src="/img/embedded-iot.jpg" alt="Embedded IoT" className="img-fluid rounded shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Smart Dashboard & Security */}
      <section className="smart-dashboard-security">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h2 className="section-title">Smart Dashboard & Security Architecture</h2>
              <p className="section-description">
                Our intelligent dashboards provide real-time visibility into device performance, user behavior, and system health.
              </p>
              <ul className="custom-bullets">
                <li>📊 Real-Time Analytics & BI Dashboards</li>
                <li>🔐 End-to-End Encryption & Secure Protocols</li>
                <li>🧠 AI-Powered Threat Detection & Response</li>
                <li>📡 Device Authentication & Secure OTA Updates</li>
                <li>🛡️ Role-Based Access Controls & Audit Trails</li>
              </ul>
              <p className="section-note">
                From smart homes to industrial IoT, our dashboards and security layers are designed to scale with confidence and clarity.
              </p>
            </div>
            <div className="col-md-6 text-center">
              <img src="/img/embedded-iot1.jpg" alt="Smart Dashboard" className="img-fluid rounded shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Image + Content Section */}
      <section className="image-section py-5">
        <div className="row">
          <div className="col-md-6">
            <img src="/img/embedded-iot2.jpg" alt="Embedded IoT" className="img-fluid rounded shadow" />
          </div>
          <div className="col-md-6 d-flex align-items-top">
            <div>
              <h4>Design embedded systems software architecture</h4>
              <p>Turn to an experienced embedded software design team that empowers organizations with real-world knowledge...</p>
              <p className="italic-note">
                We focus on your business while our team assists with every step of your device creation process.
              </p>
              <h4 className="mt-4">Configure, Test and Verify Systems</h4>
              <p>Take advantage of complete firmware life cycle management, embedded systems configuration and testing.</p>
              <p className="italic-note">
                Beyond ensuring quality assurance, our team automates tests, performs conformance testing and audits security measures.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-5 text-info fw-bold">Embedded IoT Solutions</h2>
          <div className="row g-4">
            {[
              { icon: "bi bi-cpu", title: "Sensor Integration", desc: "Connect and manage real-time data from sensors." },
              { icon: "bi bi-cloud-upload", title: "Cloud Connectivity", desc: "Securely transmit device data to cloud platforms." },
              { icon: "bi bi-speedometer2", title: "Real-Time Dashboard", desc: "Visualize sensor data and device status in real-time." },
              { icon: "bi bi-robot", title: "Edge AI Processing", desc: "Run AI models directly on embedded devices." },
              { icon: "bi bi-tools", title: "Device Optimization", desc: "Optimize performance for low-power devices." },
              { icon: "bi bi-camera-video", title: "Audio/Visual AI", desc: "Implement AI models for speech recognition and image processing." }
            ].map((item, i) => (
              <div className="col-md-4" key={i}>
                <div className="p-4 bg-info-subtle rounded shadow-sm h-100 text-center">
                  <div className="mb-3">
                    <i className={`${item.icon} fs-1 text-info`}></i>
                  </div>
                  <h5 className="fw-semibold">{item.title}</h5>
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
