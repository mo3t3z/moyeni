import { Link } from "react-router-dom";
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

function LinkRow({ to, label }: { to: string; label: string }) {
  return (
    <Link className="link-row" to={to}>
      <span>{label}</span>
      <Icon name="chevron" size={20} flip />
    </Link>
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

        <section className="card prose">
          <h2>{t.coefTable}</h2>
          <ul className="coef-list">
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
        </section>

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

        <div className="link-list card">
          <LinkRow to="/terms" label={t.terms} />
          <LinkRow to="/privacy" label={t.privacy} />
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
