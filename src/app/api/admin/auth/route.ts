import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";

const COOKIE_NAME = "nearvo_admin_session";

function getSecret(): string {
  return process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD || "";
}

function signToken(expMs: number): string {
  const payload = String(expMs);
  const sig = crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("hex");
  return `${payload}.${sig}`;
}

function verifyToken(token: string | undefined): boolean {
  if (!token || !getSecret()) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expMs = Number(payload);
  if (!Number.isFinite(expMs) || expMs <= Date.now()) return false;

  const expected = crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("hex");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function GET(req: NextRequest) {
  const configured = Boolean(process.env.ADMIN_PASSWORD);
  const token = req.cookies.get(COOKIE_NAME)?.value;
  return NextResponse.json({
    passwordAuthConfigured: configured,
    authenticated: configured && verifyToken(token),
  });
}

export async function POST(req: NextRequest) {
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword) {
    return NextResponse.json(
      { ok: false, error: "ADMIN_PASSWORD env variable is not set on the server." },
      { status: 503 }
    );
  }

  try {
    const body = (await req.json()) as { password?: string };
    const provided = Buffer.from(body.password || "");
    const expected = Buffer.from(adminPassword);

    if (provided.length !== expected.length || !crypto.timingSafeEqual(provided, expected)) {
      return NextResponse.json(
        { ok: false, error: "Incorrect admin password." },
        { status: 401 }
      );
    }

    const expMs = Date.now() + 1000 * 60 * 60 * 12; // 12 hours
    const res = NextResponse.json({ ok: true });
    res.cookies.set(COOKIE_NAME, signToken(expMs), {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 12,
    });
    return res;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return res;
}
