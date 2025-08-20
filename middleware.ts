// // middleware.ts
// import { NextRequest, NextResponse } from "next/server";
// import { jwtVerify } from "jose";

// const SECRET = new TextEncoder().encode(process.env.JWT_SECRET);

// async function getPayload(token: string) {
//   try {
//     const { payload } = await jwtVerify(token, SECRET);
//     return payload as any; // { id, email, role }
//   } catch {
//     return null;
//   }
// }

// export async function middleware(req: NextRequest) {
//   const { pathname } = req.nextUrl;

//   // Protect everything under /dashboard
//   if (pathname.startsWith("/dashboard")) {
//     const token = req.cookies.get("token")?.value;
//     const payload = token ? await getPayload(token) : null;

//     if (!payload) {
//       const url = new URL("/login", req.url);
//       url.searchParams.set("next", pathname);
//       return NextResponse.redirect(url);
//     }

//     // If user visits /dashboard root, send to role-based home
//     if (pathname === "/dashboard") {
//       const role = payload.role;
//       const dest =
//         role === "admin" ? "/dashboard/kb" :
//         role === "agent" ? "/dashboard/agent" :
//         "/dashboard/tickets";
//       return NextResponse.redirect(new URL(dest, req.url));
//     }

//     // Simple role-based access guards for admin-only pages
//     if ((pathname.startsWith("/dashboard/kb") || pathname.startsWith("/dashboard/settings")) && payload.role !== "admin") {
//       return NextResponse.redirect(new URL("/dashboard/tickets", req.url));
//     }

//     // Agents-only page example
//     if (pathname.startsWith("/dashboard/agent") && payload.role !== "agent" && payload.role !== "admin") {
//       return NextResponse.redirect(new URL("/dashboard/tickets", req.url));
//     }
//   }

//   // Block login/register if already authenticated → push to /dashboard
//   if (pathname === "/login" || pathname === "/register") {
//     const token = req.cookies.get("token")?.value;
//     if (token) {
//       const payload = await getPayload(token);
//       if (payload) return NextResponse.redirect(new URL("/dashboard", req.url));
//     }
//   }

//   return NextResponse.next();
// }

// export const config = {
//   matcher: ["/dashboard/:path*", "/login", "/register"],
// };


import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const SECRET = new TextEncoder().encode(process.env.JWT_SECRET);
const COOKIE_NAME = "token";

async function getPayload(token: string) {
  try {
    const { payload } = await jwtVerify(token, SECRET);
    return payload as any; // { id, email, role }
  } catch {
    return null;
  }
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Protect everything under /dashboard
  if (pathname.startsWith("/dashboard")) {
    const token = req.cookies.get(COOKIE_NAME)?.value;
    const payload = token ? await getPayload(token) : null;

    if (!payload) {
      const url = new URL("/auth/login", req.url);
      url.searchParams.set("next", pathname);
      return NextResponse.redirect(url);
    }

    // Role-based landing under /dashboard
    if (pathname === "/dashboard") {
      const role = payload.role;
      const dest =
        role === "admin" ? "/dashboard/kb" :
        role === "agent" ? "/dashboard/agent" :
        "/dashboard/tickets";
      return NextResponse.redirect(new URL(dest, req.url));
    }

    // Guards
    if ((pathname.startsWith("/dashboard/kb") || pathname.startsWith("/dashboard/settings")) && payload.role !== "admin") {
      return NextResponse.redirect(new URL("/dashboard/tickets", req.url));
    }
    if (pathname.startsWith("/dashboard/agent") && payload.role !== "agent" && payload.role !== "admin") {
      return NextResponse.redirect(new URL("/dashboard/tickets", req.url));
    }
  }

  // If already authed, don’t show auth pages
  if (pathname === "/auth/login" || pathname === "/auth/register") {
    const token = req.cookies.get(COOKIE_NAME)?.value;
    if (token) {
      const payload = await getPayload(token);
      if (payload) return NextResponse.redirect(new URL("/dashboard", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/auth/login", "/auth/register"],
};
