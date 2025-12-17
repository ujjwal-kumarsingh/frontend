import { useMemo, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import api from "../services/api";
import { clearCart } from "../store/slices/cartSlice";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

function CheckoutForm() {
  const { totalCents } = useSelector(s => s.cart);
  const stripe = useStripe(); const elements = useElements();
  const dispatch = useDispatch(); const [msg, setMsg] = useState("");

  const pay = async (e) => {
    e.preventDefault(); setMsg("");
    if (!stripe || !elements) return;
    const { data } = await api.post(`/payments/create/?total=${totalCents}`);
    const clientSecret = data.client_secret || data.clientSecret;
    const result = await stripe.confirmCardPayment(clientSecret, { payment_method: { card: elements.getElement(CardElement) }});
    if (result.error) setMsg(result.error.message);
    else if (result.paymentIntent?.status === "succeeded") { setMsg("Payment successful!"); dispatch(clearCart()); }
  };

  return (
    <form onSubmit={pay} style={{ maxWidth: 420 }}>
      <h2>Checkout</h2>
      <p><strong>Total:</strong> ₹{ (totalCents/100).toFixed(2) }</p>
      <CardElement />
      <button type="submit" disabled={!stripe || totalCents === 0}>Pay now</button>
      {msg && <p>{msg}</p>}
    </form>
  );
}

export default function Checkout() {
  const options = useMemo(() => ({}), []);
  return (
    <Elements stripe={stripePromise} options={options}>
      <CheckoutForm />
    </Elements>
  );
}
