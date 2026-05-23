import { cookies } from "next/headers";
import { getIronSession, type SessionOptions } from "iron-session";

export { hashPassword, verifyPassword } from "@/lib/passwords";

export interface SessionData {
  userId?: string;
  email?: string;
}

const password = process.env.IRON_SESSION_PASSWORD;
if (!password || password.length < 32) {
  console.warn(
    "[auth] IRON_SESSION_PASSWORD ausente ou curto demais (mín. 32 caracteres).",
  );
}

export const sessionOptions: SessionOptions = {
  password:
    password ?? "dev-only-insecure-password-please-set-iron-session-password",
  cookieName: "sinergia.sid",
  cookieOptions: {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  },
};

export async function getSession() {
  return getIronSession<SessionData>(cookies(), sessionOptions);
}
