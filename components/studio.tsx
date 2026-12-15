"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import QuoteCalculator from "@/components/quote";
import TabBar from "@/components/tab-bar";
import TrialModal, { type PiUser } from "@/components/trial";
import { brandOf, kmongHref, KMONG } from "@/lib/brand";
import { forMode, getDict, LANGS } from "@/lib/i18n";
import type { Dict } from "@/lib/i18n/types";
import { KRW, PI, PKG_KEYS, krwPrice, piPrice, type PkgKey } from "@/lib/prices";

declare global {
  interface Window {
    Pi?: {
      init: (opts: { version: string; sandbox?: boolean }) => void;
      /** `username` must be in the scope list, or `user.username` comes back empty. */
      authenticate: (
        scope: string[],
        onIncomplete: (p: { identifier: string }) => void,
      ) => Promise<{ user?: { uid?: string; username?: string } }>;
      createPayment: (
        data: { amount: number; memo: string; metadata: Record<string, unknown> },
        callbacks: Record<string, (...args: string[]) => void>,
      ) => void;
    };
    /** Pi.init may run only once per page; remember that it already did. */
    __piInitDone?: boolean;
  }
}

/**
 * The Pi bridge answers in both places: at the top (Pi Browser) and inside PiNet's frame, where
 * `Pi.authenticate` works normally. Only `Pi.createPayment` needs the top window, so the payment
 * call alone escapes first (see `lib/iframe-escape.ts`).
 */
function initPi(): boolean {
  if (typeof window === "undefined" || !window.Pi) return false;
  if (window.__piInitDone) return true;
  try {
    window.Pi.init({ version: "2.0", sandbox: false });
  } catch {
    /* already initialised elsewhere */
  }
  window.__piInitDone = true;
  return true;
}

/** Waits for the SDK script when the click lands before it finished loading, then inits it. */
async function ensurePi(timeoutMs = 4000): Promise<boolean> {
  if (typeof window === "undefined") return false;
  const started = Date.now();
  while (!window.Pi && Date.now() - started < timeoutMs) {
    await new Promise((r) => window.setTimeout(r, 120));
  }
  return initPi();
}

/** The real message from a rejected Pi call, so a failure is never guessed at. */
function errText(e: unknown): string {
  if (!e) return "";
  if (typeof e === "string") return e.trim();
  if (typeof e === "object") {
    const m = (e as { message?: unknown }).message;
    if (typeof m === "string" && m.trim()) return m.trim();
    try {
      const s = JSON.stringify(e);
      return s && s !== "{}" ? s : "";
    } catch {
      return "";
    }
  }
  return String(e);
}

/**
 * The bridge can also stay silent forever when there is no host to answer (a plain browser,
 * a half-loaded SDK). A silent spinner tells the visitor nothing, so the call gets a deadline.
 */
const PI_NO_ANSWER = "pi_no_answer";
function withPiDeadline<T>(p: Promise<T>, ms: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const id = window.setTimeout(() => reject(new Error(PI_NO_ANSWER)), ms);
    p.then(
      (v) => {
        window.clearTimeout(id);
        resolve(v);
      },
      (e) => {
        window.clearTimeout(id);
        reject(e);
      },
    );
  });
}

type Shot = {
  /** Thumbnail of the Pi build (Pi Browser / ?mode=pi). */
  imgPi: string;
  /** Thumbnail of the store-facing build, with no Pi mark on screen. */
  imgWeb: string;
  /** Where a Pi Browser visitor tries the app. */
  hrefPi: string;
  /** Where a web / Play Store visitor tries the app. */
  hrefWeb: string;
};

const SHOTS: Shot[] = [
  {
    imgPi: "/shots/tarot_full.png",
    imgWeb: "/shots/tarot_web.png",
    hrefPi: "https://www.destiny-tarot.kr",
    hrefWeb: "https://destiny-tarot-playstore.vercel.app",
  },
  {
    imgPi: "/shots/ham_full.png",
    imgWeb: "/shots/ham_full.png",
    hrefPi: "https://www.hamspang.com",
    hrefWeb: "https://www.hamspang.com",
  },
  {
    imgPi: "/shots/robot_full.png",
    imgWeb: "/shots/robot_full.png",
    hrefPi: "https://global-robot-hub-pi.vercel.app",
    hrefWeb: "https://global-robot-app.vercel.app",
  },
  {
    imgPi: "/shots/travel_lux.jpg",
    imgWeb: "/shots/travel_web.png",
    hrefPi: "https://world-travel-pi.vercel.app",
    hrefWeb: "https://world-travel-pi.vercel.app",
  },
];

const ICONS: Record<string, React.ReactNode> = {
  down: <path d="M6 9l6 6 6-6" />,
  arrow: <path d="M5 12h13M12.5 5.5 19 12l-6.5 6.5" />,
  ext: (
    <>
      <path d="M13.5 4.5h6v6" />
      <path d="M19.5 4.5 10 14" />
      <path d="M18 14.5v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1h4" />
    </>
  ),
  check: <path d="M4.5 12.5 9.5 17.5 19.5 6.5" />,
  spark: <path d="M12 3l2 5.5 5.5 2-5.5 2L12 18l-2-5.5L4.5 10.5 10 8.5Z" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5.2l3.4 2" />
    </>
  ),
  queue: (
    <>
      <path d="M8.5 6.5h12M8.5 12h12M8.5 17.5h12" />
      <circle cx="3.9" cy="6.5" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="3.9" cy="12" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="3.9" cy="17.5" r="1.3" fill="currentColor" stroke="none" />
    </>
  ),
  phone: (
    <path d="M6.5 3.4h2.2l1.6 4-2 1.4a12 12 0 0 0 6.9 6.9l1.4-2 4 1.6v2.2a2 2 0 0 1-2.2 2A16.6 16.6 0 0 1 4.5 5.6a2 2 0 0 1 2-2.2Z" />
  ),
  user: (
    <>
      <circle cx="12" cy="8.2" r="3.7" />
      <path d="M4.8 20.2a7.2 7.2 0 0 1 14.4 0" />
    </>
  ),
  mail: (
    <>
      <rect x="2.8" y="5" width="18.4" height="14" rx="2.4" />
      <path d="m3.6 6.6 8.4 6 8.4-6" />
    </>
  ),
  edit: <path d="M15.6 4.4a2.1 2.1 0 0 1 3 3L8.2 17.8l-4 1 1-4Z" />,
  send: (
    <>
      <path d="M21 3.6 10.6 13.9" />
      <path d="M21 3.6 14.4 21l-3.8-7.1L3.6 10Z" />
    </>
  ),
  shield: (
    <>
      <path d="M12 2.8 20 5.6v6.1c0 4.6-3.3 8.2-8 9.5-4.7-1.3-8-4.9-8-9.5V5.6Z" />
      <path d="M8.6 11.9l2.4 2.4 4.4-4.6" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9.1" />
      <path d="M2.9 12h18.2" />
      <path d="M12 2.9a14 14 0 0 1 3.6 9.1 14 14 0 0 1-3.6 9.1 14 14 0 0 1-3.6-9.1A14 14 0 0 1 12 2.9Z" />
    </>
  ),
  layers: (
    <>
      <path d="M12 3.2 21 8l-9 4.8L3 8Z" />
      <path d="m3.4 12.6 8.6 4.6 8.6-4.6" />
      <path d="m3.4 16.8 8.6 4.6 8.6-4.6" />
    </>
  ),
  doc: (
    <>
      <path d="M6 2.8h7.4L19 8.4v12.8H6Z" />
      <path d="M13.2 3v5.6H19" />
      <path d="M9 12.6h6M9 16.4h4.4" />
    </>
  ),
  card: (
    <>
      <rect x="2.8" y="5" width="18.4" height="14" rx="2.6" />
      <path d="M2.8 10h18.4" />
      <path d="M6.4 14.4h3.2" />
    </>
  ),
  lock: (
    <>
      <rect x="4.5" y="10.2" width="15" height="10.6" rx="2.4" />
      <path d="M8 10.2V7.6a4 4 0 0 1 8 0v2.6" />
    </>
  ),
  star: <path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.6 9.7l5.8-.8Z" />,
  bell: (
    <>
      <path d="M12 3.2a5.7 5.7 0 0 1 5.7 5.7v3.2l1.7 2.8H4.6l1.7-2.8V8.9A5.7 5.7 0 0 1 12 3.2Z" />
      <path d="M9.6 18.2a2.4 2.4 0 0 0 4.8 0" />
    </>
  ),
  gem: (
    <>
      <path d="M6.4 3.6h11.2L21 9l-9 11.4L3 9Z" />
      <path d="M3 9h18M9.4 9 12 20.4 14.6 9M6.4 3.6 9.4 9M17.6 3.6 14.6 9" />
    </>
  ),
  trophy: (
    <>
      <path d="M8 3.8h8v5.4a4 4 0 0 1-8 0Z" />
      <path d="M8 5.4H4.6v1.9A3.4 3.4 0 0 0 8 10.7M16 5.4h3.4v1.9a3.4 3.4 0 0 1-3.4 3.4" />
      <path d="M12 13.2v3.6M8.6 20.2h6.8M9.8 16.8h4.4Z" />
    </>
  ),
  calc: (
    <>
      <rect x="4.6" y="3.2" width="14.8" height="17.6" rx="2.8" />
      <path d="M8.2 7.6h7.6" />
      <path d="M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16.2h.01M12 16.2h.01M15.5 16.2h.01" />
    </>
  ),
  crown: (
    <>
      <path d="M3.2 8.4 7.4 12l4.6-6.4 4.6 6.4 4.2-3.6-1.7 9.8H4.9Z" />
      <path d="M5.4 20.4h13.2" />
    </>
  ),
};

function Icon({ name, size = 14 }: { name: string; size?: number }) {
  return (
    <svg
      className="sv"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {ICONS[name]}
    </svg>
  );
}

function Price({
  amount,
  pi,
  open = true,
  dict,
  piMode,
}: {
  amount: number;
  /** Fixed π price for Pi mode — never converted at the live rate. */
  pi: number;
  open?: boolean;
  dict: Dict;
  piMode: boolean;
}) {
  if (piMode) {
    return <div className="price-pi">{piPrice(pi, open)}</div>;
  }
  // Web mode: fiat only — no π reference at all.
  return (
    <div className="price-row">
      <span className="price-main">{krwPrice(amount, dict.code, open)}</span>
    </div>
  );
}

type Done = { ticket: string; queue: number; call: boolean; callTime: string };

/** The Pi account kept on this device between visits. */
const PI_USER_KEY = "piworks-pi-user";

export default function Studio({
  initialLang,
  initialPiMode,
  initialModeParam,
  piConfigured,
}: {
  initialLang: string;
  initialPiMode: boolean;
  initialModeParam: string;
  piConfigured: boolean;
}) {
  const [lang, setLang] = useState(initialLang);
  const [piMode, setPiMode] = useState(initialPiMode);

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [callWanted, setCallWanted] = useState(false);
  const [callTime, setCallTime] = useState("");
  const [callTimeFree, setCallTimeFree] = useState("");
  const [pkg, setPkg] = useState<PkgKey | "revision">("build");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [done, setDone] = useState<Done | null>(null);

  const [piUser, setPiUser] = useState<PiUser | null>(null);
  const [pts, setPts] = useState<{ points: number; streak: number; checkedToday: boolean } | null>(null);
  const [checking, setChecking] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [trialOpen, setTrialOpen] = useState(false);
  const [quoteFlash, setQuoteFlash] = useState(false);

  // Which boxes are missing, so the visitor is told exactly what to fill and where.
  const [bad, setBad] = useState<{ name?: string; contact?: string; message?: string }>({});
  const nameRef = useRef<HTMLInputElement>(null);
  const contactRef = useRef<HTMLInputElement>(null);
  const msgRef = useRef<HTMLTextAreaElement>(null);

  const base = getDict(lang);
  const dict = useMemo(() => forMode(base, piMode), [base, piMode]);
  const brand = brandOf(piMode);

  useEffect(() => {
    document.documentElement.lang = dict.code;
  }, [dict.code]);

  // Restore the Pi account (and its points) after a reload, in Pi mode only.
  useEffect(() => {
    if (!piMode) return;
    let alive = true;
    try {
      const raw = localStorage.getItem(PI_USER_KEY);
      if (!raw) return;
      const u = JSON.parse(raw) as PiUser;
      if (!u?.uid || !u?.username) return;
      setPiUser(u);
      setName((n) => n || `@${u.username}`);
      fetch(`/api/points?uid=${encodeURIComponent(u.uid)}&user=${encodeURIComponent(u.username)}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => {
          if (!alive || !d?.ok || typeof d.points !== "number") return;
          setPts({ points: d.points, streak: d.streak ?? 0, checkedToday: Boolean(d.checkedToday) });
        })
        .catch(() => {});
    } catch {
      /* noop */
    }
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [piMode]);

  // Points / attendance notices fade out on their own.
  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 3400);
    return () => window.clearTimeout(id);
  }, [toast]);

  // Pi SDK is loaded only where a Pi payment can happen (Pi Browser / ?mode=pi).
  useEffect(() => {
    if (!piMode) return;
    if (initPi()) return;
    const existing = document.getElementById("pi-sdk") as HTMLScriptElement | null;
    const script = existing ?? document.createElement("script");
    script.id = "pi-sdk";
    script.src = "https://sdk.minepi.com/pi-sdk.js";
    script.async = true;
    script.onload = () => {
      initPi();
    };
    if (!existing) document.head.appendChild(script);
  }, [piMode]);

  // Boot auto-login: a Pi visitor (Pi Browser, or PiNet's frame) should land already signed in,
  // the same as if `π 로그인` had been pressed before the visit. Once per page load, never a
  // reload, and a failure just leaves the button ready with no error toast.
  const autoLoginStarted = useRef(false);
  useEffect(() => {
    if (!piMode || autoLoginStarted.current) return;
    let alive = true;
    void (async () => {
      const sdk = await ensurePi(8000);
      if (!alive || autoLoginStarted.current) return;
      if (!sdk) return; // no Pi SDK on this page: `π 로그인` stays the way in
      autoLoginStarted.current = true;
      await piLogin({ silent: true });
    })();
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [piMode]);

  function changeLang(code: string) {
    setLang(code);
    try {
      localStorage.setItem("piworks-lang", code);
      const url = new URL(window.location.href);
      url.searchParams.set("lang", code);
      window.history.replaceState(null, "", url.toString());
    } catch {
      /* noop */
    }
  }

  function completeIncomplete(p: { identifier: string }) {
    fetch("/api/pi/incomplete", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ paymentId: p.identifier }),
    }).catch(() => {});
  }

  /** Remembers the Pi account on this device, so a reload keeps the visitor signed in. */
  function rememberUser(u: PiUser) {
    setPiUser(u);
    setBad((b) => ({ ...b, name: undefined }));
    setName((n) => n || `@${u.username}`);
    try {
      localStorage.setItem(PI_USER_KEY, JSON.stringify(u));
    } catch {
      /* noop */
    }
  }

  async function loadPoints(u: PiUser, silent = false) {
    try {
      const r = await fetch(
        `/api/points?uid=${encodeURIComponent(u.uid)}&user=${encodeURIComponent(u.username)}`,
      );
      if (!r.ok) throw new Error("points");
      const d = (await r.json()) as {
        ok?: boolean;
        points?: number;
        streak?: number;
        checkedToday?: boolean;
        welcomeAwarded?: boolean;
      };
      if (!d.ok || typeof d.points !== "number") throw new Error("points");
      setPts({ points: d.points, streak: d.streak ?? 0, checkedToday: Boolean(d.checkedToday) });
      if (d.welcomeAwarded && !silent) setToast(dict.pts.welcome);
    } catch {
      setPts(null);
      if (!silent) setToast(dict.pts.loadFail);
    }
  }

  /**
   * `window.Pi.authenticate` → remember the account → load its points.
   *
   * This runs **in place**: `Pi.authenticate` also answers inside PiNet's frame, so a sign-in
   * must never reload the page (only `Pi.createPayment` needs the top window). `silent` is the
   * boot auto-login: no error toast, so a plain browser visitor is not scolded on arrival.
   */
  async function piLogin(opts: { silent?: boolean } = {}): Promise<PiUser | null> {
    const silent = Boolean(opts.silent);
    if (!(await ensurePi(silent ? 8000 : 4000))) {
      if (!silent) setToast(dict.pi.loginNote);
      return null;
    }
    try {
      // `username` is required for `auth.user.username`; `payments` for the 1 π flow.
      const auth = await withPiDeadline(
        window.Pi!.authenticate(["username", "payments"], completeIncomplete),
        20000,
      );
      const username = auth?.user?.username || "";
      const uid = auth?.user?.uid || "";
      if (!uid || !username) {
        if (!silent) setToast(dict.pi.loginNote);
        return null;
      }
      const u = { uid, username };
      rememberUser(u);
      await loadPoints(u, silent);
      return u;
    } catch (e) {
      // On boot, say nothing: the `π 로그인` button is the visible way in.
      if (silent) return null;
      // Otherwise say what the Pi SDK actually answered instead of guessing "Pi Browser only".
      if (errText(e) === PI_NO_ANSWER) {
        setToast(dict.pi.sdkTimeout);
        return null;
      }
      const detail = errText(e).slice(0, 120);
      setToast(detail ? `${dict.pi.sdkError} · ${detail}` : dict.pi.loginNote);
      return null;
    }
  }

  /** Today's attendance: +10P, with +30P on every 7th consecutive day. */
  async function checkAttendance() {
    let user = piUser;
    if (!user) user = await piLogin();
    if (!user) return;
    if (pts?.checkedToday) {
      setToast(dict.pts.already);
      return;
    }
    setChecking(true);
    try {
      const r = await fetch("/api/points", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ uid: user.uid, user: user.username, action: "checkin" }),
      });
      const d = (await r.json().catch(() => ({}))) as {
        ok?: boolean;
        points?: number;
        streak?: number;
        checkedToday?: boolean;
        awarded?: number;
        bonus?: number;
        already?: boolean;
      };
      if (!r.ok || !d.ok || typeof d.points !== "number") throw new Error("points");
      setPts({ points: d.points, streak: d.streak ?? 0, checkedToday: Boolean(d.checkedToday) });
      setToast(d.already ? dict.pts.already : d.bonus ? dict.pts.gotWeek : dict.pts.gotCheckin);
    } catch {
      setToast(dict.pts.saveFail);
    } finally {
      setChecking(false);
    }
  }

  /** Points at the exact box that is missing instead of one vague warning. */
  function focusField(key: "name" | "contact" | "message") {
    const el =
      key === "name" ? nameRef.current : key === "contact" ? contactRef.current : msgRef.current;
    el?.focus({ preventScroll: false });
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function validateInquiry(): boolean {
    const next: { name?: string; contact?: string; message?: string } = {};
    if (!name.trim()) next.name = dict.form.errName;
    if (!contact.trim()) {
      next.contact = dict.form.errContactEmpty;
    } else {
      const v = contact.trim();
      const looksEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
      const looksPhone = v.replace(/\D/g, "").length >= 7;
      const looksHandle = /^@[A-Za-z0-9_.]{3,40}$/.test(v);
      const looksLink = /^(https?:\/\/)?(t\.me|telegram\.me)\/[A-Za-z0-9_]{3,40}$/.test(v);
      if (!looksEmail && !looksPhone && !looksHandle && !looksLink) next.contact = dict.form.errContact;
    }
    if (message.trim().length < 5) next.message = dict.form.errMessage;
    setBad(next);
    const first = (["name", "contact", "message"] as const).find((k) => next[k]);
    if (first) {
      focusField(first);
      return false;
    }
    return true;
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr(null);
    if (!validateInquiry()) return;
    setSending(true);
    try {
      const r = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name,
          contact,
          callRequested: callWanted,
          callTime: callWanted ? (callTime === dict.form.callTimes[4] ? callTimeFree : callTime) : "",
          pkg,
          message,
          lang: dict.code,
          mode: piMode ? "pi" : "web",
        }),
      });
      const d = (await r.json().catch(() => ({}))) as {
        ok?: boolean;
        code?: string;
        ticket?: string;
        queue?: number;
      };
      if (r.ok && d.ok && d.ticket) {
        setDone({
          ticket: d.ticket,
          queue: Number(d.queue) || 1,
          call: callWanted,
          callTime: callWanted ? (callTime === dict.form.callTimes[4] ? callTimeFree : callTime) : "",
        });
        // A signed-in visitor keeps their handle in the name box for the next request.
        setName(piUser ? `@${piUser.username}` : "");
        setContact("");
        setMessage("");
        setCallWanted(false);
        setCallTime("");
        setCallTimeFree("");
      } else if (d.code === "contact") {
        setErr(dict.form.errContact);
      } else if (d.code === "required") {
        setErr(dict.form.errRequired);
      } else {
        setErr(dict.form.errSend);
      }
    } catch {
      setErr(dict.form.errSend);
    } finally {
      setSending(false);
    }
  }

  /** Carry the calculator's quote into the inquiry form and jump to it. */
  function applyQuote(text: string) {
    setErr(null);
    setDone(null);
    setMessage(text);
    setQuoteFlash(true);
    document.getElementById("inquiry")?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => {
      (document.getElementById("f-msg") as HTMLTextAreaElement | null)?.focus({ preventScroll: true });
    }, 520);
    window.setTimeout(() => setQuoteFlash(false), 1800);
  }

  const policyItems = piMode ? dict.policy.items.slice(0, 3) : dict.policy.items;
  const faqItems = piMode ? dict.faq.items.filter((_, i) => i !== 2) : dict.faq.items;

  return (
    <>
      <header className="top">
        <div className="wrap top-in">
          <a className="brand" href="#top" aria-label={brand.name}>
            <span className={piMode ? "mark mark-pi" : "mark"} aria-hidden="true">
              {brand.mark}
            </span>
            <span className="brand-txt">
              <span className="brand-en">
                {piMode ? (
                  <>
                    <span className="bi-gold">PI</span>WORKS STUDIO
                  </>
                ) : (
                  brand.name
                )}
              </span>
              <span className="brand-sub">{dict.nav.sub}</span>
            </span>
          </a>
          <div className="top-right">
            {piMode &&
              (piUser ? (
                <button
                  className="acct"
                  type="button"
                  onClick={() =>
                    document
                      .getElementById("points")
                      ?.scrollIntoView({ behavior: "smooth", block: "center" })
                  }
                  aria-label={`@${piUser.username} · ${dict.pts.balance} ${pts ? `${pts.points}P` : ""}`}
                >
                  <span className="ac-txt">
                    <span className="ac-name">@{piUser.username}</span>
                    <span className="ac-pt">
                      <em>{dict.pts.balance}</em> {pts ? `${pts.points}P` : "…"}
                    </span>
                  </span>
                </button>
              ) : (
                <button
                  className="acct acct-login"
                  type="button"
                  onClick={() => void piLogin()}
                >
                  <span className="ac-coin" aria-hidden="true">
                    π
                  </span>
                  <span className="ac-name ac-name-inline">{dict.pts.login}</span>
                </button>
              ))}
            {piMode && (
              <a className="bell" href="#faq" aria-label={dict.tab.info} title={dict.tab.info}>
                <Icon name="bell" size={15} />
              </a>
            )}
            <span className="live">
              <i aria-hidden="true" />
              {dict.nav.live}
            </span>
            <div className="lang">
              <select
                value={dict.code}
                onChange={(e) => changeLang(e.target.value)}
                aria-label="Language"
              >
                {LANGS.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.label}
                  </option>
                ))}
              </select>
              <Icon name="down" size={10} />
            </div>
          </div>
        </div>
      </header>

      {piMode && (
        <div className="modebar">
          <Icon name="card" size={12} />
          <span>
            {dict.pi.modeBadge} · {dict.pi.onlyNote}
          </span>
        </div>
      )}

      <main id="top">
        {piMode ? (
          <PiHome
            dict={dict}
            pts={pts}
            checking={checking}
            onCheckin={() => void checkAttendance()}
            onTrial={() => setTrialOpen(true)}
          />
        ) : (
        <section className="hero">
          <div className="hero-bg" aria-hidden="true" />
          <div className="hero-grid-bg" aria-hidden="true" />
          <div className="ring r1" aria-hidden="true" />
          <div className="ring r2" aria-hidden="true" />
          <div className="ring r3" aria-hidden="true" />

          <div className="wrap hero-in">
            <span className="eyebrow">
              <span className="dot" aria-hidden="true" />
              {dict.hero.eyebrow}
            </span>
            <h1>
              <span className="l1">{dict.hero.l1}</span>
              <span className="l2">
                <em>{dict.hero.l2}</em>
              </span>
              <span className="l3">{dict.hero.l3}</span>
            </h1>
            <p className="hero-sub">{dict.hero.sub}</p>
            <p className="hero-note">
              <Icon name="spark" size={12} />
              <span>{dict.hero.helper}</span>
            </p>

            {/* The waving robot with the golden 'A' chest badge — the APPWORKS face of the
                same hero art PIWORKS shows in Pi mode. */}
            <div className="hero-art">
              <picture>
                <source srcSet="/images/appworks-hero-robot.webp" type="image/webp" />
                <img
                  src="/images/appworks-hero-robot.png"
                  alt=""
                  width={1024}
                  height={1536}
                  decoding="async"
                  fetchPriority="high"
                />
              </picture>
            </div>

            <div className="hero-cta">
              <a className="btn btn-gold" href="#inquiry">
                {dict.hero.cta1}
                <Icon name="arrow" size={15} />
              </a>
              <a className="btn btn-ghost" href="#packages">
                {dict.hero.cta2}
              </a>
            </div>

            <div className="rate">
              <span className="rate-dot" aria-hidden="true" />
              {piMode ? <>{dict.pi.fixedPrice}</> : <>{base.web.hero.note}</>}
            </div>

            <div className="band">
              <div className="band-item">
                <Icon name="clock" size={13} />
                <span>{dict.hero.band[0]}</span>
              </div>
              <div className="band-item">
                <Icon name="queue" size={13} />
                <span>{dict.hero.band[1]}</span>
              </div>
              <div className="band-item">
                <Icon name="phone" size={13} />
                <span>{dict.hero.band[2]}</span>
              </div>
            </div>

            <div className="stats">
              {dict.hero.stats.map((s) => (
                <div className="stat" key={s.l}>
                  <b>{s.n}</b>
                  <span>{s.l}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
        )}

        <section className="sec wrap" id="portfolio">
          <div className="sec-head">
            <div>
              <div className="sec-eyebrow">{dict.pf.eyebrow}</div>
              <h2>{dict.pf.title}</h2>
            </div>
            <span className="sec-note">
              <Icon name="spark" size={11} />
              {dict.pf.note}
            </span>
          </div>
          <div className="pf-grid">
            {dict.pf.items.map((item, i) => {
              const shot = SHOTS[i];
              const img = piMode ? shot.imgPi : shot.imgWeb;
              return (
                <a
                  key={item.name}
                  className="pf-card"
                  href={piMode ? shot.hrefPi : shot.hrefWeb}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.name} — ${dict.pf.open}`}
                >
                  <div className="pf-shot">
                    <img src={img} alt={item.name} loading={i > 1 ? "lazy" : "eager"} />
                    {i === 0 && <span className="pf-badge">{dict.pf.badge}</span>}
                  </div>
                  <div className="pf-body">
                    <span className="pf-name">{item.name}</span>
                    <span className="pf-desc">{item.desc}</span>
                    <span className="pf-open">
                      {dict.pf.open}
                      <Icon name="ext" size={11} />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </section>

        <section className="sec wrap" id="quote">
          <div className="sec-head">
            <div>
              <div className="sec-eyebrow">{dict.quote.eyebrow}</div>
              <h2>{dict.quote.title}</h2>
            </div>
            <span className="sec-note">
              <Icon name="spark" size={11} />
              {piMode ? dict.pi.fixedPrice : base.web.quote.note}
            </span>
          </div>
          <p className="sec-lead">{dict.quote.sub}</p>
          <QuoteCalculator dict={dict} piMode={piMode} onSend={applyQuote} />
        </section>

        <section className="sec wrap" id="packages">
          <div className="sec-head">
            <div>
              <div className="sec-eyebrow">{dict.pkg.eyebrow}</div>
              <h2>{dict.pkg.title}</h2>
            </div>
          </div>
          <p className="sec-lead">{dict.pkg.sub}</p>

          <div className="pkg-grid">
            {PKG_KEYS.map((key, i) => (
              <article className={`pkg${key === "build" ? " pkg-hot" : ""}`} key={key}>
                <div className="pkg-top">
                  <div className="pkg-name">
                    <span className="pkg-letter">{String.fromCharCode(65 + i)}</span>
                    <span>{dict.pkg.names[i]}</span>
                  </div>
                  {key === "build" ? (
                    <span className="pkg-tag">{dict.pkg.popular}</span>
                  ) : (
                    <span className="pkg-dur">{dict.pkg.durations[i]}</span>
                  )}
                </div>
                {key === "build" && <span className="pkg-dur pkg-dur-inline">{dict.pkg.durations[i]}</span>}
                <Price amount={KRW[key]} pi={PI[key]} dict={dict} piMode={piMode} />
                <ul className="pkg-list">
                  {dict.pkg.descs[i].map((d) => (
                    <li key={d}>
                      <Icon name="check" size={11} />
                      {d}
                    </li>
                  ))}
                </ul>
                <a className="pkg-cta" href="#inquiry">
                  {dict.pkg.cta}
                  <Icon name="arrow" size={12} />
                </a>
              </article>
            ))}
          </div>

          <div className="addon">
            <div className="addon-txt">
              <div className="addon-t">
                <Icon name="edit" size={13} />
                {dict.pkg.addonTitle}
              </div>
              <div className="addon-d">{dict.pkg.addonDesc}</div>
            </div>
            <div className="addon-price">
              {piMode ? (
                <span className="price-pi">{piPrice(PI.revision, false)}</span>
              ) : (
                <span className="price-main addon-main">{krwPrice(KRW.revision, dict.code, false)}</span>
              )}
            </div>
            {piMode && (
              <div className="pay-box">
                {/* Large custom work is quoted by hand: only the 1 π trial takes a direct payment. */}
                <a className="addon-pay" href="#inquiry">
                  <Icon name="send" size={12} />
                  {dict.pkg.cta}
                </a>
                <p className="addon-hint">{dict.pi.addonHint}</p>
              </div>
            )}
          </div>

          <div className="policy">
            <h3>
              <Icon name="shield" size={14} />
              {dict.policy.title}
            </h3>
            <ul>
              {policyItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* The same work can also be ordered on Kmong. Web mode only: Kmong settles in won and
            is not part of the Pi ecosystem, so Pi mode never renders this band. */}
        {!piMode && KMONG.show && (
          <section className="sec wrap" id="kmong">
            <div className="market">
              <div className="market-head">
                <div>
                  <div className="sec-eyebrow">{base.web.market.eyebrow}</div>
                  <h2>{base.web.market.title}</h2>
                </div>
                <a
                  className="market-cta"
                  href={KMONG.profile}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {base.web.market.cta}
                  <Icon name="ext" size={12} />
                </a>
              </div>
              <p className="market-sub">{base.web.market.sub}</p>
              <ul className="market-list">
                {base.web.market.items.map((item, i) => (
                  <li key={item.name}>
                    <a href={kmongHref(i)} target="_blank" rel="noopener noreferrer">
                      <span className="market-name">{item.name}</span>
                      <span className="market-price">
                        {krwPrice(KMONG.services[i]?.price ?? 0, dict.code, true)}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="market-note">{base.web.market.note}</p>
            </div>
          </section>
        )}

        <section className="sec wrap" id="process">
          <div className="sec-head">
            <div>
              <div className="sec-eyebrow">{dict.process.eyebrow}</div>
              <h2>{dict.process.title}</h2>
            </div>
          </div>
          <div className="steps">
            {dict.process.steps.map((s, i) => (
              <div className="step" key={s.t}>
                <div className="step-n">{String(i + 1).padStart(2, "0")}</div>
                <div className="step-t">{s.t}</div>
                <div className="step-d">{s.d}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="sec wrap form-sec" id="inquiry">
          <div className="form-card">
            <div className="sec-eyebrow">{dict.form.eyebrow}</div>
            <h2>{dict.form.title}</h2>
            <p className="form-intro">{dict.form.intro}</p>
            <p className="form-tip">
              <Icon name="spark" size={12} />
              <span>{dict.form.tip}</span>
            </p>

            {done ? (
              <div className="done" role="status" aria-live="polite">
                <div className="done-ic">
                  <Icon name="check" size={26} />
                </div>
                <h3>{dict.form.successTitle}</h3>
                <p>{dict.form.successBody}</p>
                <div className="ticket-box">
                  <div>
                    <span>{dict.form.ticket}</span>
                    <b>{done.ticket}</b>
                  </div>
                  <div>
                    <span>{dict.form.queue}</span>
                    <b>{done.queue}</b>
                  </div>
                </div>
                {done.call && (
                  <p className="call-note">
                    {dict.form.callNote}
                    {done.callTime ? ` (${done.callTime})` : ""}
                  </p>
                )}
                <button type="button" onClick={() => setDone(null)}>
                  {dict.form.again}
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <div className={`field${bad.name ? " bad" : ""}`}>
                  <label htmlFor="f-name">
                    <Icon name="user" size={12} />
                    {dict.form.name} *
                  </label>
                  <input
                    id="f-name"
                    ref={nameRef}
                    name="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setBad((b) => ({ ...b, name: undefined }));
                    }}
                    placeholder={dict.form.namePh}
                    aria-invalid={Boolean(bad.name)}
                    maxLength={80}
                    autoComplete="name"
                    required
                  />
                  {bad.name && <small className="field-err">{bad.name}</small>}
                </div>

                <div className={`field${bad.contact ? " bad" : ""}`}>
                  <label htmlFor="f-contact">
                    <Icon name="mail" size={12} />
                    {dict.form.contact} *
                  </label>
                  <input
                    id="f-contact"
                    ref={contactRef}
                    name="contact"
                    value={contact}
                    onChange={(e) => {
                      setContact(e.target.value);
                      setBad((b) => ({ ...b, contact: undefined }));
                    }}
                    placeholder={dict.form.contactPh}
                    aria-invalid={Boolean(bad.contact)}
                    maxLength={120}
                    inputMode="text"
                    autoComplete="email"
                    required
                  />
                  {bad.contact && <small className="field-err">{bad.contact}</small>}
                </div>

                <label className="check">
                  <input
                    type="checkbox"
                    checked={callWanted}
                    onChange={(e) => setCallWanted(e.target.checked)}
                  />
                  <span>{dict.form.call}</span>
                </label>

                {callWanted && (
                  <div className="calltime">
                    <div className="calltime-h">
                      <Icon name="clock" size={12} />
                      {dict.form.callTime}
                    </div>
                    <div className="calltime-opts" role="group" aria-label={dict.form.callTime}>
                      {dict.form.callTimes.map((label) => (
                        <button
                          key={label}
                          type="button"
                          className={callTime === label ? "on" : ""}
                          aria-pressed={callTime === label}
                          onClick={() => setCallTime(callTime === label ? "" : label)}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                    {callTime === dict.form.callTimes[4] && (
                      <input
                        className="calltime-free"
                        value={callTimeFree}
                        onChange={(e) => setCallTimeFree(e.target.value)}
                        placeholder={dict.form.callTimePh}
                        maxLength={60}
                        aria-label={dict.form.callTime}
                      />
                    )}
                  </div>
                )}

                <div className="field">
                  <label>
                    <Icon name="layers" size={12} />
                    {dict.form.pkgLabel}
                  </label>
                  <div className="seg" role="group" aria-label={dict.form.pkgLabel}>
                    {(["starter", "build", "full", "revision"] as const).map((key, i) => (
                      <button
                        key={key}
                        type="button"
                        className={pkg === key ? "on" : ""}
                        aria-pressed={pkg === key}
                        onClick={() => setPkg(key)}
                      >
                        {dict.form.pkgOptions[i]}
                      </button>
                    ))}
                  </div>
                </div>

                <div className={`field${bad.message ? " bad" : ""}`}>
                  <label htmlFor="f-msg">
                    <Icon name="edit" size={12} />
                    {dict.form.message} *
                  </label>
                  <textarea
                    id="f-msg"
                    ref={msgRef}
                    name="message"
                    className={`${quoteFlash ? "flash" : ""}${bad.message ? " invalid" : ""}`}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      setBad((b) => ({ ...b, message: undefined }));
                    }}
                    placeholder={dict.form.messagePh}
                    aria-invalid={Boolean(bad.message)}
                    maxLength={2000}
                    rows={4}
                    required
                  />
                  {bad.message && <small className="field-err">{bad.message}</small>}
                </div>

                <input
                  className="hp"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                {err && (
                  <div className="form-err" role="alert">
                    {err}
                  </div>
                )}

                <button className="form-submit" type="submit" disabled={sending}>
                  <Icon name="send" size={15} />
                  {sending ? dict.form.sending : dict.form.submit}
                </button>
                <p className="form-note">
                  <Icon name="lock" size={11} />
                  {dict.form.note}
                </p>
              </form>
            )}
          </div>

          <div className="trust">
            <div>
              <Icon name="card" size={15} />
              {dict.trust[0]}
            </div>
            <div>
              <Icon name="globe" size={15} />
              {dict.trust[1]}
            </div>
            <div>
              <Icon name="shield" size={15} />
              {dict.trust[2]}
            </div>
          </div>
        </section>

        <section className="sec wrap" id="faq">
          <div className="sec-head">
            <div>
              <div className="sec-eyebrow">{dict.faq.eyebrow}</div>
              <h2>{dict.faq.title}</h2>
            </div>
          </div>
          <div className="faq">
            {faqItems.map((f) => (
              <details key={f.q}>
                <summary>
                  <span className="q">Q</span>
                  <span>{f.q}</span>
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="wrap">
        <a className="foot-brand" href="#top">
          <span className="mark" aria-hidden="true">
            {brand.mark}
          </span>
          {brand.name}
        </a>
        <div className="foot-tag">{dict.footer.tagline}</div>
        <div className="foot-co">{dict.footer.company}</div>
        <div className="foot-dis">{dict.footer.disclaimer}</div>
        <div className="foot-links">
          <a href={`/terms?lang=${dict.code}${initialModeParam ? `&mode=${initialModeParam}` : ""}`}>
            {dict.footer.terms}
          </a>
          <span aria-hidden="true">·</span>
          <a href={`/privacy?lang=${dict.code}${initialModeParam ? `&mode=${initialModeParam}` : ""}`}>
            {dict.footer.privacy}
          </a>
        </div>
        <div className="foot-co">{dict.footer.copy}</div>
        {piMode && (
          <a className="foot-mode" href="?mode=web">
            {dict.nav.viewWeb}
          </a>
        )}
      </footer>

      {piMode && toast && (
        <div className="pts-toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}

      {piMode && (
        <TrialModal
          dict={dict}
          open={trialOpen}
          onClose={() => setTrialOpen(false)}
          piUser={piUser}
          balance={pts ? pts.points : null}
          piConfigured={piConfigured}
          onLogin={piLogin}
        />
      )}

      <div className="tabbar-gap" aria-hidden="true" />

      <TabBar
        label={dict.tab.label}
        labels={[dict.tab.home, dict.tab.quote, dict.tab.inquiry, dict.tab.info]}
      />
    </>
  );
}

/** The Pi-mode home screen: cosmic robot hero, one main CTA, four glass quick tiles. */
const PI_TILES: { href: string; icon: string; tone: string }[] = [
  { href: "#packages", icon: "gem", tone: "gem" },
  { href: "#portfolio", icon: "trophy", tone: "gold" },
  { href: "#quote", icon: "calc", tone: "cyan" },
  { href: "#inquiry", icon: "crown", tone: "amber" },
];

function PiHome({
  dict,
  pts,
  checking,
  onCheckin,
  onTrial,
}: {
  dict: Dict;
  pts: { points: number; streak: number; checkedToday: boolean } | null;
  checking: boolean;
  onCheckin: () => void;
  onTrial: () => void;
}) {
  const checked = Boolean(pts?.checkedToday);
  return (
    <section className="phero" aria-labelledby="phero-h">
      <div className="phero-sky" aria-hidden="true" />
      <div className="wrap phero-in">
        <div className="pstrip" id="points" role="group" aria-label={dict.pts.bannerTitle}>
          <div className="ps-head">
            <span className="coin" aria-hidden="true">
              π
            </span>
            <span className="ps-title">{dict.pts.bannerTitle}</span>
          </div>
          <div className="ps-sub">
            <span className="sh" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3l7 3v6c0 4.2-2.9 7.4-7 9-4.1-1.6-7-4.8-7-9V6z" />
              </svg>
            </span>
            {dict.pts.bannerSub}
          </div>
          <div className="ps-row">
            <button
              className={`ps-att${checked ? " is-checked" : ""}`}
              type="button"
              onClick={onCheckin}
              disabled={checking || checked}
              aria-label={checked ? dict.pts.checked : `${dict.pts.checkin} +10P · ${dict.pts.streak}`}
            >
              <span className="em" aria-hidden="true">
                {checked ? "✓" : "📅"}
              </span>
              {checked ? (
                dict.pts.checked
              ) : (
                <>
                  {dict.pts.checkin} <b>+10P</b>
                  <u>· {dict.pts.streak}</u>
                </>
              )}
            </button>
            <button className="ps-trial" type="button" onClick={onTrial}>
              <span className="em" aria-hidden="true">
                ⚡
              </span>
              {dict.pts.trial}
            </button>
          </div>
        </div>

        <div className="phero-head">
          <span className="eyebrow">
            <span className="dot" aria-hidden="true" />
            {dict.hero.eyebrow}
          </span>
          <h1 className="phero-h1" id="phero-h">
            <span className="p1">{dict.home.l1}</span>
            <span className="p2">{dict.home.l2}</span>
          </h1>
          <p className="phero-sub">{dict.home.sub}</p>
          <p className="phero-note">
            <Icon name="spark" size={12} />
            <span>{dict.hero.helper}</span>
          </p>
        </div>

        <div className="phero-art">
          <picture>
            <source srcSet="/images/pi-hero-robot.webp" type="image/webp" />
            <img
              src="/images/pi-hero-robot.png"
              alt=""
              width={1024}
              height={1536}
              decoding="async"
              fetchPriority="high"
            />
          </picture>
        </div>

        <a className="phero-cta" href="#quote">
          <span className="phero-rocket" aria-hidden="true">
            🚀
          </span>
          {dict.home.cta}
        </a>

        <nav className="ptiles" aria-label={dict.tab.label}>
          {PI_TILES.map((tile, i) => (
            <a className={`ptile tone-${tile.tone}`} href={tile.href} key={tile.href}>
              <span className="ptile-ic" aria-hidden="true">
                <Icon name={tile.icon} size={20} />
              </span>
              <span className="ptile-tx">
                <b>{dict.home.tiles[i].a}</b>
                <i>{dict.home.tiles[i].b}</i>
              </span>
            </a>
          ))}
        </nav>

        <a className="pbanner" href="#inquiry">
          <span className="pbanner-ic" aria-hidden="true">
            <Icon name="star" size={15} />
          </span>
          <span className="pbanner-tx">
            <b>{dict.home.banner.t}</b>
            <i>{dict.home.banner.s}</i>
          </span>
          <span className="pbanner-go" aria-hidden="true">
            <Icon name="arrow" size={13} />
          </span>
        </a>

        <div className="rate phero-rate">
          <span className="rate-dot" aria-hidden="true" />
          {dict.pi.fixedPrice}
        </div>

        <div className="stats">
          {dict.hero.stats.map((s) => (
            <div className="stat" key={s.l}>
              <b>{s.n}</b>
              <span>{s.l}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
