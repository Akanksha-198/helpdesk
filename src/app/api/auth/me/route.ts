// src/app/api/auth/me/route.ts
import { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { verifyJWT } from "@/lib/jwt";

export async function GET(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  if (!token) return NextResponse.json({ ok: false, user: null }, { status: 200 });

  const payload = verifyJWT<{ id: string; email?: string; role?: string }>(token);
  if (!payload) return NextResponse.json({ ok: false, user: null }, { status: 200 });

  return NextResponse.json({ ok: true, user: { id: payload.id, email: payload.email, role: payload.role } });
}
