// // app\api\auth\login\route.ts
// import { NextRequest, NextResponse } from "next/server";
// import { connectDB } from "@/lib/db";
// import { User } from "@/lib/models/User";
// import bcrypt from "bcryptjs";
// import { signJWT } from "@/lib/jwt";
// import { setAuthCookie } from "@/lib/cookies";

// export async function POST(req: NextRequest) {
//   await connectDB();
//   const { email, password } = await req.json();
//   const user = await User.findOne({ email });

//   if (!user) return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });

//   const ok = await bcrypt.compare(password, user.password);
//   if (!ok) return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });

//   const token = signJWT({ id: user._id.toString(), email: user.email, role: user.role });
//   setAuthCookie(token);

//   return NextResponse.json({ ok: true, role: user.role });
// }


import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db";
import { User } from "@/lib/models/User";
import bcrypt from "bcryptjs";
import { signJWT } from "@/lib/jwt";
import { withAuthCookie } from "@/lib/cookies";

export async function POST(req: NextRequest) {
  await connectDB();
  const { email, password } = await req.json();

  if (!email || !password) {
    return new Response(JSON.stringify({ error: "Email & password required" }), { status: 400 });
  }

  const user = await User.findOne({ email });
  if (!user) return new Response(JSON.stringify({ error: "Invalid credentials" }), { status: 401 });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return new Response(JSON.stringify({ error: "Invalid credentials" }), { status: 401 });

  const token = signJWT({ id: user._id.toString(), email: user.email, role: user.role });
  return withAuthCookie({ ok: true, role: user.role }, token);
}
