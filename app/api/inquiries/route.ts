import { NextResponse } from "next/server";
import { listInquiries, saveInquiry } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PKGS = new Set(["starter", "build", "full", "revision", "trial"]);
const LANGS = new Set(["ko", "en", "zh", "ja", "es", "fr", "de", "pt", "vi", "th", "id", "ru"]);

const hits = new Map<string, { n: number; at: number }>();

function limited(ip: string): boolean {
  const now = Date.now();
  const row = hits.get(ip);
  if (!row || now - row.at > 30 * 60 * 1000) {
    hits.set(ip, { n: 1, at: now });
    return false;
  }
  row.n += 1;
  return row.n > 8;
}

function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

function validContact(v: string): boolean {
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  const phone = /^[+()\d][\d\s()\-.]{6,}$/.test(v) && v.replace(/\D/g, "").length >= 7;
  // A Telegram / social handle is a legitimate way to reach a Pi visitor.
  const handle = /^@[A-Za-z0-9_.]{3,40}$/.test(v);
  const telegramLink = /^(https?:\/\/)?(t\.me|telegram\.me)\/[A-Za-z0-9_]{3,40}$/.test(v);
  return email || phone || handle || telegramLink;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  if (limited(ip)) {
    return NextResponse.json({ ok: false, code: "rate_limited" }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, code: "bad_json" }, { status: 400 });
  }

  // honeypot: bots fill a hidden field
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true, ticket: "PW-000000-0000", queue: 1, stored: false });
  }

  const name = clean(body.name, 80);
  const contact = clean(body.contact, 120);
  const message = clean(body.message, 2000);
  const pkg = typeof body.pkg === "string" && PKGS.has(body.pkg) ? body.pkg : "build";
  const lang = typeof body.lang === "string" && LANGS.has(body.lang) ? body.lang : "ko";
  const mode = body.mode === "pi" ? "pi" : "web";
  const callRequested = body.callRequested === true;
  const callTime = callRequested ? clean(body.callTime, 60) : "";

  if (name.length < 1 || message.length < 5) {
    return NextResponse.json({ ok: false, code: "required" }, { status: 400 });
  }
  if (!validContact(contact)) {
    return NextResponse.json({ ok: false, code: "contact" }, { status: 400 });
  }

  try {
    const result = await saveInquiry({ name, contact, message, pkg, lang, mode, callRequested, callTime });
    return NextResponse.json({ ok: true, ...result });
  } catch {
    return NextResponse.json({ ok: false, code: "store" }, { status: 500 });
  }
}

export async function GET(request: Request) {
  const token = process.env.INQUIRIES_ADMIN_TOKEN;
  if (!token || request.headers.get("x-admin-token") !== token) {
    return NextResponse.json({ ok: false, code: "forbidden" }, { status: 403 });
  }
  const rows = await listInquiries(30);
  return NextResponse.json({ ok: true, count: rows.length, rows });
}
