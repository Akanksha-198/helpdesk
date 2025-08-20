"use client";
import { useEffect, useState } from "react";

export default function TicketDetail({ params }: { params: { id: string } }) {
  const [ticket, setTicket] = useState<any>(null);

  async function load() {
    const res = await fetch(`/api/tickets/${params.id}`);
    const data = await res.json();
    setTicket(data);
  }

  useEffect(() => { load(); }, []);

  if (!ticket) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">{ticket.title}</h1>
      <p className="text-gray-700">{ticket.description}</p>
      <p className="mt-2">Status: <span className="font-semibold">{ticket.status}</span></p>
      <h2 className="text-xl mt-4 font-semibold">Audit Log</h2>
      <ul className="space-y-1 mt-2">
        {ticket.auditLog.map((log: any, i: number) => (
          <li key={i} className="text-sm text-gray-600">
            {log.action} by {log.by} at {new Date(log.at).toLocaleString()}
            {log.note && <> – {log.note}</>}
          </li>
        ))}
      </ul>
    </div>
  );
}
