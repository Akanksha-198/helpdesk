"use client";

import { useEffect, useState } from "react";

export default function TicketsPage() {
  const [tickets, setTickets] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("other");

  async function loadTickets() {
    const res = await fetch("/api/tickets/list");
    const data = await res.json();
    setTickets(data);
  }

  async function createTicket(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/tickets/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, category }),
    });
    setTitle("");
    setDescription("");
    setCategory("other");
    loadTickets();
  }

  useEffect(() => {
    loadTickets();
  }, []);

  return (
    <div className="p-6 space-y-6 bg-[#0f111a] min-h-screen text-white">
      <h1 className="text-3xl font-bold text-purple-400">My Tickets</h1>

      {/* Create Ticket Form */}
      <form
        onSubmit={createTicket}
        className="space-y-4 p-4 bg-gray-900 rounded-lg shadow-md"
      >
        <input
          className="w-full border border-gray-700 rounded p-2 bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          className="w-full border border-gray-700 rounded p-2 bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
        />
        <select
          className="w-full border border-gray-700 rounded p-2 bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="billing">Billing</option>
          <option value="technical">Technical</option>
          <option value="shipping">Shipping</option>
          <option value="other">Other</option>
        </select>
        <button className="w-full bg-purple-600 hover:bg-purple-700 transition py-2 rounded font-semibold">
          Create Ticket
        </button>
      </form>

      {/* Ticket List */}
      <ul className="space-y-3">
        {tickets.map((t) => (
          <li
            key={t._id}
            className="border border-gray-700 rounded-lg p-4 hover:bg-gray-800 transition cursor-pointer"
          >
            <p className="font-semibold text-lg">{t.title}</p>
            <p className="text-sm text-gray-400 capitalize">{t.status}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
