// src/components/OrderTracker.jsx
export default function OrderTracker({ status, etaDays }) {
  return (
    <div style={box}>
      <h4 style={{ margin: "0 0 6px" }}>Order tracking</h4>
      <p style={{ margin: 0 }}><b>Status:</b> {status}</p>
      <p style={{ margin: 0 }}><b>Estimated delivery:</b> {etaDays} days</p>
      <div style={barWrap}>
        <div style={{ ...bar, width: `${Math.min(100, etaDays ? (100 - etaDays * 5) : 80)}%` }} />
      </div>
      <button style={mini} onClick={() => alert("Track order API endpoint")}>Track</button>
    </div>
  );
}

const box = { border: "1px solid #eee", borderRadius: 8, padding: 12, background: "#fff" };
const barWrap = { height: 8, background: "#eee", borderRadius: 6, marginTop: 8 };
const bar = { height: "100%", background: "#0a7cff", borderRadius: 6 };
const mini = { marginTop: 8, padding: "6px 8px", border: "1px solid #ddd", background: "#fafafa", borderRadius: 6, cursor: "pointer" };
