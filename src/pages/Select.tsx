import { useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { TopBar } from "../components/TopBar";
import { gradesKey } from "../storage/store";
import { CustomSubjects } from "../components/CustomSubjects";
import { stagesFor, useApp } from "../state";
import { Button, ConfirmDialog, SegmentedControl } from "../ui/components";
import { Icon } from "../ui/Icon";
import { sectionIcon } from "../ui/subjectLook";

const TRIMESTERS = ["1", "2", "3"];

export function Select() {
  const { state, dispatch, t } = useApp();
  const navigate = useNavigate();
  const { stage: stageId } = useParams();
  const stage = stagesFor(state).find((s) => s.id === stageId);
  const last = state.last?.stage === stageId ? state.last : undefined;
  const [level, setLevel] = useState(last?.level ?? stage?.levels[0].id ?? "");
  const [trimester, setTrimester] = useState(last?.trimester ?? "1");
  const [confirming, setConfirming] = useState(false);

  if (!stage) return <Navigate to="/" replace />;
  const lang = state.lang;
  const key = gradesKey(stage.id, level, trimester);
  // year first; when that year has several sections (2ème, 3ème, bac), a section tile picks the level
  const current = stage.levels.find((lv) => lv.id === level) ?? stage.levels[0];
  const ofYear = (year: string) => stage.levels.filter((lv) => lv.short.fr === year);
  const years = stage.levels.filter((lv, i, all) => all.findIndex((o) => o.short.fr === lv.short.fr) === i);
  const sections = ofYear(current.short.fr);
  const pickYear = (id: string) => {
    const levels = ofYear(stage.levels.find((lv) => lv.id === id)!.short.fr);
    setLevel((levels.find((lv) => lv.section?.id === current.section?.id) ?? levels[0]).id);
  };
  const hasData = Boolean(state.grades[key]);
  // "Mes matières": the subject list replaces the year and section choice
  const custom = stage.id === "custom";

  const start = () => {
    dispatch({ type: "last", last: { stage: stage.id, level, trimester } });
    navigate(`/grades/${stage.id}/${level}/${trimester}`);
  };

  return (
    <>
      <TopBar title={stage.label[lang]} back="/" />
      <main className="page">
        {custom && <CustomSubjects />}
        <section className="card select-card">
          {!custom && (
            <>
              <p className="field-label">{t.level}</p>
              <SegmentedControl
                ariaLabel={t.level}
                value={sections[0].id}
                onChange={pickYear}
                options={years.map((lv) => ({ value: lv.id, label: lv.short[lang] }))}
              />
            </>
          )}

          {!custom && sections.length > 1 && (
            <>
              <p className="field-label">{t.section}</p>
              <div className="track-grid" role="radiogroup" aria-label={t.section}>
                {sections.map((lv) => {
                  const on = lv.id === current.id;
                  return (
                    <button
                      key={lv.id}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      aria-label={lv.section!.label[lang]}
                      className={`track-tile ${on ? "is-on" : ""}`}
                      onClick={() => setLevel(lv.id)}
                    >
                      <span className="track-icon" aria-hidden>
                        <Icon name={sectionIcon[lv.section!.id] ?? "book"} size={20} />
                      </span>
                      <strong>{lv.section!.label[lang]}</strong>
                    </button>
                  );
                })}
              </div>
            </>
          )}

          <p className="field-label">{t.trimester}</p>
          <SegmentedControl
            ariaLabel={t.trimester}
            value={trimester}
            onChange={setTrimester}
            options={TRIMESTERS.map((tr) => ({ value: tr, label: t.trimesterN(tr) }))}
          />
          {hasData && <p className="saved-hint">● {t.savedHint}</p>}
        </section>

        <Button lg block icon="calculator" onClick={start} disabled={custom && current.subjects.length === 0}>
          {t.start}
        </Button>
        {hasData && (
          <Button variant="danger" block icon="trash" onClick={() => setConfirming(true)}>
            {t.clear}
          </Button>
        )}
      </main>

      {confirming && (
        <ConfirmDialog
          message={t.clearConfirm}
          confirmLabel={t.confirm}
          cancelLabel={t.cancel}
          onConfirm={() => {
            dispatch({ type: "clear", key });
            setConfirming(false);
          }}
          onCancel={() => setConfirming(false)}
        />
      )}
    </>
  );
}
