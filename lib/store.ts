import { promises as fs } from "fs";
import path from "path";

export type Inquiry = {
  ticket: string;
  name: string;
  contact: string;
  callRequested: boolean;
  pkg: string;
  message: string;
  lang: string;
  mode: string;
  createdAt: string;
};

const FILE = process.env.INQUIRY_FILE || path.join("/tmp", "piworks-inquiries.jsonl");

function dayKey(d = new Date()): string {
  // KST day key
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul" }).format(d);
}

let memSeq = 0;

async function fileLines(): Promise<string[]> {
  try {
    const raw = await fs.readFile(FILE, "utf8");
    return raw.split("\n").filter(Boolean);
  } catch {
    return [];
  }
}

async function appendFile(record: Inquiry & { createdAtKst: string }): Promise<void> {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.appendFile(FILE, JSON.stringify(record) + "\n", "utf8");
}

async function supabaseInsert(record: Inquiry & { createdAtKst: string }): Promise<boolean> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return false;
  try {
    const r = await fetch(`${url.replace(/\/$/, "")}/rest/v1/piworks_inquiries`, {
      method: "POST",
      headers: {
        apikey: key,
        authorization: `Bearer ${key}`,
        "content-type": "application/json",
        prefer: "return=minimal",
      },
      body: JSON.stringify(record),
      cache: "no-store",
    });
    return r.ok;
  } catch {
    return false;
  }
}

async function supabaseTodayCount(): Promise<number | null> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  try {
    const r = await fetch(
      `${url.replace(/\/$/, "")}/rest/v1/piworks_inquiries?select=ticket&created_at_kst=eq.${dayKey()}`,
      {
        headers: { apikey: key, authorization: `Bearer ${key}` },
        cache: "no-store",
      },
    );
    if (!r.ok) return null;
    const rows = (await r.json()) as unknown[];
    return Array.isArray(rows) ? rows.length : null;
  } catch {
    return null;
  }
}

async function notifyWebhook(record: Inquiry): Promise<void> {
  const hook = process.env.INQUIRY_WEBHOOK_URL;
  if (!hook) return;
  try {
    await fetch(hook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ source: "piworks-studio", ...record }),
      cache: "no-store",
    });
  } catch {
    /* best effort */
  }
}

export function makeTicket(d = new Date()): string {
  const ymd = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul",
    year: "2-digit",
    month: "2-digit",
    day: "2-digit",
  })
    .format(d)
    .replace(/-/g, "");
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let tail = "";
  for (let i = 0; i < 4; i += 1) tail += alphabet[Math.floor(Math.random() * alphabet.length)];
  return `PW-${ymd}-${tail}`;
}

/** Stores the inquiry and returns today's queue position (1-based). */
export async function saveInquiry(
  input: Omit<Inquiry, "ticket" | "createdAt">,
): Promise<{ ticket: string; queue: number; stored: boolean }> {
  const now = new Date();
  const record = {
    ...input,
    ticket: makeTicket(now),
    createdAt: now.toISOString(),
    createdAtKst: dayKey(now),
  } as Inquiry & { createdAtKst: string };

  let queue: number;
  const sbCount = await supabaseTodayCount();
  if (sbCount !== null) {
    queue = sbCount + 1;
  } else {
    const lines = await fileLines();
    const today = dayKey(now);
    const count = lines.filter((l) => l.includes(`"createdAtKst":"${today}"`)).length;
    queue = count + 1;
  }
  if (queue < memSeq + 1) queue = memSeq + 1;
  memSeq = queue;

  let stored = await supabaseInsert(record);
  if (!stored) {
    try {
      await appendFile(record);
      stored = true;
    } catch {
      stored = false;
    }
  }

  // Never log the contact or message body to the platform log.
  console.log(
    JSON.stringify({
      at: record.createdAt,
      event: "inquiry",
      ticket: record.ticket,
      pkg: record.pkg,
      call: record.callRequested,
      queue,
      stored,
    }),
  );

  await notifyWebhook(record);
  return { ticket: record.ticket, queue, stored };
}
