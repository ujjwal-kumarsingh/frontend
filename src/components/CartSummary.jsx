export default function CartSummary({ cart, mode, currency, onRemove, onQty, onClear }) {
  const rows = cart.map((item) => {
    const base = item.price * item.qty;
    const discountVal =
      item.discount?.type === "percentage"
        ? Math.round((item.price * item.discount.value) / 100) * item.qty
        : item.discount?.type === "flat"
        ? item.discount.value * item.qty
        : 0;

    const b2bExtra = mode === "B2B" ? Math.round(item.price * 0.03) * item.qty : 0;
    const taxable = Math.max(base - discountVal - b2bExtra, 0);
    const tax = Math.round((taxable * item.taxRate) / 100);
    const total = taxable + tax;

    return { ...item, base, discountVal, b2bExtra, taxable, tax, total };
  });

  const summary = rows.reduce(
    (acc, r) => {
      acc.subtotal += r.base;
      acc.discount += r.discountVal + r.b2bExtra;
      acc.tax += r.tax;
      acc.total += r.total;
      return acc;
    },
    { subtotal: 0, discount: 0, tax: 0, total: 0 }
  );

  return (
    <div className="cart-panel">
      <h3 className="section-title">Cart Summary</h3>
      {rows.length === 0 && <p className="muted">No items added.</p>}

      {rows.map((r) => (
        <div key={r.id} className="cart-row">
          <div className="cart-info">
            <b>{r.name}</b> <span className="muted">({r.id})</span>
            <div className="muted">Qty: 
              <input
                type="number"
                min={1}
                value={r.qty}
                onChange={(e) => onQty(r.id, parseInt(e.target.value || "1", 10))}
                className="cart-input"
              />
            </div>
            <button onClick={() => onRemove(r.id)} className="link-btn">Remove</button>
          </div>
          <div className="cart-price">
            <small>Base: ₹{r.base.toLocaleString()}</small><br />
            <small>Discounts: -₹{r.discountVal.toLocaleString()}</small><br />
            <small>Tax: ₹{r.tax.toLocaleString()}</small><br />
            <b>Total: ₹{r.total.toLocaleString()}</b>
          </div>
        </div>
      ))}

      <hr />
      <div className="summary-grid">
        <div>
          <small>Subtotal</small><br />
          <small>Discounts</small><br />
          <small>Tax</small><br />
          <b>Grand total</b>
        </div>
        <div style={{ textAlign: "right" }}>
          <small>₹{summary.subtotal.toLocaleString()}</small><br />
          <small>-₹{summary.discount.toLocaleString()}</small><br />
          <small>₹{summary.tax.toLocaleString()}</small><br />
          <b>₹{summary.total.toLocaleString()}</b>
        </div>
      </div>

      <button onClick={onClear} className="btn btn-dark" style={{ marginTop: 10 }}>
        Clear Cart
      </button>
    </div>
  );
}
