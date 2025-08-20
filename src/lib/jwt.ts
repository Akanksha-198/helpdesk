// import jwt, { SignOptions } from "jsonwebtoken";
// import { Role } from "./models/User";

// const SECRET = process.env.JWT_SECRET as string;

// export function signJWT(payload: { id: string; email: string; role: Role }) {
//   const options: SignOptions = {
//     expiresIn: (process.env.JWT_EXPIRES_IN || "1d") as SignOptions['expiresIn'],
//   };
//   return jwt.sign(payload, SECRET, options);
// }

// export function verifyJWT<T = any>(token: string): T | null {
//   try {
//     return jwt.verify(token, SECRET) as T;
//   } catch {
//     return null;
//   }
// }

import jwt, { SignOptions } from "jsonwebtoken";

export type Role = "user" | "agent" | "admin";

const SECRET = process.env.JWT_SECRET as string;
if (!SECRET) throw new Error("JWT_SECRET is not set");

type JWTPayload = { id: string; email: string; role: Role };

export function signJWT(payload: JWTPayload) {
  const options: SignOptions = { expiresIn: (process.env.JWT_EXPIRES_IN || "1d") as SignOptions["expiresIn"] };
  return jwt.sign(payload, SECRET, options);
}

export function verifyJWT<T = any>(token: string): T | null {
  try {
    return jwt.verify(token, SECRET) as T;
  } catch {
    return null;
  }
}
