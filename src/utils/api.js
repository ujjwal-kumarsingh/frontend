export const API_BASE = "http://localhost:8000/api";

export async function postJSON(path, data) {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}
// src/services/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000", // Django backend ka URL
});

export default api;
