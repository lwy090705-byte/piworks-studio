import { promises as fs } from "fs";
import path from "path";
import { get, list, put } from "@vercel/blob";

export type Inquiry = {
  ticket: string;
  name: string;
  contact: string;
  callRequested: boolean;
  /** The window the visitor picked for a phone call ("" when none). */
  callTime: string;
  pkg: string;
  message: string;
  lang: string;
  mode: string;
  createdAt: string;
};

type StoredRecord = Inquiry & { createdAtKst: string };

const FILE = process.env.INQUIRY_FILE || path.join("/tmp", "appworks-inquiries.jsonl");

function dayKey(d = new Date()): string {
  // KST day key (YYYY-MM-DD)
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul" }).format(d);
}

let memSeq = 0;

function blobEnabled(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

async function fileLines(): Promise<string[]> {
  try {
    const raw = await fs.readFile(FILE, "utf8");
    return raw.split("\n").filter(Boolean);
  } catch {
    return [];
  }
}

async function appendFile(record: StoredRecord): Promise<void> {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.appendFile(FILE, JSON.stringify(record) + "\n", "utf8");
}

async function blobCount(day: string): Promise<number | null> {
  try {
    const { blobs } = await list({ prefix: `inquiries/${day}/`, limit: 1000 });
    return blobs.length;
  } catch {
    return null;
  }
}

async function blobSave(record: StoredRecord): Promise<boolean> {
  try {
    await put(`inquiries/${record.createdAtKst}/${record.ticket}.json`, JSON.stringify(record), {
      access: "private",
      contentType: "application/json",
      addRandomSuffix: false,
    });
    return true;
  } catch {
    return false;
  }
}

async function supabaseInsert(record: StoredRecord): Promise<boolean> {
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

async function supabaseTodayCount(day: string): Promise<number | null> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  try {
    const r = await fetch(
      `${url.replace(/\/$/, "")}/rest/v1/piworks_inquiries?select=ticket&created_at_kst=eq.${day}`,
      { headers: { apikey: key, authorization: `Bearer ${key}` }, cache: "no-store" },
    );
    if (!r.ok) return null;
    const rows = (await r.json()) as unknown[];
    return Array.isArray(rows) ? rows.length : null;
  } catch {
    return null;
  }
}

async function notifyWebhook(record: StoredRecord): Promise<void> {
  const hook = process.env.INQUIRY_WEBHOOK_URL;
  if (!hook) return;
  try {
    await fetch(hook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ source: "appworks-studio", ...record }),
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
  const record: StoredRecord = {
    ...input,
    ticket: makeTicket(now),
    createdAt: now.toISOString(),
    createdAtKst: dayKey(now),
  };

  let queue: number;
  const sbCount = await supabaseTodayCount(record.createdAtKst);
  const bl = blobEnabled() ? await blobCount(record.createdAtKst) : null;
  if (sbCount !== null) {
    queue = sbCount + 1;
  } else if (bl !== null) {
    queue = bl + 1;
  } else {
    const lines = await fileLines();
    const count = lines.filter((l) => l.includes(`"createdAtKst":"${record.createdAtKst}"`)).length;
    queue = count + 1;
  }
  if (queue < memSeq + 1) queue = memSeq + 1;
  memSeq = queue;

  let stored = false;
  if (blobEnabled()) stored = await blobSave(record);
  if (!stored) stored = await supabaseInsert(record);
  if (!stored) {
    try {
      await appendFile(record);
      stored = true;
    } catch {
      stored = false;
    }
  }

  // The platform log deliberately carries no contact or message text.
  console.log(
    JSON.stringify({
      at: record.createdAt,
      event: "inquiry",
      ticket: record.ticket,
      pkg: record.pkg,
      call: record.callRequested,
      queue,
      stored,
      store: blobEnabled() ? "blob" : stored ? "file" : "none",
    }),
  );

  await notifyWebhook(record);
  return { ticket: record.ticket, queue, stored };
}

/** Newest stored inquiries (admin only). */
export async function listInquiries(limit = 30): Promise<Record<string, unknown>[]> {
  if (blobEnabled()) {
    try {
      const { blobs } = await list({ prefix: "inquiries/", limit: 100 });
      const newest = blobs
        .slice()
        .sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime())
        .slice(0, limit);
      const rows: Record<string, unknown>[] = [];
      for (const b of newest) {
        const r = await get(b.pathname, { access: "private" });
        if (r?.statusCode === 200 && r.stream) {
          try {
            rows.push(JSON.parse(await new Response(r.stream).text()) as Record<string, unknown>);
          } catch {
            /* skip broken record */
          }
        }
      }
      return rows;
    } catch {
      return [];
    }
  }
  try {
    const raw = await fs.readFile(FILE, "utf8");
    return raw
      .split("\n")
      .filter(Boolean)
      .slice(-limit)
      .reverse()
      .map((line) => JSON.parse(line) as Record<string, unknown>);
  } catch {
    return [];
  }
}
