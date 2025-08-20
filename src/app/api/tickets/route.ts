import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { createTicket } from "@/lib/services/ticketService";

export async function POST(req: Request) {
  await connectDB();
  const body = await req.json();

  try {
    const ticket = await createTicket({
      title: body.title,
      description: body.description,
      createdBy: body.userId, // from JWT session later
    });

    return NextResponse.json(ticket, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Failed to create ticket" }, { status: 500 });
  }
}
