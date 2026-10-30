import { Link } from "react-router-dom";
import { LangButton, StorageNotice } from "../components/TopBar";
import { format2 } from "../engine/calc";
import { deltaFromPrevious, resultFor } from "../results";
import { findLevel, stagesFor, useApp } from "../state";
import { AverageCard, buttonClass } from "../ui/components";
import { Icon } from "../ui/Icon";

const stageIcon = { college: "book", lycee: "chart", custom: "edit" } as const;

export function Home() {
  const { state, t } = useApp();
  const lang = state.lang;
  const last = state.last;
  // a "Mes matières" level whose subjects were all removed has nothing to show
  const found = last && findLevel(state, last.stage, last.level);
  const shown = found && found.level.subjects.length > 0 ? found : null;
  const result = last && shown ? resultFor(state, last.stage, shown.level, last.trimester) : null;

  return (
    <>
      <header className="home-head">
        <div className="home-head-inner">
          <div className="home-brand">
            <LangButton />
            <img src="./moyeni-logo-on-dark.svg" alt="moyeni" className="home-logo" />
            <Link to="/about" className="head-icon-btn" aria-label={t.about}>
              <Icon name="info" size={20} />
            </Link>
          </div>
          <div className="home-hello">
            <h2>{t.hello}</h2>
            <p>{t.helloSub}</p>
          </div>
        </div>
      </header>

      <main className="page home-body">
        {last && shown && result ? (
          <>
            <AverageCard
              label={t.lastAverage(shown.level.label[lang], last.trimester)}
              value={result.average}
              display={format2(result.average)}
              delta={deltaFromPrevious(state, last.stage, shown.level, last.trimester)}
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
          {stagesFor(state).map((stage) => (
            <Link key={stage.id} className="stage-tile" to={`/select/${stage.id}`}>
              <span className="mo-tile-icon" style={{ width: 40, height: 40 }}>
                <Icon name={stageIcon[stage.id]} size={22} />
              </span>
              <strong>{stage.label[lang]}</strong>
              <span>{{ college: t.collegeSub, lycee: t.lyceeSub, custom: t.customSub }[stage.id]}</span>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}
