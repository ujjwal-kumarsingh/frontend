import { useState } from "react";
import { postJSON } from "../../utils/api";

export default function ComplaintForm() {
  const [form, setForm] = useState({
    customer_name: "", customer_email: "", customer_phone: "",
    serial_text: "", description: "", severity: "MEDIUM"
  });
  const [res, setRes] = useState(null);
  const [error, setError] = useState("");

  const submit = async () => {
    setError("");
    setRes(null);
    try {
      const data = await postJSON("/tickets/complaints/", form);
      setRes(data);
    } catch  {
      setError("Failed to create complaint. Check serial or backend connection.");
    }
  };

  const upd = (k,v) => setForm(prev => ({...prev, [k]: v}));

  return (
    <div className="bg-brand-700 border border-brand-500/40 rounded-xl p-6">
      <h3 className="text-xl font-semibold mb-4">Raise a complaint</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input className="bg-brand-500/30 p-3 rounded" placeholder="Name" onChange={e=>upd('customer_name', e.target.value)} />
        <input className="bg-brand-500/30 p-3 rounded" placeholder="Email" onChange={e=>upd('customer_email', e.target.value)} />
        <input className="bg-brand-500/30 p-3 rounded" placeholder="Phone" onChange={e=>upd('customer_phone', e.target.value)} />
        <input className="bg-brand-500/30 p-3 rounded" placeholder="Serial number" onChange={e=>upd('serial_text', e.target.value)} />
      </div>
      <textarea className="bg-brand-500/30 p-3 rounded w-full mt-4" rows={4} placeholder="Describe the issue"
        onChange={e=>upd('description', e.target.value)} />
      <div className="mt-4 flex items-center gap-3">
        <label className="text-sm">Severity:</label>
        <select className="bg-brand-500/30 p-2 rounded" onChange={e=>upd('severity', e.target.value)}>
          <option>LOW</option><option>MEDIUM</option><option>HIGH</option><option>CRITICAL</option>
        </select>
      </div>
      <button className="mt-6 px-4 py-2 rounded bg-accent-500 text-black font-semibold" onClick={submit}>
        Submit
      </button>
      {error && <p className="text-red-400 mt-3">{error}</p>}
      {res && <pre className="mt-4 bg-black/30 p-3 rounded text-sm">{JSON.stringify(res, null, 2)}</pre>}
    </div>
  );
}
