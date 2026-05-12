import { cookies } from "next/headers";
import { getIronSession, type SessionOptions } from "iron-session";
import bcrypt from "bcryptjs";

export interface SessionData {
  userId?: string;
  email?: string;
}

const password = process.env.IRON_SESSION_PASSWORD;
if (!password || password.length < 32) {
  // Não derruba o build, mas avisa cedo.
  // Em produção a app exigirá a variável.
  console.warn(
    "[auth] IRON_SESSION_PASSWORD ausente ou curto demais (mín. 32 caracteres).",
  );
}

export const sessionOptions: SessionOptions = {
  password:
    password ?? "dev-only-insecure-password-please-set-iron-session-password",
  cookieName: "ecoconsultor.sid",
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

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, 12);
}

export async function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}
