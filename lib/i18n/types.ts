export type Dict = {
  code: string;
  label: string;
  meta: { title: string; desc: string };
  nav: { sub: string; live: string };
  tab: { label: string; home: string; quote: string; inquiry: string; info: string };
  quote: {
    eyebrow: string;
    title: string;
    sub: string;
    platformLabel: string;
    platformHint: string;
    platforms: [string, string, string];
    featureLabel: string;
    featureHint: string;
    features: [string, string, string, string];
    totalLabel: string;
    totalNote: string;
    baseLabel: string;
    cta: string;
    prefill: { title: string; platform: string; features: string; total: string; none: string };
    note: string;
  };
  hero: {
    eyebrow: string;
    l1: string;
    l2: string;
    l3: string;
    sub: string;
    /** One friendly line under the subtitle: what the studio does, in plain words. */
    helper: string;
    cta1: string;
    cta2: string;
    band: [string, string, string];
    stats: { n: string; l: string }[];
    note: string;
  };
  pf: {
    eyebrow: string;
    title: string;
    note: string;
    open: string;
    /** Label on the in-page preview button (the app intro modal). */
    preview: string;
    close: string;
    badge: string;
    items: { name: string; desc: string }[];
  };
  pkg: {
    eyebrow: string;
    title: string;
    sub: string;
    popular: string;
    names: [string, string, string];
    descs: [string[], string[], string[]];
    durations: [string, string, string];
    cta: string;
    addonTitle: string;
    addonDesc: string;
    addonUnit: string;
  };
  policy: { title: string; items: string[] };
  process: { eyebrow: string; title: string; steps: { t: string; d: string }[] };
  form: {
    eyebrow: string;
    title: string;
    intro: string;
    tip: string;
    name: string;
    namePh: string;
    contact: string;
    contactPh: string;
    call: string;
    /** Shown only when a call is requested. */
    callTime: string;
    /** now / morning / afternoon / evening / custom */
    callTimes: [string, string, string, string, string];
    callTimePh: string;
    pkgLabel: string;
    pkgOptions: [string, string, string, string];
    message: string;
    messagePh: string;
    submit: string;
    note: string;
    sending: string;
    successTitle: string;
    successBody: string;
    ticket: string;
    queue: string;
    callNote: string;
    again: string;
    errRequired: string;
    errContact: string;
    errShort: string;
    errSend: string;
    /** Field-level messages, so a visitor sees exactly which box is missing. */
    errName: string;
    errContactEmpty: string;
    errMessage: string;
  };
  faq: { eyebrow: string; title: string; items: { q: string; a: string }[] };
  trust: string[];
  footer: {
    tagline: string;
    company: string;
    disclaimer: string;
    copy: string;
    terms: string;
    privacy: string;
  };
  /** The Kmong marketplace band: where else the same work can be ordered. */
  market: {
    eyebrow: string;
    title: string;
    sub: string;
    /** The listed services, in the same order as `KMONG.services`. */
    items: { name: string }[];
    cta: string;
    note: string;
  };
};
