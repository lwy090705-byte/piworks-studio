"use client";

import { LANGS } from "@/lib/i18n";

export default function LegalLang({ value, path }: { value: string; path: string }) {
  return (
    <div className="lang">
      <select
        value={value}
        aria-label="Language"
        onChange={(e) => {
          const url = new URL(window.location.href);
          url.pathname = path;
          url.search = "";
          url.searchParams.set("lang", e.target.value);
          try {
            localStorage.setItem("appworks-lang", e.target.value);
          } catch {
            /* noop */
          }
          window.location.assign(url.toString());
        }}
      >
        {LANGS.map((l) => (
          <option key={l.code} value={l.code}>
            {l.label}
          </option>
        ))}
      </select>
      <svg
        className="sv"
        width={10}
        height={10}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M6 9l6 6 6-6" />
      </svg>
    </div>
  );
}
