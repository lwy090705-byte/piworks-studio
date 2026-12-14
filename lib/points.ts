import { promises as fs } from "fs";
import path from "path";
import { get, put } from "@vercel/blob";

/**
 * Pi-mode points. One record per Pi account (uid), kept server-side so a check-in
 * cannot be replayed by reloading the page.
 *
 * Storage: Vercel Blob (private) when the project has it, otherwise a JSON file in
 * the lambda's /tmp (fine for a single warm instance, and the UI degrades gracefully).
 */
export type PtsRecord = {
  uid: string;
  username: string;
  points: number;
  /** The one-off first-login bonus has been paid. */
  welcome: boolean;
  streak: number;
  /** KST day (YYYY-MM-DD) of the last check-in, or null. */
  lastCheckin: string | null;
  updatedAt: string;
};

export const WELCOME_POINTS = 30;
export const DAILY_POINTS = 10;
export const WEEK_POINTS = 30;

const FILE = process.env.POINTS_FILE || path.join("/tmp", "piworks-points.json");

function dayKey(d = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul" }).format(d);
}

function yesterdayKey(): string {
  return dayKey(new Date(Date.now() - 86_400_000));
}

function blobEnabled(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

function blobPath(uid: string): string {
  return `points/${uid}.json`;
}

async function readFileAll(): Promise<Record<string, PtsRecord>> {
  try {
    const raw = await fs.readFile(FILE, "utf8");
    const parsed = JSON.parse(raw) as Record<string, PtsRecord>;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

async function readRecord(uid: string): Promise<PtsRecord | null> {
  if (blobEnabled()) {
    try {
      const r = await get(blobPath(uid), { access: "private" });
      if (r?.statusCode === 200 && r.stream) {
        const rec = JSON.parse(await new Response(r.stream).text()) as PtsRecord;
        if (rec && typeof rec.points === "number") return rec;
      }
    } catch {
      /* fall through to the file copy */
    }
  }
  const all = await readFileAll();
  return all[uid] ?? null;
}

async function writeRecord(rec: PtsRecord): Promise<boolean> {
  if (blobEnabled()) {
    try {
      await put(blobPath(rec.uid), JSON.stringify(rec), {
        access: "private",
        contentType: "application/json",
        addRandomSuffix: false,
        allowOverwrite: true,
      });
      return true;
    } catch {
      /* fall through to the file copy */
    }
  }
  try {
    const all = await readFileAll();
    all[rec.uid] = rec;
    await fs.mkdir(path.dirname(FILE), { recursive: true });
    await fs.writeFile(FILE, JSON.stringify(all), "utf8");
    return true;
  } catch {
    return false;
  }
}

function fresh(uid: string, username: string, points: number, welcome: boolean): PtsRecord {
  return {
    uid,
    username,
    points,
    welcome,
    streak: 0,
    lastCheckin: null,
    updatedAt: new Date().toISOString(),
  };
}

export type PtsState = {
  points: number;
  streak: number;
  checkedToday: boolean;
  /** True only on the call that paid the first-login bonus, so the UI can toast once. */
  welcomeAwarded: boolean;
  stored: boolean;
};

/** Loads the account, creating it with the one-off welcome bonus on first sight. */
export async function loadOrCreate(uid: string, username: string): Promise<PtsState> {
  const existing = await readRecord(uid);
  if (!existing) {
    const rec = fresh(uid, username, WELCOME_POINTS, true);
    const stored = await writeRecord(rec);
    return { points: rec.points, streak: 0, checkedToday: false, welcomeAwarded: true, stored };
  }
  let rec = existing;
  if (username && rec.username !== username) {
    rec = { ...rec, username, updatedAt: new Date().toISOString() };
    await writeRecord(rec);
  }
  return {
    points: rec.points,
    streak: rec.streak,
    checkedToday: rec.lastCheckin === dayKey(),
    welcomeAwarded: false,
    stored: true,
  };
}

export type CheckinResult = PtsState & { awarded: number; bonus: number; already: boolean };

/** One check-in per KST day. The 7th (and every 7th) consecutive day pays a bonus. */
export async function checkIn(uid: string, username: string): Promise<CheckinResult> {
  const today = dayKey();
  const existing = await readRecord(uid);
  const rec = existing ?? fresh(uid, username, 0, true);

  if (rec.lastCheckin === today) {
    return {
      points: rec.points,
      streak: rec.streak,
      checkedToday: true,
      welcomeAwarded: false,
      stored: true,
      awarded: 0,
      bonus: 0,
      already: true,
    };
  }

  const streak = rec.lastCheckin === yesterdayKey() ? rec.streak + 1 : 1;
  const bonus = streak % 7 === 0 ? WEEK_POINTS : 0;
  const awarded = DAILY_POINTS + bonus;
  const next: PtsRecord = {
    ...rec,
    username: username || rec.username,
    points: rec.points + awarded,
    streak,
    lastCheckin: today,
    updatedAt: new Date().toISOString(),
  };
  const stored = await writeRecord(next);
  return {
    points: next.points,
    streak,
    checkedToday: true,
    welcomeAwarded: false,
    stored,
    awarded,
    bonus,
    already: false,
  };
}
