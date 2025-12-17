import React from "react";
import "./Project.css";

export default function Project() {
  return (
    <div className="project-section">
      <div className="container">
        <div className="section-header">
          <p className="subtitle">Our Projects</p>
          <h2 className="title">Recent Completed Projects</h2>
        </div>

        <div className="projects-grid">

          {/* Project 1 */}
          <div className="project-card">
            <img src="/img/project-1.jpg" alt="" className="project-image" />

            <div className="project-info">
              <p className="tag">Planning & Department</p>
              <h3 className="project-title">Control & Command Centre</h3>
              <p className="project-desc">
                Our Control & Command CIM Centre is the heart of intelligent planning 
                and real-time decision-making with advanced monitoring systems.
              </p>
            </div>
          </div>

          {/* Project 2 */}
          <div className="project-card">
            <img src="/img/project-2.jpg" alt="" className="project-image" />

            <div className="project-info">
              <p className="tag">Building Construction & Department</p>
              <h3 className="project-title">Design Unit</h3>
              <p className="project-desc">
                BCD creates modern, functional and aesthetically pleasing infrastructure designs.
              </p>
            </div>
          </div>

          {/* Project 3 */}
          <div className="project-card">
            <img src="/img/project-3.jpg" alt="" className="project-image" />

            <div className="project-info">
              <p className="tag">Road Construction Department</p>
              <h3 className="project-title">Road Assets Maintenance Contract</h3>
              <p className="project-desc">
                Dedicated to developing safe, durable and sustainable road networks.
              </p>
            </div>
          </div>

          {/* Project 4 */}
          <div className="project-card">
            <img src="/img/project-4.jpg" alt="" className="project-image" />

            <div className="project-info">
              <p className="tag">Ministry of Ports, Shipping & Waterways</p>
              <h3 className="project-title">Boardroom</h3>
              <p className="project-desc">
                A central space for strategic planning and policy discussions.
              </p>
            </div>
          </div>
        </div>

        {/* Video Section */}
        <div className="video-wrapper">
          <video autoPlay muted loop playsInline className="video">
            <source src="/videos/MahaSEOC.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="btn-center">
          <button className="more-btn">More Projects</button>
        </div>
      </div>
    </div>
  );
}
