import Link from "next/link";
import { connectDB } from "@/lib/db";
import { Ticket } from "@/lib/models/Ticket";

export default async function AgentDashboard() {
  await connectDB();
  const tickets = await Ticket.find({ status: { $in: ["open", "assigned"] } })
    .populate("createdBy", "name email")
    .lean();

  return (
    <div className="p-6 min-h-screen bg-[#0f111a] text-white">
      <h2 className="text-3xl font-bold mb-6">Agent Dashboard</h2>

      <div className="overflow-x-auto rounded-lg shadow-lg bg-gray-900 border border-gray-700">
        <table className="w-full text-sm">
          <thead className="bg-gray-800 text-gray-300">
            <tr>
              <th className="p-3 text-left">Title</th>
              <th className="p-3 text-center">Category</th>
              <th className="p-3 text-center">Status</th>
              <th className="p-3 text-center">Created By</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((t: any) => (
              <tr
                key={t._id}
                className="border-b border-gray-700 hover:bg-gray-800 transition"
              >
                <td className="p-3">{t.title}</td>
                <td className="p-3 text-center capitalize">{t.category}</td>
                <td className="p-3 text-center capitalize">{t.status}</td>
                <td className="p-3 text-center">{t.createdBy?.name || "Unknown"}</td>
                <td className="p-3 text-center">
                  <Link
                    href={`/dashboard/agent/${t._id}`}
                    className="px-3 py-1 rounded bg-purple-600 hover:bg-purple-700 transition"
                  >
                    View
                  </Link>
                </td>
              </tr>
            ))}
            {tickets.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center p-4 text-gray-400">
                  No tickets found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
