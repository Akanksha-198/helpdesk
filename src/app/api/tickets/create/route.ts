import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Ticket } from "@/lib/models/Ticket";
import { verifyJWT } from "@/lib/jwt";

export async function POST(req: Request) {
  await connectDB();

  const cookieStore = await cookies(); // ✅ await
  const token = cookieStore.get("token")?.value;

  if (!token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const user = verifyJWT<{ id: string }>(token);
  if (!user) {
    return NextResponse.json({ error: "Invalid token" }, { status: 401 });
  }

  const body = await req.json();
  const { title, description, category } = body;

  if (!title || !description) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const ticket = await Ticket.create({
    title,
    description,
    category: category || "other",
    createdBy: user.id,        // ✅ ensure required field is filled
    auditLog: [
      { action: "created", by: user.id, at: new Date(), note: "Ticket created" },
    ],
  });

  return NextResponse.json(ticket, { status: 201 });
}
