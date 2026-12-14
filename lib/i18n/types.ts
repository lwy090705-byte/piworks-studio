export type Dict = {
  code: string;
  label: string;
  meta: { title: string; desc: string };
  nav: { sub: string; live: string; piLogin: string; piLinked: string; viewPi: string; viewWeb: string };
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
  };
  /**
   * The Pi-mode home screen (cosmic robot hero). Pi mode only — web mode keeps `hero`.
   * Tile labels are two short lines so they stay on one screen in every language.
   */
  home: {
    l1: string;
    l2: string;
    sub: string;
    cta: string;
    tiles: { a: string; b: string }[];
    banner: { t: string; s: string };
  };
  pf: {
    eyebrow: string;
    title: string;
    note: string;
    open: string;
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
    payWithPi: string;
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
  pi: {
    modeBadge: string;
    onlyNote: string;
    rateLive: string;
    rateFallback: string;
    payNote: string;
    needLogin: string;
    loginNote: string;
    payTitle: string;
    payCancel: string;
    paySuccess: string;
    payFail: string;
    addonHint: string;
  };
  /**
   * Everything that reads differently in web mode (default site / Play Store build).
   * Web mode carries no Pi reference at all, so every string that mentions Pi, π or the
   * Pi rate lives in the base dict (Pi mode) and has a Pi-free twin here.
   */
  web: WebCopy;
};

export type WebCopy = {
  meta: { title: string; desc: string };
  nav: { sub: string };
  hero: { eyebrow: string; l2: string; sub: string; helper: string; note: string };
  quote: { platforms: [string, string, string]; features: [string, string, string, string]; note: string };
  pf: { badge: string; items: { name: string; desc: string }[] };
  pkg: { descs: [string[], string[], string[]] };
  policy: { items: string[] };
  process: { steps: { t: string; d: string }[] };
  faq: { items: { q: string; a: string }[] };
  footer: { tagline: string; disclaimer: string };
};

/** A language pack: the Pi-mode dictionary completed with its web-mode overlay. */
export type LocalizedDict = Dict;
