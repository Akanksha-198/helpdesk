import { cookies } from "next/headers";
import { verifyJWT } from "@/lib/jwt";
import { connectDB } from "@/lib/db";
import { Ticket } from "@/lib/models/Ticket";

export async function GET() {
  await connectDB();

  const cookieStore = await cookies(); // ✅ await here
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });
  }

  const user = verifyJWT<{ id: string; role: string }>(token);
  if (!user) {
    return new Response(JSON.stringify({ error: "Invalid token" }), { status: 401 });
  }

  const tickets =
    user.role === "admin" || user.role === "agent"
      ? await Ticket.find().populate("createdBy assignedTo", "email role")
      : await Ticket.find({ createdBy: user.id }).populate("assignedTo", "email role");

  return new Response(JSON.stringify(tickets), { status: 200 });
}
