"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import QuoteCalculator from "@/components/quote";
import TabBar from "@/components/tab-bar";
import { BRAND, kmongHref, KMONG } from "@/lib/brand";
import { getDict, LANGS } from "@/lib/i18n";
import type { Dict } from "@/lib/i18n/types";
import { KRW, PKG_KEYS, krwPrice, type PkgKey } from "@/lib/prices";

type Shot = {
  /** Thumbnail shown on the portfolio card and in the intro modal. */
  img: string;
  /** Only the store-facing app opens its own site; the others open an in-page preview. */
  href?: string;
};

const SHOTS: Shot[] = [
  { img: "/shots/tarot_web.png", href: "https://destiny-tarot-playstore.vercel.app" },
  { img: "/shots/ham_full.png" },
  { img: "/shots/robot_full.png" },
  { img: "/shots/travel_web.png" },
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
  close: <path d="M6 6l12 12M18 6 6 18" />,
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

function Price({ amount, open = true, dict }: { amount: number; open?: boolean; dict: Dict }) {
  return (
    <div className="price-row">
      <span className="price-main">{krwPrice(amount, dict.code, open)}</span>
    </div>
  );
}

type Done = { ticket: string; queue: number; call: boolean; callTime: string };

export default function Studio({ initialLang }: { initialLang: string }) {
  const [lang, setLang] = useState(initialLang);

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
  const [quoteFlash, setQuoteFlash] = useState(false);
  const [preview, setPreview] = useState<number | null>(null);

  // Which boxes are missing, so the visitor is told exactly what to fill and where.
  const [bad, setBad] = useState<{ name?: string; contact?: string; message?: string }>({});
  const nameRef = useRef<HTMLInputElement>(null);
  const contactRef = useRef<HTMLInputElement>(null);
  const msgRef = useRef<HTMLTextAreaElement>(null);

  const dict = useMemo(() => getDict(lang), [lang]);
  const brand = BRAND;

  useEffect(() => {
    document.documentElement.lang = dict.code;
  }, [dict.code]);

  // The app intro modal: Escape closes it, and the page underneath does not scroll.
  useEffect(() => {
    if (preview === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreview(null);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [preview]);

  function changeLang(code: string) {
    setLang(code);
    try {
      localStorage.setItem("appworks-lang", code);
      const url = new URL(window.location.href);
      url.searchParams.set("lang", code);
      window.history.replaceState(null, "", url.toString());
    } catch {
      /* noop */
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
          mode: "web",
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
        setName("");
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

  const policyItems = dict.policy.items;
  const faqItems = dict.faq.items;

  return (
    <>
      <header className="top">
        <div className="wrap top-in">
          <a className="brand" href="#top" aria-label={brand.name}>
            <span className="mark" aria-hidden="true">
              {brand.mark}
            </span>
            <span className="brand-txt">
              <span className="brand-en">{brand.name}</span>
              <span className="brand-sub">{dict.nav.sub}</span>
            </span>
          </a>
          <div className="top-right">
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

      <main id="top">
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

            {/* The waving robot with the golden 'A' chest badge. */}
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
              {dict.hero.note}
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
              const cardBody = (
                <>
                  <div className="pf-shot">
                    <img src={shot.img} alt={item.name} loading={i > 1 ? "lazy" : "eager"} />
                    {i === 0 && <span className="pf-badge">{dict.pf.badge}</span>}
                  </div>
                  <div className="pf-body">
                    <span className="pf-name">{item.name}</span>
                    <span className="pf-desc">{item.desc}</span>
                    {shot.href ? (
                      <span className="pf-open">
                        {dict.pf.open}
                        <Icon name="ext" size={11} />
                      </span>
                    ) : (
                      <span className="pf-open">
                        {dict.pf.preview}
                        <Icon name="arrow" size={11} />
                      </span>
                    )}
                  </div>
                </>
              );
              return shot.href ? (
                <a
                  key={item.name}
                  className="pf-card"
                  href={shot.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.name} — ${dict.pf.open}`}
                >
                  {cardBody}
                </a>
              ) : (
                <button
                  key={item.name}
                  type="button"
                  className="pf-card"
                  onClick={() => setPreview(i)}
                  aria-label={`${item.name} — ${dict.pf.preview}`}
                  aria-haspopup="dialog"
                >
                  {cardBody}
                </button>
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
              {dict.quote.note}
            </span>
          </div>
          <p className="sec-lead">{dict.quote.sub}</p>
          <QuoteCalculator dict={dict} onSend={applyQuote} />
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
                <Price amount={KRW[key]} dict={dict} />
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
              <span className="price-main addon-main">{krwPrice(KRW.revision, dict.code, false)}</span>
            </div>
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

        {KMONG.show && (
          <section className="sec wrap" id="kmong">
            <div className="market">
              <div className="market-head">
                <div>
                  <div className="sec-eyebrow">{dict.market.eyebrow}</div>
                  <h2>{dict.market.title}</h2>
                </div>
                <a
                  className="market-cta"
                  href={KMONG.profile}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {dict.market.cta}
                  <Icon name="ext" size={12} />
                </a>
              </div>
              <p className="market-sub">{dict.market.sub}</p>
              <ul className="market-list">
                {dict.market.items.map((item, i) => (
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
              <p className="market-note">{dict.market.note}</p>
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
          <a href={`/terms?lang=${dict.code}`}>{dict.footer.terms}</a>
          <span aria-hidden="true">·</span>
          <a href={`/privacy?lang=${dict.code}`}>{dict.footer.privacy}</a>
        </div>
        <div className="foot-co">{dict.footer.copy}</div>
      </footer>

      {preview !== null && dict.pf.items[preview] && (
        <div
          className="pf-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pf-modal-title"
          onClick={() => setPreview(null)}
        >
          <div className="pf-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              className="pf-modal-x"
              type="button"
              onClick={() => setPreview(null)}
              aria-label={dict.pf.close}
            >
              <Icon name="close" size={18} />
            </button>
            <div className="pf-modal-shot">
              <img src={SHOTS[preview].img} alt={dict.pf.items[preview].name} />
            </div>
            <div className="pf-modal-body">
              <span className="pf-modal-tag">{dict.pf.badge}</span>
              <h3 id="pf-modal-title">{dict.pf.items[preview].name}</h3>
              <p>{dict.pf.items[preview].desc}</p>
              <button className="pf-modal-close" type="button" onClick={() => setPreview(null)}>
                {dict.pf.close}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="tabbar-gap" aria-hidden="true" />

      <TabBar
        label={dict.tab.label}
        labels={[dict.tab.home, dict.tab.quote, dict.tab.inquiry, dict.tab.info]}
      />
    </>
  );
}
