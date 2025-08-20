import { NextResponse } from "next/server";

const COOKIE_NAME = "token";

export function withAuthCookie(json: any, token: string, init?: ResponseInit) {
  const res = NextResponse.json(json, init);
  res.cookies.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24, // 1 day
  });
  return res;
}

export function withClearedAuthCookie(json: any, init?: ResponseInit) {
  const res = NextResponse.json(json, init);
  res.cookies.set(COOKIE_NAME, "", { httpOnly: true, path: "/", maxAge: 0 });
  return res;
}
