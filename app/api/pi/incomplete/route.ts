import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PI_API = "https://api.minepi.com/v2";

function key(): string | undefined {
  return process.env.PI_API_KEY?.trim() || undefined;
}

/** Resolves an unfinished payment: fetches it and completes it when a txid exists. */
export async function POST(request: Request) {
  const apiKey = key();
  let paymentId = "";
  try {
    const body = (await request.json()) as { paymentId?: string };
    paymentId = typeof body.paymentId === "string" ? body.paymentId : "";
  } catch {
    return NextResponse.json({ ok: false, code: "bad_json" }, { status: 400 });
  }
  if (!paymentId) return NextResponse.json({ ok: false, code: "missing_payment" }, { status: 400 });
  if (!apiKey) {
    return NextResponse.json({ ok: false, code: "pi_not_configured" }, { status: 503 });
  }

  try {
    const g = await fetch(`${PI_API}/payments/${encodeURIComponent(paymentId)}`, {
      headers: { authorization: `Key ${apiKey}` },
      cache: "no-store",
    });
    if (!g.ok) {
      return NextResponse.json({ ok: false, code: "pi_get_failed", status: g.status }, { status: 502 });
    }
    const payment = (await g.json()) as {
      transaction?: { txid?: string };
      status?: { developer_completed_payment?: boolean; cancelled?: boolean };
    };
    const txid = payment.transaction?.txid;
    if (!txid) {
      return NextResponse.json({ ok: true, completed: false, status: payment.status ?? null });
    }
    if (payment.status?.developer_completed_payment) {
      return NextResponse.json({ ok: true, completed: true, already: true, txid });
    }
    const c = await fetch(`${PI_API}/payments/${encodeURIComponent(paymentId)}/complete`, {
      method: "POST",
      headers: { authorization: `Key ${apiKey}`, "content-type": "application/json" },
      body: JSON.stringify({ txid }),
      cache: "no-store",
    });
    return NextResponse.json({ ok: c.ok, completed: c.ok, txid }, { status: c.ok ? 200 : 502 });
  } catch {
    return NextResponse.json({ ok: false, code: "pi_unreachable" }, { status: 502 });
  }
}
