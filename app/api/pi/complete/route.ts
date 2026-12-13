import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PI_API = "https://api.minepi.com/v2";

function key(): string | undefined {
  return process.env.PI_API_KEY?.trim() || undefined;
}

export async function POST(request: Request) {
  const apiKey = key();
  let paymentId = "";
  let txid = "";
  try {
    const body = (await request.json()) as { paymentId?: string; txid?: string };
    paymentId = typeof body.paymentId === "string" ? body.paymentId : "";
    txid = typeof body.txid === "string" ? body.txid : "";
  } catch {
    return NextResponse.json({ ok: false, code: "bad_json" }, { status: 400 });
  }
  if (!paymentId || !txid) {
    return NextResponse.json({ ok: false, code: "missing_payment" }, { status: 400 });
  }

  if (!apiKey) {
    return NextResponse.json(
      { ok: false, code: "pi_not_configured", message: "Pi payment is not configured yet." },
      { status: 503 },
    );
  }

  try {
    const r = await fetch(`${PI_API}/payments/${encodeURIComponent(paymentId)}/complete`, {
      method: "POST",
      headers: { authorization: `Key ${apiKey}`, "content-type": "application/json" },
      body: JSON.stringify({ txid }),
      cache: "no-store",
    });
    if (!r.ok) {
      const text = await r.text();
      return NextResponse.json(
        { ok: false, code: "pi_reject", status: r.status, detail: text.slice(0, 300) },
        { status: 502 },
      );
    }
    return NextResponse.json({ ok: true, paymentId, txid });
  } catch {
    return NextResponse.json({ ok: false, code: "pi_unreachable" }, { status: 502 });
  }
}
