import { getIronSession, type IronSession, type SessionOptions } from "iron-session";
import { cookies } from "next/headers";
import type { NextRequest, NextResponse } from "next/server";

export type AdminSessionData = {
  adminId: string;
  email: string;
  role: "owner" | "admin";
};

const SESSION_COOKIE_NAME = "karvon_admin_session";

function getSessionSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error(
      "SESSION_SECRET env var must be set to a string of at least 32 characters."
    );
  }
  return secret;
}

export const sessionOptions: SessionOptions = {
  cookieName: SESSION_COOKIE_NAME,
  password: "",
  cookieOptions: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  },
};

function resolvedSessionOptions(): SessionOptions {
  return { ...sessionOptions, password: getSessionSecret() };
}

/** For use in Server Components, Route Handlers, and Server Actions. */
export async function getAdminSession(): Promise<IronSession<AdminSessionData>> {
  const cookieStore = await cookies();
  return getIronSession<AdminSessionData>(cookieStore, resolvedSessionOptions());
}

/** For use in middleware, where cookies() isn't available. */
export async function getAdminSessionForMiddleware(
  request: NextRequest,
  response: NextResponse
): Promise<IronSession<AdminSessionData>> {
  return getIronSession<AdminSessionData>(request, response, resolvedSessionOptions());
}

export { SESSION_COOKIE_NAME };
