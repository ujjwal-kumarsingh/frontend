import { useEffect, useState } from "react";
import api from "../services/api";

export default function TicketList() {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    api.get("/tickets/complaints/1/") // Example: fetch complaint detail
      .then(res => setTickets([res.data]));
  }, []);

  return (
    <div>
      <h2>Tickets</h2>
      {tickets.map(t=>(
        <div key={t.id}>
          <p>{t.description}</p>
          <p>Status: {t.ticket_status}</p>
          <p>Engineer: {t.assigned_engineer}</p>
        </div>
      ))}
    </div>
  );
}