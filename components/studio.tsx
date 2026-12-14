"use client";

import { useEffect, useMemo, useState } from "react";
import QuoteCalculator from "@/components/quote";
import TabBar from "@/components/tab-bar";
import { brandOf } from "@/lib/brand";
import { forMode, getDict, LANGS } from "@/lib/i18n";
import type { Dict } from "@/lib/i18n/types";
import {
  FALLBACK_PI_KRW,
  KRW,
  PKG_KEYS,
  krwPrice,
  piPrice,
  toPi,
  type PkgKey,
} from "@/lib/prices";

declare global {
  interface Window {
    Pi?: {
      init: (opts: { version: string; sandbox?: boolean }) => void;
      authenticate: (scope: string[], onIncomplete: (p: { identifier: string }) => void) => Promise<{
        user?: { username?: string };
      }>;
      createPayment: (
        data: { amount: number; memo: string; metadata: Record<string, unknown> },
        callbacks: Record<string, (...args: string[]) => void>,
      ) => void;
    };
  }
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
  open = true,
  dict,
  piMode,
  piKrw,
}: {
  amount: number;
  open?: boolean;
  dict: Dict;
  piMode: boolean;
  piKrw: number;
}) {
  if (piMode) {
    return <div className="price-pi">{piPrice(amount, piKrw, open)}</div>;
  }
  // Web mode: fiat only — no π reference at all.
  return (
    <div className="price-row">
      <span className="price-main">{krwPrice(amount, dict.code, open)}</span>
    </div>
  );
}

type Done = { ticket: string; queue: number; call: boolean };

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
  const [price, setPrice] = useState<{ piKrw: number; piUsd: number } | null>(null);

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [callWanted, setCallWanted] = useState(false);
  const [pkg, setPkg] = useState<PkgKey | "revision">("build");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [done, setDone] = useState<Done | null>(null);

  const [piUser, setPiUser] = useState<string | null>(null);
  const [payMsg, setPayMsg] = useState<string | null>(null);
  const [paying, setPaying] = useState(false);
  const [quoteFlash, setQuoteFlash] = useState(false);

  const base = getDict(lang);
  const dict = useMemo(() => forMode(base, piMode), [base, piMode]);
  const brand = brandOf(piMode);
  const piKrw = price?.piKrw ?? FALLBACK_PI_KRW;

  useEffect(() => {
    let alive = true;
    fetch("/api/pi-price")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!alive || !d) return;
        const k = Number(d.piKrw);
        const u = Number(d.piUsd);
        if (Number.isFinite(k) && k > 0) setPrice({ piKrw: k, piUsd: Number.isFinite(u) ? u : 0 });
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = dict.code;
  }, [dict.code]);

  // Pi SDK is loaded only where a Pi payment can happen (Pi Browser / ?mode=pi).
  useEffect(() => {
    if (!piMode) return;
    if (window.Pi) {
      try {
        window.Pi.init({ version: "2.0", sandbox: false });
      } catch {
        /* already initialised */
      }
      return;
    }
    const existing = document.getElementById("pi-sdk") as HTMLScriptElement | null;
    const script = existing ?? document.createElement("script");
    script.id = "pi-sdk";
    script.src = "https://sdk.minepi.com/pi-sdk.js";
    script.async = true;
    script.onload = () => {
      try {
        window.Pi?.init({ version: "2.0", sandbox: false });
      } catch {
        /* noop */
      }
    };
    if (!existing) document.head.appendChild(script);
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

  async function piLogin() {
    if (!window.Pi) {
      setPayMsg(dict.pi.loginNote);
      return;
    }
    try {
      const auth = await window.Pi.authenticate(["payments"], completeIncomplete);
      setPiUser(auth?.user?.username || "Pi");
      setPayMsg(null);
    } catch {
      setPayMsg(dict.pi.loginNote);
    }
  }

  function payRevision() {
    if (!window.Pi) {
      setPayMsg(dict.pi.loginNote);
      return;
    }
    if (!piConfigured) {
      setPayMsg(dict.pi.payNote);
      return;
    }
    if (!piUser) {
      setPayMsg(dict.pi.needLogin);
      return;
    }
    const amount = toPi(KRW.revision, piKrw);
    setPaying(true);
    setPayMsg(null);
    try {
      window.Pi.createPayment(
        {
          amount,
          memo: "PIWORKS STUDIO · extra revision",
          metadata: { item: "revision", site: "piworks-studio" },
        },
        {
          onReadyForServerApproval: async (paymentId: string) => {
            try {
              const r = await fetch("/api/pi/approve", {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: JSON.stringify({ paymentId }),
              });
              if (!r.ok) {
                const d = (await r.json().catch(() => ({}))) as { code?: string };
                setPayMsg(d.code === "pi_not_configured" ? dict.pi.payNote : dict.pi.payFail);
              }
            } catch {
              setPayMsg(dict.pi.payFail);
            }
          },
          onReadyForServerCompletion: async (paymentId: string, txid: string) => {
            try {
              const r = await fetch("/api/pi/complete", {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: JSON.stringify({ paymentId, txid }),
              });
              setPayMsg(r.ok ? dict.pi.paySuccess : dict.pi.payFail);
            } catch {
              setPayMsg(dict.pi.payFail);
            }
            setPaying(false);
          },
          onCancel: () => {
            setPaying(false);
            setPayMsg(dict.pi.payCancel);
          },
          onError: () => {
            setPaying(false);
            setPayMsg(dict.pi.payFail);
          },
        },
      );
    } catch {
      setPaying(false);
      setPayMsg(dict.pi.payFail);
    }
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr(null);
    if (!name.trim() || !contact.trim() || message.trim().length < 5) {
      setErr(dict.form.errRequired);
      return;
    }
    const looksEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contact.trim());
    const looksPhone = contact.replace(/\D/g, "").length >= 7;
    if (!looksEmail && !looksPhone) {
      setErr(dict.form.errContact);
      return;
    }
    setSending(true);
    try {
      const r = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name,
          contact,
          callRequested: callWanted,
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
        setDone({ ticket: d.ticket, queue: Number(d.queue) || 1, call: callWanted });
        setName("");
        setContact("");
        setMessage("");
        setCallWanted(false);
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
          <PiHome dict={dict} hasPrice={Boolean(price)} />
        ) : (
        <section className="hero">
          <div className="hero-bg" aria-hidden="true" />
          <div className="hero-grid-bg" aria-hidden="true" />
          <div className="ring r1" aria-hidden="true" />
          <div className="ring r2" aria-hidden="true" />
          <div className="ring r3" aria-hidden="true" />
          <span className="pi-ghost" aria-hidden="true">
            {brand.mark}
          </span>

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
              {piMode ? <>{price ? dict.pi.rateLive : dict.pi.rateFallback}</> : <>{base.web.hero.note}</>}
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
              {piMode
                ? price
                  ? dict.pi.rateLive
                  : dict.pi.rateFallback
                : base.web.quote.note}
            </span>
          </div>
          <p className="sec-lead">{dict.quote.sub}</p>
          <QuoteCalculator dict={dict} piMode={piMode} piKrw={piKrw} onSend={applyQuote} />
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
                <Price amount={KRW[key]} dict={dict} piMode={piMode} piKrw={piKrw} />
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
                <span className="price-pi">{piPrice(KRW.revision, piKrw, false)}</span>
              ) : (
                <span className="price-main addon-main">{krwPrice(KRW.revision, dict.code, false)}</span>
              )}
            </div>
            {piMode && (
              <div className="pay-box">
                {!piUser && (
                  <button className="addon-pay ghost" type="button" onClick={piLogin}>
                    <Icon name="lock" size={12} />
                    {dict.nav.piLogin}
                  </button>
                )}
                <button
                  className="addon-pay"
                  type="button"
                  onClick={payRevision}
                  disabled={!piConfigured || paying}
                >
                  <Icon name="card" size={12} />
                  {dict.pkg.payWithPi}
                </button>
                <p className="addon-hint">{dict.pi.addonHint}</p>
                {!piConfigured && <p className="pay-note">{dict.pi.payNote}</p>}
                {payMsg && <p className="pay-msg">{payMsg}</p>}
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
                {done.call && <p className="call-note">{dict.form.callNote}</p>}
                <button type="button" onClick={() => setDone(null)}>
                  {dict.form.again}
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <div className="field">
                  <label htmlFor="f-name">
                    <Icon name="user" size={12} />
                    {dict.form.name} *
                  </label>
                  <input
                    id="f-name"
                    name="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={dict.form.namePh}
                    maxLength={80}
                    autoComplete="name"
                    required
                  />
                </div>

                <div className="field">
                  <label htmlFor="f-contact">
                    <Icon name="mail" size={12} />
                    {dict.form.contact} *
                  </label>
                  <input
                    id="f-contact"
                    name="contact"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder={dict.form.contactPh}
                    maxLength={120}
                    inputMode="text"
                    autoComplete="email"
                    required
                  />
                </div>

                <label className="check">
                  <input
                    type="checkbox"
                    checked={callWanted}
                    onChange={(e) => setCallWanted(e.target.checked)}
                  />
                  <span>{dict.form.call}</span>
                </label>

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

                <div className="field">
                  <label htmlFor="f-msg">
                    <Icon name="edit" size={12} />
                    {dict.form.message} *
                  </label>
                  <textarea
                    id="f-msg"
                    name="message"
                    className={quoteFlash ? "flash" : undefined}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={dict.form.messagePh}
                    maxLength={2000}
                    rows={4}
                    required
                  />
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

function PiHome({ dict, hasPrice }: { dict: Dict; hasPrice: boolean }) {
  return (
    <section className="phero" aria-labelledby="phero-h">
      <div className="phero-sky" aria-hidden="true" />
      <div className="wrap phero-in">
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
          {hasPrice ? dict.pi.rateLive : dict.pi.rateFallback}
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
