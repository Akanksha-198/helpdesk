"use client";

import { useEffect, useState } from "react";
import { KBModal } from "@/components/KBModal";
import { Trash2, Edit } from "lucide-react";

export default function KBPage() {
  const [articles, setArticles] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<any | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    fetch("/api/kb")
      .then((res) => res.json())
      .then(setArticles);
  }, []);

  const filtered = articles.filter((a) =>
    a.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6 min-h-screen bg-[#0f111a] text-white">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <input
          type="text"
          placeholder="Search KB..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full sm:w-1/3 p-2 rounded-md bg-gray-900 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <button
          onClick={() => { setSelected(null); setModalOpen(true); }}
          className="px-4 py-2 bg-purple-600 hover:bg-purple-700 transition rounded font-semibold"
        >
          + New Article
        </button>
      </div>

      {/* Articles Table */}
      <div className="overflow-x-auto rounded-lg shadow-md">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-800">
            <tr>
              <th className="p-3">Title</th>
              <th className="p-3 text-center">Status</th>
              <th className="p-3 text-center">Updated</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((a) => (
              <tr key={a._id} className="border-t border-gray-700 hover:bg-gray-900 transition">
                <td className="p-3">{a.title}</td>
                <td className="p-3 text-center capitalize">{a.status}</td>
                <td className="p-3 text-center">
                  {new Date(a.updatedAt).toLocaleDateString()}
                </td>
                <td className="p-3 flex justify-center gap-2">
                  <button
                    className="p-2 bg-gray-800 hover:bg-purple-600 transition rounded"
                    onClick={() => { setSelected(a); setModalOpen(true); }}
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    className="p-2 bg-red-600 hover:bg-red-700 transition rounded"
                    onClick={() =>
                      fetch(`/api/kb/${a._id}`, { method: "DELETE" }).then(() =>
                        setArticles((prev) => prev.filter((art) => art._id !== a._id))
                      )
                    }
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={4} className="text-center p-4 text-gray-400">
                  No articles found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {modalOpen && (
        <KBModal open={modalOpen} setOpen={setModalOpen} article={selected} />
      )}
    </div>
  );
}
