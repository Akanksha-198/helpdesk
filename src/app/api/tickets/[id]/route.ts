import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Ticket } from "@/lib/models/Ticket";
import { verifyJWT } from "@/lib/jwt";
import { cookies } from "next/headers";

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  await connectDB();
  const ticket = await Ticket.findById(params.id).populate("createdBy", "email role").populate("assignedTo", "email role");
  if (!ticket) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(ticket);
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  await connectDB();
  const token = (await cookies()).get("token")?.value;
  const user = token ? verifyJWT(token) : null;
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const ticket = await Ticket.findById(params.id);
  if (!ticket) return NextResponse.json({ error: "Not found" }, { status: 404 });

  if (body.status) ticket.status = body.status;
  if (body.assignedTo) ticket.assignedTo = body.assignedTo;

  ticket.auditLog.push({
    action: "updated",
    by: user.id,
    note: `Changed status to ${body.status || ticket.status}`,
  });

  await ticket.save();
  return NextResponse.json(ticket);
}


// ADD at bottom
export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  await connectDB();
  const token = (await cookies()).get("token")?.value;
  const user = token ? verifyJWT(token) : null;
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const ticket = await Ticket.findById(params.id);
  if (!ticket) return NextResponse.json({ error: "Not found" }, { status: 404 });

  // Only agents can reply
  if (user.role !== "agent" && user.role !== "admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  ticket.status = "closed";
  ticket.auditLog.push({
    action: "agent_reply",
    by: user.id,
    at: new Date(),
    note: body.reply,
  });

  await ticket.save();
  return NextResponse.json(ticket);
}
