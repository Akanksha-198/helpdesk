import { NextResponse } from "next/server";
import { withClearedAuthCookie } from "@/lib/cookies";

export async function POST() {
  // Clear the cookie and redirect to home
  const res = withClearedAuthCookie({ message: "Logged out" });
  res.headers.set("Location", "/"); // 👈 force redirect to home
  return new NextResponse(null, { status: 302, headers: res.headers });
}
