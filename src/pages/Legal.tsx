import { useId, useState, type ReactNode } from "react";
import { version } from "../../package.json";
import { TopBar } from "../components/TopBar";
import { college } from "../config/college";
import { CONTACT_EMAIL, LEGAL_UPDATED, legal, type Section } from "../i18n/legal";
import { useApp } from "../state";
import { Icon } from "../ui/Icon";
import { SubjectTile } from "../ui/components";

function Sections({ sections }: { sections: Section[] }) {
  return (
    <>
      {sections.map((s) => (
        <section key={s.title} className="card prose">
          <h2>{s.title}</h2>
          {s.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>
      ))}
    </>
  );
}

/** A row that opens its text in place; the chevron turns to point down while open. */
function Expandable({ label, children }: { label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={`acc ${open ? "is-open" : ""}`}>
      <button className="acc-head" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        <span>{label}</span>
        <span className="acc-chevron">
          <Icon name="chevron" size={20} flip />
        </span>
      </button>
      <div id={id} className="acc-panel" role="region" inert={!open}>
        <div className="acc-inner">{children}</div>
      </div>
    </div>
  );
}

function LegalText({ kind }: { kind: "terms" | "privacy" }) {
  const { state, t } = useApp();
  return (
    <div className="acc-body">
      <p className="muted legal-date">{t.lastUpdated(LEGAL_UPDATED[state.lang])}</p>
      {legal[state.lang][kind].map((s) => (
        <section key={s.title}>
          <h3>{s.title}</h3>
          {s.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>
      ))}
    </div>
  );
}

export function About() {
  const { state, t } = useApp();
  const lang = state.lang;
  const subjects = college.levels[0].subjects;
  const totalCoef = subjects.reduce((s, x) => s + x.coef, 0);

  return (
    <>
      <TopBar title={t.about} back="/" />
      <main className="page">
        <div className="about-hero">
          <img src="./moyeni-logo.svg" alt="moyeni" className="about-logo" />
          <p className="muted">{t.tagline}</p>
          <span className="badge">{t.version(version)}</span>
        </div>

        <h3 className="section-title">{t.howItWorks}</h3>
        <Sections sections={legal[lang].howItWorks} />

        <div className="acc-list card">
          <Expandable label={t.coefTable}>
            <ul className="coef-list acc-body">
              {subjects.map((s) => (
                <li key={s.id}>
                  <SubjectTile subjectId={s.id} size={28} />
                  <span>{s.label[lang]}</span>
                  <bdi>{s.coef}</bdi>
                </li>
              ))}
              <li className="coef-total">
                <span>{t.totalCoef}</span>
                <bdi>{totalCoef}</bdi>
              </li>
            </ul>
          </Expandable>
        </div>

        <section className="card prose prose-note">
          <h2>{t.disclaimer}</h2>
          <p>{t.disclaimerBody}</p>
        </section>

        <section className="card prose">
          <h2>{t.contact}</h2>
          <p>{t.contactBody}</p>
          <a className="email" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
        </section>

        <div className="acc-list card">
          <Expandable label={t.terms}>
            <LegalText kind="terms" />
          </Expandable>
          <Expandable label={t.privacy}>
            <LegalText kind="privacy" />
          </Expandable>
        </div>
      </main>
    </>
  );
}

export function LegalPage({ kind }: { kind: "terms" | "privacy" }) {
  const { state, t } = useApp();
  const lang = state.lang;
  return (
    <>
      <TopBar title={kind === "terms" ? t.terms : t.privacy} back="/about" />
      <main className="page">
        <p className="muted legal-date">{t.lastUpdated(LEGAL_UPDATED[lang])}</p>
        <Sections sections={legal[lang][kind]} />
        <section className="card prose">
          <h2>{t.contact}</h2>
          <a className="email" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
        </section>
      </main>
    </>
  );
}
