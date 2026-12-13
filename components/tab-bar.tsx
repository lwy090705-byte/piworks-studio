"use client";

import { useEffect, useState } from "react";

/** Sections in page order — the tab that owns each one. */
const ORDER = ["top", "portfolio", "quote", "packages", "process", "inquiry", "faq"] as const;
const TAB_OF: Record<string, number> = {
  top: 0,
  portfolio: 0,
  quote: 1,
  packages: 1,
  process: 2,
  inquiry: 2,
  faq: 3,
};
/** Where each tab lands when pressed. */
const TARGET = ["top", "quote", "inquiry", "faq"] as const;

const ICONS: React.ReactNode[] = [
  // home
  <>
    <path d="M3.4 10.9 12 3.6l8.6 7.3" />
    <path d="M5.6 9.7V20h12.8V9.7" />
    <path d="M10 20v-4.6h4V20" />
  </>,
  // calculator
  <>
    <rect x="4.4" y="3.4" width="15.2" height="17.2" rx="2.8" />
    <path d="M8 7.7h8" />
    <path d="M8.3 12h.01M12 12h.01M15.7 12h.01M8.3 16.2h.01M12 16.2h.01M15.7 16.2h.01" />
  </>,
  // chat / inquiry
  <>
    <path d="M4.2 5.4h15.6v10.4H12.8L8.2 19.8v-4H4.2Z" />
  </>,
  // info
  <>
    <circle cx="12" cy="12" r="8.4" />
    <path d="M12 11.2v5.6M12 7.9h.01" />
  </>,
];

export default function TabBar({ labels, label }: { labels: string[]; label: string }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    let ticking = false;

    const measure = () => {
      ticking = false;
      const probe = window.scrollY + window.innerHeight * 0.34;
      let next = 0;
      for (const id of ORDER) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= probe) next = TAB_OF[id];
      }
      const doc = document.documentElement;
      if (window.scrollY + window.innerHeight >= doc.scrollHeight - 8) next = 3;
      setActive(next);
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  function go(i: number) {
    setActive(i);
    const id = TARGET[i];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior: ScrollBehavior = reduce ? "auto" : "smooth";
    if (id === "top") {
      window.scrollTo({ top: 0, behavior });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior, block: "start" });
    }
    try {
      const url = new URL(window.location.href);
      url.hash = id === "top" ? "" : id;
      window.history.replaceState(null, "", url.toString());
    } catch {
      /* noop */
    }
  }

  return (
    <nav className="tabbar" aria-label={label}>
      <div className="tabbar-in">
        {labels.map((text, i) => (
          <button
            key={text}
            type="button"
            className={`tab${active === i ? " on" : ""}`}
            aria-current={active === i ? "true" : undefined}
            onClick={() => go(i)}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.9}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              {ICONS[i]}
            </svg>
            <span>{text}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
