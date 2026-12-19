import { CONTACT_EMAIL, type LegalDict } from "@/lib/legal";
import { BRAND, fillBrand } from "@/lib/brand";
import { getDict } from "@/lib/i18n";
import LangSync from "./lang-sync";
import LegalLang from "./legal-lang";

type Kind = "privacy" | "terms";

function withMail(text: string) {
  const at = text.indexOf(CONTACT_EMAIL);
  if (at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <a className="legal-mail" href={`mailto:${CONTACT_EMAIL}`}>
        {CONTACT_EMAIL}
      </a>
      {text.slice(at + CONTACT_EMAIL.length)}
    </>
  );
}

export default function LegalPage({ kind, dict }: { kind: Kind; dict: LegalDict }) {
  const site = getDict(dict.code);
  const brand = BRAND;
  const doc = kind === "privacy" ? dict.privacy : dict.terms;
  const sections = doc.sections;

  const params = new URLSearchParams();
  params.set("lang", dict.code);
  const qs = `?${params.toString()}`;

  return (
    <>
      <LangSync lang={dict.code} />

      <header className="top">
        <div className="wrap top-in">
          <a className="brand" href={`/${qs}`} aria-label={brand.name}>
            <span className="mark" aria-hidden="true">
              {brand.mark}
            </span>
            <span className="brand-txt">
              <span className="brand-en">{brand.name}</span>
              <span className="brand-sub">{site.nav.sub}</span>
            </span>
          </a>
          <div className="top-right">
            <span className="live">
              <i aria-hidden="true" />
              {site.nav.live}
            </span>
            <LegalLang value={dict.code} path={`/${kind}`} />
          </div>
        </div>
      </header>

      <main className="legal">
        <section className="legal-hero">
          <div className="legal-hero-bg" aria-hidden="true" />
          <span className="legal-mark" aria-hidden="true">
            {brand.mark}
          </span>
          <div className="wrap">
            <a className="legal-back" href={`/${qs}`}>
              ← {dict.back}
            </a>
            <span className="eyebrow">
              <span className="dot" aria-hidden="true" />
              {doc.eyebrow}
            </span>
            <h1 className="legal-title">{doc.title}</h1>
            <p className="legal-lead">{fillBrand(doc.lead)}</p>
            <div className="legal-meta">
              <span className="legal-pill">{doc.updated}</span>
            </div>
            <nav className="legal-tabs" aria-label={`${dict.navPrivacy} · ${dict.navTerms}`}>
              <a className={kind === "privacy" ? "on" : ""} href={`/privacy${qs}`}>
                {dict.navPrivacy}
              </a>
              <a className={kind === "terms" ? "on" : ""} href={`/terms${qs}`}>
                {dict.navTerms}
              </a>
            </nav>
          </div>
        </section>

        <section className="wrap legal-body">
          <article className="legal-card">
            {sections.map((s, i) => (
              <section className="legal-sec" key={s.h}>
                <h2>
                  <span className="legal-n" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{fillBrand(s.h.replace(/^\d+\.\s*/, ""))}</span>
                </h2>
                {(s.p ?? []).map((t) => (
                  <p key={t}>{fillBrand(t)}</p>
                ))}
                {s.ul && (
                  <ul>
                    {s.ul.map((t) => (
                      <li key={t}>{fillBrand(t)}</li>
                    ))}
                  </ul>
                )}
                {s.p2?.map((t) => (
                  <p key={t}>{fillBrand(t)}</p>
                ))}
              </section>
            ))}
          </article>

          <aside className="legal-op">
            <h2>{dict.opTitle}</h2>
            <dl>
              <div>
                <dt>{dict.opCompany}</dt>
                <dd>{dict.companyValue}</dd>
              </div>
              <div>
                <dt>{dict.opBiz}</dt>
                <dd>293-88-02200</dd>
              </div>
              <div>
                <dt>{dict.opContact}</dt>
                <dd>{withMail(dict.opContactValue)}</dd>
              </div>
            </dl>
          </aside>
        </section>
      </main>

      <footer className="wrap">
        <a className="foot-brand" href={`/${qs}`}>
          <span className="mark" aria-hidden="true">
            {brand.mark}
          </span>
          {brand.name}
        </a>
        <div className="foot-tag">{site.footer.tagline}</div>
        <div className="foot-links">
          <a href={`/terms${qs}`}>{dict.navTerms}</a>
          <span aria-hidden="true">·</span>
          <a href={`/privacy${qs}`}>{dict.navPrivacy}</a>
        </div>
        <div className="foot-co">{site.footer.company}</div>
        <div className="foot-dis">{site.footer.disclaimer}</div>
        <div className="foot-co">{site.footer.copy}</div>
      </footer>
    </>
  );
}
