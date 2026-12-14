import { NextResponse } from "next/server";
import nodemailer, { type Transporter } from "nodemailer";
import { listInquiries, saveInquiry } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PKGS = new Set(["starter", "build", "full", "revision", "trial"]);
const LANGS = new Set([
  "ko",
  "en",
  "zh",
  "ja",
  "es",
  "fr",
  "de",
  "pt",
  "vi",
  "th",
  "id",
  "ru",
  "tl",
  "tr",
  "ar",
  "bn",
  "hi",
]);

/** Where a new inquiry is announced. The visitor never writes here. */
const NOTIFY_TO = "lwy090705@gmail.com";
const GMAIL_USER = "lwy090705@gmail.com";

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

/* ---------------------------- mail notification ---------------------------- */

let transporter: Transporter | null = null;

/** A reused SMTP connection; undefined when the deployment has no app password. */
function mailer(): Transporter | null {
  const raw = process.env.GMAIL_APP_PASSWORD_PIWORKS;
  if (!raw) return null;
  if (transporter) return transporter;
  transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user: GMAIL_USER, pass: raw.replace(/\s+/g, "") },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
  });
  return transporter;
}

function esc(v: string): string {
  return v
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

type MailInput = {
  ticket: string;
  name: string;
  contact: string;
  pkg: string;
  callRequested: boolean;
  callTime: string;
  piUser: string;
  message: string;
  lang: string;
  mode: string;
  createdAt: string;
};

function kstStamp(iso: string): string {
  try {
    return new Intl.DateTimeFormat("ko-KR", {
      timeZone: "Asia/Seoul",
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

/** Emails one inquiry to the studio inbox. Never throws; says whether it went out. */
async function notifyByMail(row: MailInput): Promise<boolean> {
  const t = mailer();
  if (!t) return false;
  try {
    const trial = row.pkg === "trial";
    const subject = trial
      ? `[PIWORKS 1π 시안 신청] ${row.name} · ${row.ticket}`
      : `[PIWORKS / APPWORKS 접수] ${row.pkg} · ${row.name}`;
    const callLine = row.callRequested ? `예, ${row.callTime || "(시간 미지정)"}` : "아니오";
    const rows: [string, string][] = [
      ["접수번호 (id)", row.ticket],
      ["이름 (name)", row.name],
      ["연락처 (contact)", row.contact],
      ["패키지 (pkg)", row.pkg],
      ["전화 상담 (call)", callLine],
      ["통화 희망 시간 (callTime)", row.callTime || "-"],
      ["Pi 사용자 (piUser)", row.piUser || "-"],
      ["모드 (mode)", row.mode === "pi" ? "Pi 앱 모드" : "웹 모드"],
      ["언어 (lang)", row.lang],
      ["접수 시각 (createdAt)", `${kstStamp(row.createdAt)} (${row.createdAt})`],
    ];

    const text = [
      `새 상담 접수가 도착했습니다.`,
      ``,
      `[내용 (message)]`,
      row.message,
      ``,
      `[접수 정보]`,
      ...rows.map(([k, v]) => `${k}: ${v}`),
      ``,
      `— PIWORKS STUDIO · APPWORKS STUDIO 자동 알림`,
    ].join("\n");

    const html = `<!doctype html><html><body style="margin:0;padding:24px;background:#0b0b12;font-family:-apple-system,'Segoe UI',Roboto,sans-serif;color:#f4f1ea">
<div style="max-width:640px;margin:0 auto;background:#14141f;border:1px solid #2c2c3d;border-radius:14px;overflow:hidden">
<div style="padding:18px 22px;background:linear-gradient(135deg,#2a1f4d,#14141f)">
<div style="font-size:13px;letter-spacing:.14em;color:#c8b273;text-transform:uppercase">${
      trial ? "PIWORKS 1π 시안 신청" : "PIWORKS · APPWORKS"
    }</div>
<div style="font-size:20px;font-weight:700;margin-top:6px">${esc(row.name)} 님의 상담 접수</div>
<div style="font-size:13px;color:#9a9ab0;margin-top:4px">${esc(row.ticket)} · ${esc(kstStamp(row.createdAt))}</div>
</div>
<div style="padding:20px 22px">
<div style="font-size:12px;letter-spacing:.1em;color:#8f8fa8;text-transform:uppercase;margin-bottom:8px">문의 내용</div>
<div style="white-space:pre-wrap;line-height:1.65;font-size:15px;background:#0f0f18;border:1px solid #2c2c3d;border-radius:10px;padding:14px">${esc(
      row.message,
    )}</div>
<table style="width:100%;border-collapse:collapse;margin-top:18px;font-size:14px">
${rows
  .map(
    ([k, v]) =>
      `<tr><td style="padding:8px 0;border-bottom:1px solid #23233a;color:#8f8fa8;width:44%;vertical-align:top">${esc(
        k,
      )}</td><td style="padding:8px 0;border-bottom:1px solid #23233a;color:#f4f1ea">${esc(v)}</td></tr>`,
  )
  .join("")}
</table>
<p style="margin:18px 0 0;font-size:13px;color:#6f6f88">이 메일은 접수 즉시 자동 발송됩니다. 답장하면 손님 연락처로 바로 전달됩니다(이메일로 남긴 경우).</p>
</div></div></body></html>`;

    const replyTo = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(row.contact) ? row.contact : undefined;
    const info = await t.sendMail({
      from: `"PIWORKS STUDIO" <${GMAIL_USER}>`,
      to: NOTIFY_TO,
      replyTo,
      subject,
      text,
      html,
    });
    console.log(JSON.stringify({ event: "inquiry_mail", ticket: row.ticket, ok: true, id: info.messageId }));
    return true;
  } catch (err) {
    // Storage already succeeded; a mail hiccup must not lose the inquiry.
    console.log(
      JSON.stringify({
        event: "inquiry_mail",
        ticket: row.ticket,
        ok: false,
        error: err instanceof Error ? err.name : "unknown",
      }),
    );
    return false;
  }
}

/* --------------------------------- handler -------------------------------- */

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
  // The Pi handle is optional: it is only there when a Pi visitor is signed in.
  const piUser = clean(body.piUser, 40);

  if (name.length < 1 || message.length < 5) {
    return NextResponse.json({ ok: false, code: "required" }, { status: 400 });
  }
  if (!validContact(contact)) {
    return NextResponse.json({ ok: false, code: "contact" }, { status: 400 });
  }

  let result: { ticket: string; queue: number; stored: boolean };
  try {
    result = await saveInquiry({ name, contact, message, pkg, lang, mode, callRequested, callTime });
  } catch {
    return NextResponse.json({ ok: false, code: "store" }, { status: 500 });
  }

  const emailed = await notifyByMail({
    ticket: result.ticket,
    name,
    contact,
    pkg,
    callRequested,
    callTime,
    piUser,
    message,
    lang,
    mode,
    createdAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true, ...result, emailed });
}

export async function GET(request: Request) {
  const token = process.env.INQUIRIES_ADMIN_TOKEN;
  if (!token || request.headers.get("x-admin-token") !== token) {
    return NextResponse.json({ ok: false, code: "forbidden" }, { status: 403 });
  }
  const rows = await listInquiries(30);
  return NextResponse.json({ ok: true, count: rows.length, rows });
}
