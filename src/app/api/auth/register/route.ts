// import { NextRequest, NextResponse } from "next/server";
// import { connectDB } from "@/lib/db";
// import { User } from "@/lib/models/User";
// import bcrypt from "bcryptjs";
// import { signJWT } from "@/lib/jwt";
// import { setAuthCookie } from "@/lib/cookies";

// export async function POST(req: NextRequest) {
//   await connectDB();
//   const { email, password, role } = await req.json();

//   if (!email || !password) {
//     return NextResponse.json({ error: "Email & password required" }, { status: 400 });
//   }

//   const exists = await User.findOne({ email });
//   if (exists) return NextResponse.json({ error: "Email already registered" }, { status: 409 });

//   const hash = await bcrypt.hash(password, 10);
//   const user = await User.create({ email, password: hash, role: role || "user" });

//   const token = signJWT({ id: user._id.toString(), email: user.email, role: user.role });
//   setAuthCookie(token);

//   return NextResponse.json({ ok: true, role: user.role });
// }

import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db";
import { User } from "@/lib/models/User";
import bcrypt from "bcryptjs";
import { signJWT, Role } from "@/lib/jwt";
import { withAuthCookie } from "@/lib/cookies";

export async function POST(req: NextRequest) {
  await connectDB();
  const { email, password, role } = await req.json() as { email: string; password: string; role?: Role };

  if (!email || !password) {
    return new Response(JSON.stringify({ error: "Email & password required" }), { status: 400 });
  }

  const exists = await User.findOne({ email });
  if (exists) return new Response(JSON.stringify({ error: "Email already registered" }), { status: 409 });

  const hash = await bcrypt.hash(password, 10);
  const user = await User.create({ email, password: hash, role: role || "user" });

  const token = signJWT({ id: user._id.toString(), email: user.email, role: user.role });
  return withAuthCookie({ ok: true, role: user.role }, token);
}
