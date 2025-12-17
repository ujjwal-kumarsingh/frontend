import { useState } from "react";
import api from "../services/api";

export default function Support() {
  const [email, setEmail] = useState(""); const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const submit = async (e) => {
    e.preventDefault(); setStatus("");
    try {
      await api.post("/support/", { email, message });
      setStatus("Support request submitted");
    } catch { setStatus("Failed to submit"); }
  };

  return (
    <form onSubmit={submit} style={{ maxWidth: 560 }}>
      <h2>Customer support</h2>
      <input placeholder="Your email" value={email} onChange={e=>setEmail(e.target.value)} />
      <textarea placeholder="Describe your issue" value={message} onChange={e=>setMessage(e.target.value)} />
      <button type="submit">Send</button>
      {status && <p>{status}</p>}
    </form>
  );
}
