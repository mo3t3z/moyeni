import { Link } from "react-router-dom";
import { LangButton, StorageNotice } from "../components/TopBar";
import { format2 } from "../engine/calc";
import { deltaFromPrevious, resultFor } from "../results";
import { findLevel, stages, useApp } from "../state";
import { AverageCard, buttonClass } from "../ui/components";
import { Icon } from "../ui/Icon";

export function Home() {
  const { state, t } = useApp();
  const lang = state.lang;
  const last = state.last;
  const found = last && findLevel(last.stage, last.level);
  const result = last && found ? resultFor(state, last.stage, found.level, last.trimester) : null;

  return (
    <>
      <header className="home-head">
        <div className="home-head-inner">
          <div className="home-brand">
            <Link to="/about" className="head-icon-btn" aria-label={t.about}>
              <Icon name="info" size={20} />
            </Link>
            <img src="./moyeni-logo-on-dark.svg" alt="moyeni" className="home-logo" />
            <LangButton />
          </div>
          <div className="home-hello">
            <h2>{t.hello}</h2>
            <p>{t.helloSub}</p>
          </div>
        </div>
      </header>

      <main className="page home-body">
        {last && found && result ? (
          <>
            <AverageCard
              label={t.lastAverage(found.level.label[lang], last.trimester)}
              value={result.average}
              display={format2(result.average)}
              delta={deltaFromPrevious(state, last.stage, found.level, last.trimester)}
              deltaLabel={t.vsPrevious}
            />
            <Link className={buttonClass("primary", { block: true, lg: true })} to={`/grades/${last.stage}/${last.level}/${last.trimester}`}>
              <Icon name="edit" size={20} />
              {t.resume}
            </Link>
          </>
        ) : (
          <div className="home-empty">
            <span className="mo-tile-icon" style={{ width: 48, height: 48 }}>
              <Icon name="calculator" />
            </span>
            <div>
              <strong>{t.emptyTitle}</strong>
              <p className="muted" style={{ margin: 0 }}>
                {t.emptyBody}
              </p>
            </div>
          </div>
        )}

        <StorageNotice />

        <h3 className="section-title">{t.chooseStage}</h3>
        <div className="stage-grid">
          {stages.map((stage) => (
            <Link key={stage.id} className="stage-tile" to={`/select/${stage.id}`}>
              <span className="mo-tile-icon" style={{ width: 40, height: 40 }}>
                <Icon name="book" size={22} />
              </span>
              <strong>{stage.label[lang]}</strong>
              <span>{t.collegeSub}</span>
            </Link>
          ))}
          <div className="stage-tile is-disabled" aria-disabled>
            <span className="mo-tile-icon" style={{ width: 40, height: 40 }}>
              <Icon name="chart" size={22} />
            </span>
            <strong>{t.lycee}</strong>
            <span>{t.lyceeSub}</span>
            <span className="badge">{t.soon}</span>
          </div>
        </div>

        <nav className="home-footer">
          <Link to="/about">{t.about}</Link>
          <Link to="/terms">{t.terms}</Link>
          <Link to="/privacy">{t.privacy}</Link>
        </nav>
      </main>
    </>
  );
}
