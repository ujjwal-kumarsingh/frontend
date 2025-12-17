// src/pages/RTI_GRM_Policy.jsx
import { useState } from "react";

export default function RTI_GRM_Policy() {
  const [grievance, setGrievance] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="policy-page">
      <header className="hero-band">
        <h1>RTI, GRM & Policy Documentation Center</h1>
        <p>Transparency • Accountability • Rights</p>
      </header>

      {/* RTI Section */}
      <section className="card-3d">
        <h2>Right to Information (RTI)</h2>
        <p>
          Official documents, declarations, and public notices published in compliance
          with government transparency requirements.
        </p>
        <ul>
          <li><a href="/docs/official-notice.pdf">Official Notice</a></li>
          <li><a href="/docs/declaration.pdf">Declaration</a></li>
          <li><a href="/docs/public-notice.pdf">Public Notice</a></li>
        </ul>
      </section>

      {/* GRM Section */}
      <section className="card-3d">
        <h2>Grievance Redressal Module (GRM)</h2>
        <p>Submit grievances unrelated to product/service issues.</p>
        {submitted ? (
          <div className="success-msg">✅ Grievance submitted! Tracking ID: GRM-{Date.now()}</div>
        ) : (
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Grievance Subject"
              className="input-3d"
              required
            />
            <textarea
              placeholder="Details..."
              className="input-3d"
              value={grievance}
              onChange={(e) => setGrievance(e.target.value)}
              required
            />
            <button type="submit" className="btn-3d">Submit Grievance</button>
          </form>
        )}
      </section>

      {/* Policy Section */}
      <section className="card-3d">
        <h2>Policy Documentation</h2>
        <ul>
          <li><a href="/docs/privacy-policy.pdf">Privacy Policy</a></li>
          <li><a href="/docs/disclaimer.pdf">Disclaimer</a></li>
          <li><a href="/docs/refund-policy.pdf">Refund Policy</a></li>
          <li><a href="/docs/customer-rights.pdf">Customer Rights</a></li>
          <li><a href="/docs/terms-of-use.pdf">Terms of Use</a></li>
        </ul>
      </section>
    </div>
  );
}
