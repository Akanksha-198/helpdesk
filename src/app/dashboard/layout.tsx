import Link from "next/link";
import { cookies } from "next/headers";
import { verifyJWT } from "@/lib/jwt";
import type { ReadonlyRequestCookies } from "next/dist/server/web/spec-extension/adapters/request-cookies";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  const user = token ? verifyJWT<{ role: "user" | "agent" | "admin"; email?: string }>(token) : null;
  const role = user?.role ?? "user";

  return (
    <div className="min-h-screen flex bg-[#0f111a] text-white">
      {/* Sidebar */}
      <aside className="w-64 hidden md:block bg-gray-900 border-r border-gray-700">
        <div className="p-4 border-b border-gray-700">
          <h1 className="text-lg font-bold text-purple-400">Smart Helpdesk</h1>
        </div>
        <nav className="p-4 space-y-2">
          <Link
            href="/dashboard/tickets"
            className="block px-3 py-2 rounded hover:bg-gray-800 transition"
          >
            My Tickets
          </Link>
          {(role === "agent" || role === "admin") && (
            <Link
              href="/dashboard/agent"
              className="block px-3 py-2 rounded hover:bg-gray-800 transition"
            >
              Agent Queue
            </Link>
          )}
          {role === "admin" && (
            <>
              <Link
                href="/dashboard/kb"
                className="block px-3 py-2 rounded hover:bg-gray-800 transition"
              >
                Knowledge Base
              </Link>
              <Link
                href="/dashboard/settings"
                className="block px-3 py-2 rounded hover:bg-gray-800 transition"
              >
                Settings
              </Link>
            </>
          )}
        </nav>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col">
        <header className="flex items-center justify-between p-4 border-b border-gray-700 bg-gray-900">
          <h2 className="text-lg font-semibold text-purple-400">Dashboard</h2>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-400">{user?.email ?? "Unknown"}</span>
            <form action="/api/auth/logout" method="post">
              <button
                type="submit"
                className="px-3 py-1.5 rounded bg-red-600 text-white text-sm hover:bg-red-700 transition"
              >
                Logout
              </button>
            </form>
          </div>
        </header>
        <main className="p-6 flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
