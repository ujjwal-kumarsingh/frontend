import { useState } from "react";
import api from "../services/api";

export default function Register() {
  const [name, setName] = useState(""); const [email, setEmail] = useState("");
  const [password, setPassword] = useState(""); const [msg, setMsg] = useState(""); const [error, setError] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault(); setError(""); setMsg("");
    try {
      await api.post("/auth/register/", { name, email, password });
      setMsg("Registered. Please login.");
    } catch (err) {
      setError(err.response?.data?.detail || "Register failed");
    }
  };

  return (
    <form onSubmit={onSubmit} style={{ maxWidth: 420 }}>
      <h2>Register</h2>
      {msg && <p style={{ color: "green" }}>{msg}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button type="submit">Create account</button>
    </form>
  );
}
