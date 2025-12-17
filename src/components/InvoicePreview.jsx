// src/components/InvoicePreview.jsx
export default function InvoicePreview({ cart, mode, onClose }) {
  const now = new Date();
  const invoiceNo = "INV-" + now.getFullYear() + "-" + (now.getMonth() + 1) + "-" + now.getTime();

  const lines = cart.map((i) => {
    const base = i.price * i.qty;
    const disc =
      i.discount?.type === "percentage"
        ? Math.round((i.price * i.discount.value) / 100) * i.qty
        : i.discount?.type === "flat"
        ? i.discount.value * i.qty
        : 0;
    const b2b = mode === "B2B" ? Math.round(i.price * 0.03) * i.qty : 0;
    const taxable = Math.max(base - disc - b2b, 0);
    const tax = Math.round((taxable * i.taxRate) / 100);
    const total = taxable + tax;
    return { ...i, base, disc, b2b, taxable, tax, total };
  });

  const totals = lines.reduce(
    (acc, l) => ({ subtotal: acc.subtotal + l.base, discount: acc.discount + l.disc + l.b2b, tax: acc.tax + l.tax, total: acc.total + l.total }),
    { subtotal: 0, discount: 0, tax: 0, total: 0 }
  );

  return (
    <div style={modalBackdrop}>
      <div style={modal}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3 style={{ margin: 0 }}>Invoice preview</h3>
          <button onClick={onClose} style={closeBtn}>×</button>
        </div>
        <div style={{ fontSize: 12, color: "#666" }}>
          <div><b>Invoice no:</b> {invoiceNo}</div>
          <div><b>Date:</b> {now.toLocaleString()}</div>
          <div><b>Mode:</b> {mode}</div>
        </div>
        <hr />
        <table style={table}>
          <thead>
            <tr>
              <th>Item</th><th>Qty</th><th>Price</th><th>Discount</th><th>Taxable</th><th>Tax</th><th>Total</th>
            </tr>
          </thead>
          <tbody>
            {lines.map((l) => (
              <tr key={l.id}>
                <td>{l.name}</td><td>{l.qty}</td><td>₹{l.price.toLocaleString()}</td>
                <td>₹{(l.disc + l.b2b).toLocaleString()}</td>
                <td>₹{l.taxable.toLocaleString()}</td>
                <td>₹{l.tax.toLocaleString()}</td>
                <td><b>₹{l.total.toLocaleString()}</b></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div style={{ marginTop: 10, textAlign: "right" }}>
          <div>Subtotal: ₹{totals.subtotal.toLocaleString()}</div>
          <div>Discounts: -₹{totals.discount.toLocaleString()}</div>
          <div>Tax: ₹{totals.tax.toLocaleString()}</div>
          <div style={{ fontSize: 18 }}><b>Grand total: ₹{totals.total.toLocaleString()}</b></div>
        </div>
        <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
          <button style={outline} onClick={() => alert("Download PDF (wire to backend)")}>Download PDF</button>
          <button style={primary} onClick={() => alert("Email invoice (wire to backend)")}>Email invoice</button>
        </div>
      </div>
    </div>
  );
}

const modalBackdrop = { position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 };
const modal = { background: "#fff", borderRadius: 8, padding: 16, width: "min(900px, 95vw)" };
const closeBtn = { border: "none", background: "transparent", fontSize: 24, cursor: "pointer" };
const table = { width: "100%", borderCollapse: "collapse" };
const outline = { padding: "8px 12px", border: "1px solid #0a7cff", color: "#0a7cff", background: "transparent", borderRadius: 6, cursor: "pointer" };
const primary = { padding: "8px 12px", background: "#0a7cff", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer" };
