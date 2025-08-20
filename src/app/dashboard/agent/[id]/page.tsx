"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";

export default function AgentTicketDetail() {
  const { id } = useParams();
  const [ticket, setTicket] = useState<any>(null);
  const [reply, setReply] = useState("");

  useEffect(() => {
    fetch(`/api/tickets/${id}`)
      .then((res) => res.json())
      .then(setTicket);
  }, [id]);

  async function handleReply() {
    const res = await fetch(`/api/tickets/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "closed", reply }),
    });
    if (res.ok) {
      alert("Reply sent & ticket closed ✅");
      window.location.href = "/dashboard/agent";
    }
  }

  if (!ticket)
    return <p className="text-gray-400 text-center mt-10">Loading...</p>;

  const aiDraft = ticket.auditLog.find(
    (e: any) => e.action === "ai_draft_generated"
  )?.note;

  return (
    <section className="min-h-screen p-6 bg-[#0f111a] text-white">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="p-6 bg-gray-900/50 backdrop-blur-md rounded-2xl shadow-lg">
          <h1 className="text-2xl font-bold mb-2">{ticket.title}</h1>
          <p className="text-gray-300">{ticket.description}</p>
        </div>

        {aiDraft && (
          <div className="p-4 bg-gray-800/60 border border-gray-700 rounded-xl shadow-md">
            <h2 className="font-semibold mb-2 text-purple-400">
              AI Suggested Reply
            </h2>
            <p className="text-gray-300 text-sm whitespace-pre-line">{aiDraft}</p>
          </div>
        )}

        <div className="flex flex-col gap-2">
          <textarea
            rows={6}
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            placeholder="Edit or type final reply..."
            className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-white placeholder-gray-400 focus:border-purple-500 focus:ring focus:ring-purple-500 focus:ring-opacity-30 transition"
          />
          <button
            onClick={handleReply}
            className="w-full flex justify-center items-center gap-2 px-4 py-3 bg-purple-600 rounded-lg font-semibold hover:bg-purple-700 shadow-lg transition transform hover:-translate-y-1 hover:scale-105"
          >
            Send Reply & Close
          </button>
        </div>

        <div className="text-sm text-gray-500 mt-4">
          Ticket created by:{" "}
          <span className="text-gray-300">{ticket.createdBy?.email}</span>
        </div>
      </div>
    </section>
  );
}
