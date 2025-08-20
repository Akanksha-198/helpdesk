import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { verifyJWT } from "@/lib/jwt";
import type { ReadonlyRequestCookies } from "next/dist/server/web/spec-extension/adapters/request-cookies";

export default async function DashboardRouter() {
  // 👇 Force TypeScript to treat it correctly
    const cookieStore = await cookies(); // ✅ must await

  const token = cookieStore.get("token")?.value;

  if (!token) redirect("/auth/login?next=/dashboard");

  const user = verifyJWT<{ role: "user" | "agent" | "admin" }>(token);
  if (!user) redirect("/auth/login?next=/dashboard");

  if (user.role === "admin") redirect("/dashboard/kb");
  if (user.role === "agent") redirect("/dashboard/agent");
  redirect("/dashboard/tickets");
}
