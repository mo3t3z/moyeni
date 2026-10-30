import { useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { TopBar } from "../components/TopBar";
import { gradesKey } from "../storage/store";
import { stages, useApp } from "../state";
import { Button, SegmentedControl } from "../ui/components";

const TRIMESTERS = ["1", "2", "3"];

export function Select() {
  const { state, dispatch, t } = useApp();
  const navigate = useNavigate();
  const { stage: stageId } = useParams();
  const stage = stages.find((s) => s.id === stageId);
  const last = state.last?.stage === stageId ? state.last : undefined;
  const [level, setLevel] = useState(last?.level ?? stage?.levels[0].id ?? "");
  const [trimester, setTrimester] = useState(last?.trimester ?? "1");

  if (!stage) return <Navigate to="/" replace />;
  const lang = state.lang;
  const hasData = Boolean(state.grades[gradesKey(stage.id, level, trimester)]);

  const start = () => {
    dispatch({ type: "last", last: { stage: stage.id, level, trimester } });
    navigate(`/grades/${stage.id}/${level}/${trimester}`);
  };

  return (
    <>
      <TopBar title={stage.label[lang]} back="/" />
      <main className="page">
        <section className="card select-card">
          <p className="field-label">{t.level}</p>
          <SegmentedControl
            ariaLabel={t.level}
            value={level}
            onChange={setLevel}
            options={stage.levels.map((lv) => ({ value: lv.id, label: t.levelShort(lv.id) }))}
          />

          <p className="field-label">{t.trimester}</p>
          <SegmentedControl
            ariaLabel={t.trimester}
            value={trimester}
            onChange={setTrimester}
            options={TRIMESTERS.map((tr) => ({ value: tr, label: t.trimesterN(tr) }))}
          />
          {hasData && <p className="saved-hint">● {t.savedHint}</p>}
        </section>

        <Button lg block icon="calculator" onClick={start}>
          {t.start}
        </Button>
      </main>
    </>
  );
}
