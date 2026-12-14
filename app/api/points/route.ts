import { NextResponse } from "next/server";
import { checkIn, loadOrCreate } from "@/lib/points";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const UID = /^[A-Za-z0-9_-]{4,64}$/;
const USER = /^[A-Za-z0-9_.@-]{0,40}$/;

function uidOf(v: string | null): string {
  const uid = (v ?? "").trim();
  return UID.test(uid) ? uid : "";
}

function userOf(v: string | null): string {
  const u = (v ?? "").trim();
  return USER.test(u) ? u : "";
}

/** Opens (or creates) the account and returns its current points. */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const uid = uidOf(url.searchParams.get("uid"));
  if (!uid) return NextResponse.json({ ok: false, code: "bad_uid" }, { status: 400 });
  const user = userOf(url.searchParams.get("user"));
  try {
    const state = await loadOrCreate(uid, user);
    return NextResponse.json({ ok: true, ...state }, { headers: { "cache-control": "no-store" } });
  } catch {
    return NextResponse.json({ ok: false, code: "store" }, { status: 500 });
  }
}

/** Today's attendance check-in. Repeating it on the same day pays nothing. */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, code: "bad_json" }, { status: 400 });
  }
  if (body.action !== "checkin") {
    return NextResponse.json({ ok: false, code: "bad_action" }, { status: 400 });
  }
  const uid = uidOf(typeof body.uid === "string" ? body.uid : null);
  if (!uid) return NextResponse.json({ ok: false, code: "bad_uid" }, { status: 400 });
  const user = userOf(typeof body.user === "string" ? body.user : null);
  try {
    const state = await checkIn(uid, user);
    return NextResponse.json({ ok: true, ...state }, { headers: { "cache-control": "no-store" } });
  } catch {
    return NextResponse.json({ ok: false, code: "store" }, { status: 500 });
  }
}
