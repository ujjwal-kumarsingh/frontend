import { useSelector, useDispatch } from "react-redux";
import { removeItem, clearCart } from "../store/slices/cartSlice";
import { Link } from "react-router-dom";

export default function Cart() {
  const { items, totalCents } = useSelector(s => s.cart);
  const dispatch = useDispatch();

  return (
    <section>
      <h2>Your Cart</h2>
      {items.length === 0 ? <p>Cart is empty</p> : (
        <>
          <ul>
            {items.map(it => (
              <li key={it.id} style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <strong>{it.name}</strong> — ₹{ (it.price_cents/100).toFixed(2) } × {it.qty}
                <button onClick={() => dispatch(removeItem(it.id))}>Remove</button>
              </li>
            ))}
          </ul>
          <p><strong>Total:</strong> ₹{ (totalCents/100).toFixed(2) }</p>
          <div style={{ display: "flex", gap: 12 }}>
            <button onClick={() => dispatch(clearCart())}>Clear</button>
            <Link to="/checkout"><button>Checkout</button></Link>
          </div>
        </>
      )}
    </section>
  );
}
