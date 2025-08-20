import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import KB from "@/lib/models/KB";

export async function GET(req: Request) {
  await connectDB();
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("query") || "";
  const filter = query
    ? { $or: [{ title: new RegExp(query, "i") }, { body: new RegExp(query, "i") }, { tags: query }] }
    : {};
  const articles = await KB.find(filter).sort({ updatedAt: -1 });
  return NextResponse.json(articles);
}

export async function POST(req: Request) {
  await connectDB();
  const data = await req.json();
  const article = await KB.create(data);
  return NextResponse.json(article, { status: 201 });
}
