import { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { TopBar } from "../components/TopBar";
import { format2, isExcluded } from "../engine/calc";
import { deltaFromPrevious, resultFor } from "../results";
import { gradesKey } from "../storage/store";
import { findLevel, useApp } from "../state";
import { AverageCard, Button, buttonClass, SubjectTile } from "../ui/components";
import { Icon } from "../ui/Icon";

export function Result() {
  const { state, dispatch, t } = useApp();
  const navigate = useNavigate();
  const [confirming, setConfirming] = useState(false);
  const { stage: stageId = "", level: levelId = "", trimester = "" } = useParams();
  const found = findLevel(stageId, levelId);

  if (!found || !["1", "2", "3"].includes(trimester)) return <Navigate to="/" replace />;
  const { stage, level } = found;
  const lang = state.lang;
  const key = gradesKey(stageId, levelId, trimester);
  const inputs = state.grades[key] ?? {};
  const result = resultFor(state, stage.id, level, trimester);
  const gradesPath = `/grades/${stage.id}/${level.id}/${trimester}`;

  const clear = () => {
    dispatch({ type: "clear", key });
    navigate(gradesPath, { replace: true });
  };

  return (
    <>
      <TopBar title={`${level.label[lang]} · ${t.trimesterN(trimester)}`} back={gradesPath} />
      <main className="page">
        <AverageCard
          label={t.generalAverage}
          value={result.average}
          display={format2(result.average)}
          delta={deltaFromPrevious(state, stage.id, level, trimester)}
          deltaLabel={t.vsPrevious}
          footer={
            <span className="muted" style={{ fontSize: 12 }}>
              {t.totalCoef}: {result.totalCoef}
            </span>
          }
        />

        {result.average === null && <p className="notice">{t.incomplete}</p>}

        <h3 className="section-title">{t.details}</h3>
        <div className="result-list">
          {level.subjects.map((subject) => {
            const input = inputs[subject.id];
            const excluded = isExcluded(subject, input);
            const avg = result.perSubject[subject.id] ?? null;
            return (
              <div key={subject.id} className={`result-row ${excluded ? "is-excluded" : ""}`}>
                <SubjectTile subjectId={subject.id} size={40} />
                <div className="result-row-text">
                  <strong>{subject.label[lang]}</strong>
                  <small>
                    {excluded
                      ? `${t.coef} ${subject.coef}`
                      : t.coefTotal(subject.coef, avg === null ? "—" : format2(avg * subject.coef))}
                  </small>
                </div>
                <span className={`result-row-avg ${avg !== null && avg < 10 ? "is-low" : ""}`}>
                  {excluded ? (input?.exempt ? t.exempt : t.notTaught) : format2(avg)}
                </span>
              </div>
            );
          })}
        </div>

        <div className="actions">
          <Link className={buttonClass("secondary")} to={gradesPath}>
            <Icon name="edit" size={20} />
            {t.edit}
          </Link>
          <Button variant="danger" icon="trash" onClick={() => setConfirming(true)}>
            {t.clear}
          </Button>
        </div>
      </main>

      {confirming && (
        <div className="modal-backdrop" onClick={() => setConfirming(false)}>
          <div className="modal card" role="dialog" aria-modal onClick={(e) => e.stopPropagation()}>
            <p>{t.clearConfirm}</p>
            <div className="actions">
              <Button variant="secondary" onClick={() => setConfirming(false)}>
                {t.cancel}
              </Button>
              <Button variant="danger" onClick={clear}>
                {t.confirm}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
