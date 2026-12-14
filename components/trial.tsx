"use client";

import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/lib/i18n/types";
import { escapeToTopIfFramed } from "@/lib/iframe-escape";

/** Keeps the last contact on this device, so a repeat visitor types it once. */
const CONTACT_KEY = "piworks-contact";
/** Payment memo the studio recognises on the Pi side. */
const TRIAL_MEMO = "PIWORKS 맞춤 시안 및 기획서 신청";

export type PiUser = { uid: string; username: string };

type Field = "appName" | "features" | "contact";

export default function TrialModal({
  dict,
  open,
  onClose,
  piUser,
  balance,
  piConfigured,
  onLogin,
}: {
  dict: Dict;
  open: boolean;
  onClose: () => void;
  piUser: PiUser | null;
  balance: number | null;
  piConfigured: boolean;
  onLogin: () => Promise<PiUser | null>;
}) {
  const t = dict.pts.form;
  const [appName, setAppName] = useState("");
  const [features, setFeatures] = useState("");
  const [contact, setContact] = useState("");
  const [bad, setBad] = useState<Partial<Record<Field, string>>>({});
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [paying, setPaying] = useState(false);
  const [done, setDone] = useState<{ ticket: string } | null>(null);

  const refs = {
    appName: useRef<HTMLInputElement>(null),
    features: useRef<HTMLTextAreaElement>(null),
    contact: useRef<HTMLInputElement>(null),
  };

  // Remember the last contact on this device so a repeat visitor only types it once.
  useEffect(() => {
    if (!open) return;
    try {
      const saved = localStorage.getItem(CONTACT_KEY);
      if (saved) setContact((cur) => cur || saved);
    } catch {
      /* noop */
    }
  }, [open]);

  // Reopening the sheet always starts a fresh request, never the last receipt.
  useEffect(() => {
    if (open) return;
    setDone(null);
    setMsg(null);
    setBad({});
    setBusy(false);
    setPaying(false);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  function validate(): boolean {
    const next: Partial<Record<Field, string>> = {};
    if (!appName.trim()) next.appName = t.errAppName;
    if (!features.trim()) next.features = t.errFeatures;
    if (!contact.trim()) next.contact = t.errContact;
    setBad(next);
    const first = (Object.keys(next) as Field[])[0];
    if (first) {
      refs[first].current?.focus({ preventScroll: false });
      refs[first].current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return false;
    }
    return true;
  }

  /** 2) after the intake is stored, the 1 π payment window opens. */
  function pay(ticket: string, uid: string, username: string) {
    // `Pi.createPayment` is the one Pi call PiNet's frame cannot make — only here, right before
    // the payment window, does the page hand itself to the top window (mode=pi kept).
    if (escapeToTopIfFramed()) return;
    if (!window.Pi) {
      setMsg(t.piOnly);
      setBusy(false);
      return;
    }
    if (!piConfigured) {
      setMsg(dict.pi.payNote);
      setBusy(false);
      return;
    }
    setPaying(true);
    // If the Pi bridge never calls back, the button must not stay on "paying" forever.
    const guard = window.setTimeout(() => {
      setPaying(false);
      setBusy(false);
      setMsg(dict.pi.sdkTimeout);
    }, 45000);
    const settle = () => {
      window.clearTimeout(guard);
      setPaying(false);
      setBusy(false);
    };
    try {
      window.Pi.createPayment(
        {
          amount: 1,
          memo: TRIAL_MEMO,
          metadata: { item: "trial", site: "piworks-studio", ticket, uid, username },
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
                setMsg(d.code === "pi_not_configured" ? dict.pi.payNote : t.fail);
              }
            } catch {
              setMsg(t.fail);
            }
          },
          onReadyForServerCompletion: async (paymentId: string, txid: string) => {
            try {
              const r = await fetch("/api/pi/complete", {
                method: "POST",
                headers: { "content-type": "application/json" },
                body: JSON.stringify({ paymentId, txid }),
              });
              if (r.ok) {
                setDone({ ticket });
              } else {
                setMsg(t.fail);
              }
            } catch {
              setMsg(t.fail);
            }
            settle();
          },
          onCancel: () => {
            settle();
            setMsg(t.cancelMsg);
          },
          onError: (error?: string) => {
            settle();
            const detail = typeof error === "string" ? error.trim() : "";
            setMsg(detail ? `${t.fail} (${detail.slice(0, 120)})` : t.fail);
          },
        },
      );
    } catch (e) {
      settle();
      const detail = e instanceof Error ? e.message : typeof e === "string" ? e : "";
      setMsg(detail ? `${t.fail} (${detail.slice(0, 120)})` : t.fail);
    }
  }

  /** 1) the intake comes first: nothing is paid before we know what to build. */
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // No reload here: login and the intake both work inside PiNet's frame; only the payment does not.
    setMsg(null);
    if (!validate()) return;
    setBusy(true);

    let user = piUser;
    if (!user) user = await onLogin();
    if (!user) {
      setMsg(t.loginFirst);
      setBusy(false);
      return;
    }

    try {
      localStorage.setItem(CONTACT_KEY, contact.trim());
    } catch {
      /* noop */
    }

    const message = [
      `[1 π 체험] ${appName.trim()}`,
      `${t.features}: ${features.trim()}`,
      `Pi: @${user.username} (${user.uid})`,
      `결제: 1 π`,
    ].join("\n");

    try {
      const r = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: `@${user.username}`,
          contact: contact.trim(),
          callRequested: false,
          pkg: "trial",
          message,
          lang: dict.code,
          mode: "pi",
        }),
      });
      const d = (await r.json().catch(() => ({}))) as { ok?: boolean; ticket?: string; code?: string };
      if (!r.ok || !d.ok || !d.ticket) {
        setMsg(d.code === "contact" ? t.errContact : t.sendFail);
        if (d.code === "contact") setBad((b) => ({ ...b, contact: t.errContact }));
        setBusy(false);
        return;
      }
      pay(d.ticket, user.uid, user.username);
    } catch {
      setMsg(t.sendFail);
      setBusy(false);
    }
  }

  return (
    <div className="trial-back" onClick={(e) => (e.target === e.currentTarget ? onClose() : null)}>
      <div className="trial-sheet" role="dialog" aria-modal="true" aria-labelledby="trial-h">
        <div className="trial-top">
          <span className="trial-badge" aria-hidden="true">
            ⚡
          </span>
          <h2 id="trial-h">{t.title}</h2>
          <button className="trial-x" type="button" onClick={onClose} aria-label={t.close}>
            ✕
          </button>
        </div>

        {done ? (
          <div className="trial-done" role="status" aria-live="polite">
            <div className="trial-done-ic" aria-hidden="true">
              ✓
            </div>
            <h3>{t.successTitle}</h3>
            <p>{t.successBody}</p>
            <div className="trial-ticket">
              <span>{t.successNo}</span>
              <b>{done.ticket}</b>
            </div>
            <p className="trial-note">{t.pointsNote}</p>
            <button className="trial-submit" type="button" onClick={onClose}>
              {t.again}
            </button>
          </div>
        ) : (
          <form className="trial-form" onSubmit={submit} noValidate>
            <p className="trial-intro">{t.intro}</p>

            <div className={`field${bad.appName ? " bad" : ""}`}>
              <label htmlFor="t-app">
                {t.appName} <em>*</em>
              </label>
              <input
                id="t-app"
                ref={refs.appName}
                value={appName}
                onChange={(e) => {
                  setAppName(e.target.value);
                  setBad((b) => ({ ...b, appName: undefined }));
                }}
                placeholder={t.appNamePh}
                maxLength={80}
                autoComplete="off"
                aria-invalid={Boolean(bad.appName)}
              />
              {bad.appName && <small className="field-err">{bad.appName}</small>}
            </div>

            <div className={`field${bad.features ? " bad" : ""}`}>
              <label htmlFor="t-feat">
                {t.features} <em>*</em>
              </label>
              <textarea
                id="t-feat"
                ref={refs.features}
                value={features}
                onChange={(e) => {
                  setFeatures(e.target.value);
                  setBad((b) => ({ ...b, features: undefined }));
                }}
                placeholder={t.featuresPh}
                rows={3}
                maxLength={600}
                aria-invalid={Boolean(bad.features)}
              />
              {bad.features && <small className="field-err">{bad.features}</small>}
            </div>

            <div className={`field${bad.contact ? " bad" : ""}`}>
              <label htmlFor="t-contact">
                {t.contact} <em>*</em>
              </label>
              <input
                id="t-contact"
                ref={refs.contact}
                value={contact}
                onChange={(e) => {
                  setContact(e.target.value);
                  setBad((b) => ({ ...b, contact: undefined }));
                }}
                placeholder={t.contactPh}
                maxLength={120}
                inputMode="email"
                autoComplete="email"
                aria-invalid={Boolean(bad.contact)}
              />
              {bad.contact && <small className="field-err">{bad.contact}</small>}
            </div>

            <div className="trial-price">
              <div className="trial-price-row">
                <span>1 π</span>
                <em>{t.receiver}</em>
              </div>
              <b>{t.receiverValue}</b>
              <p>{t.priceNote}</p>
              {typeof balance === "number" && (
                <p className="trial-balance">
                  <em>{dict.pts.balance}</em> {balance}P · {t.pointsNote}
                </p>
              )}
            </div>

            {msg && (
              <div className="form-err" role="alert">
                {msg}
              </div>
            )}

            {piUser ? (
              <button className="trial-submit" type="submit" disabled={busy}>
                {paying ? t.paying : t.pay}
              </button>
            ) : (
              <>
                <p className="trial-login-note">{t.loginFirst}</p>
                <button
                  className="trial-submit"
                  type="submit"
                  disabled={busy}
                >
                  {dict.nav.piLogin}
                </button>
              </>
            )}
            <button className="trial-close" type="button" onClick={onClose}>
              {t.close}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
