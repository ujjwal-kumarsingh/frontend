// src/components/PriceControls.jsx
export default function PriceControls({ mode }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <span style={{ fontSize: 12, color: "#666" }}>
        <b>Tax regime:</b> GST 18% default (per item)
      </span>
      <span style={{ fontSize: 12, color: "#666" }}>
        <b>Pricing mode:</b> {mode === "B2B" ? "Contract/Volume" : "Retail"}
      </span>
    </div>
  );
}
