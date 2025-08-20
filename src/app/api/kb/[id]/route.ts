import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import KB from "@/lib/models/KB";

export async function PUT(req: Request, { params }: any) {
  await connectDB();
  const data = await req.json();
  const updated = await KB.findByIdAndUpdate(params.id, data, { new: true });
  return NextResponse.json(updated);
}

export async function DELETE(_: Request, { params }: any) {
  await connectDB();
  await KB.findByIdAndDelete(params.id);
  return NextResponse.json({ success: true });
}
