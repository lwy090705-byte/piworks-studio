"use client";

import { useState } from "react";
import type { Dict } from "@/lib/i18n/types";
import { QUOTE, addonPrice, krwPrice, piPrice } from "@/lib/prices";

export default function QuoteCalculator({
  dict,
  piMode,
  piKrw,
  onSend,
}: {
  dict: Dict;
  piMode: boolean;
  piKrw: number;
  onSend: (text: string) => void;
}) {
  const q = dict.quote;
  // Start at the smallest possible quote: no platform surcharge and no optional features,
  // so the first number a visitor sees is the real "from" price.
  const [platform, setPlatform] = useState(0);
  const [features, setFeatures] = useState<boolean[]>([false, false, false, false]);

  const platformAdd = QUOTE.platforms[platform] ?? 0;
  const featureAdd = features.reduce((sum, on, i) => (on ? sum + QUOTE.features[i] : sum), 0);
  const total = QUOTE.base + platformAdd + featureAdd;

  /** Money for the active mode — π only in Pi mode, fiat only in web mode. */
  const totalMoney = (open = true) =>
    piMode ? piPrice(total, piKrw, open) : krwPrice(total, dict.code, open);
  const amount = (krw: number) => (piMode ? piPrice(krw, piKrw, false) : krwPrice(krw, dict.code, false));
  const add = (krw: number) => addonPrice(krw, dict.code, piMode, piKrw);

  function buildQuoteText(): string {
    const picked = features
      .map((on, i) => (on ? `${q.features[i]} (${add(QUOTE.features[i])})` : null))
      .filter(Boolean) as string[];
    const lines = [
      q.prefill.title,
      `${q.prefill.platform}: ${q.platforms[platform]} (${add(platformAdd)})`,
      `${q.prefill.features}: ${picked.length ? picked.join(", ") : q.prefill.none}`,
      `${q.prefill.total}: ${totalMoney(true)}`,
    ];
    return lines.join("\n");
  }

  return (
    <div className="calc">
      <div className="calc-grp">
        <div className="calc-head">
          <span>{q.platformLabel}</span>
          <em>{q.platformHint}</em>
        </div>
        <div className="calc-plat" role="group" aria-label={q.platformLabel}>
          {q.platforms.map((name, i) => (
            <button
              key={name}
              type="button"
              className={`calc-p${platform === i ? " on" : ""}`}
              aria-pressed={platform === i}
              onClick={() => setPlatform(i)}
            >
              <span className="calc-p-name">{name}</span>
              <span className="calc-p-add">{add(QUOTE.platforms[i])}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="calc-grp">
        <div className="calc-head">
          <span>{q.featureLabel}</span>
          <em>{q.featureHint}</em>
        </div>
        <div className="calc-feat" role="group" aria-label={q.featureLabel}>
          {q.features.map((name, i) => {
            const on = features[i];
            return (
              <button
                key={name}
                type="button"
                className={`calc-f${on ? " on" : ""}`}
                aria-pressed={on}
                onClick={() => setFeatures((prev) => prev.map((v, k) => (k === i ? !v : v)))}
              >
                <span className="calc-f-check" aria-hidden="true">
                  {on && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4.5 12.5 9.5 17.5 19.5 6.5" />
                    </svg>
                  )}
                </span>
                <span className="calc-f-name">{name}</span>
                <span className="calc-f-add">{add(QUOTE.features[i])}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="calc-total">
        <div className="calc-total-head">
          <span>{q.totalLabel}</span>
          <em>· {q.totalNote}</em>
        </div>
        <div className="calc-total-row">
          <b>{totalMoney(true)}</b>
        </div>
        <div className="calc-note">
          {q.baseLabel} {amount(QUOTE.base)}
          {platformAdd > 0 && (
            <>
              {" + "}
              {q.platformLabel} {amount(platformAdd)}
            </>
          )}
          {featureAdd > 0 && (
            <>
              {" + "}
              {q.featureLabel} {amount(featureAdd)}
            </>
          )}
        </div>
      </div>

      <button className="calc-cta" type="button" onClick={() => onSend(buildQuoteText())}>
        {q.cta}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h13M12.5 5.5 19 12l-6.5 6.5" />
        </svg>
      </button>
    </div>
  );
}
