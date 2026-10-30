import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { SubjectCard } from "../components/SubjectCard";
import { StorageNotice, TopBar } from "../components/TopBar";
import { format2, subjectsFor, trimesterAverage } from "../engine/calc";
import { gradesKey } from "../storage/store";
import { findLevel, useApp } from "../state";
import { buttonClass } from "../ui/components";

export function Grades() {
  const { state, dispatch, t } = useApp();
  const { stage: stageId = "", level: levelId = "", trimester = "" } = useParams();
  const found = findLevel(state, stageId, levelId);
  const valid = found && ["1", "2", "3"].includes(trimester);
  const key = gradesKey(stageId, levelId, trimester);

  useEffect(() => {
    if (valid) dispatch({ type: "last", last: { stage: stageId, level: levelId, trimester } });
  }, [valid, stageId, levelId, trimester, dispatch]);

  if (!valid) return <Navigate to="/" replace />;
  const { stage, level } = found;
  const inputs = state.grades[key] ?? {};
  const subjects = subjectsFor(level, trimester);
  const result = trimesterAverage(subjects, inputs);

  return (
    <>
      <TopBar title={`${level.label[state.lang]} · ${t.trimesterN(trimester)}`} back={`/select/${stage.id}`} />
      <main className="page page-with-bar">
        <StorageNotice />
        {subjects.map((subject) => (
          <SubjectCard
            key={subject.id}
            subject={subject}
            input={inputs[subject.id]}
            onValue={(field, raw) => dispatch({ type: "value", key, subject: subject.id, field, raw })}
            onFlag={(flag, on) => dispatch({ type: "flag", key, subject: subject.id, flag, on })}
          />
        ))}
      </main>

      <footer className="result-bar">
        {result.average !== null ? (
          <Link className={buttonClass("primary", { block: true, lg: true })} to={`/result/${stage.id}/${level.id}/${trimester}`}>
            <span>{t.showResult}</span>
            <strong className="bar-avg">{format2(result.average)}</strong>
          </Link>
        ) : (
          <div className="bar-status">
            {result.missing > 0 && <span>{t.remaining(result.missing)}</span>}
            {result.invalid > 0 && <span className="text-error">{t.invalid(result.invalid)}</span>}
          </div>
        )}
      </footer>
    </>
  );
}
