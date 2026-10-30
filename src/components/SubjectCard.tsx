import type { Assessment, Subject } from "../config/types";
import { format2, isExcluded, subjectAverage, type SubjectInput } from "../engine/calc";
import { useApp } from "../state";
import { GradeField, SubjectTile, Switch } from "../ui/components";

interface Props {
  subject: Subject;
  input: SubjectInput | undefined;
  onValue: (field: string, raw: string) => void;
  onFlag: (flag: "exempt" | "notTaught", on: boolean) => void;
}

export function SubjectCard({ subject, input, onValue, onFlag }: Props) {
  const { state, t } = useApp();
  const lang = state.lang;
  const excluded = isExcluded(subject, input);
  const avg = excluded ? null : subjectAverage(subject, input);

  const renderFields = (assessments: Assessment[], prefix = "") =>
    assessments.map((a) => {
      const key = prefix + a.id;
      return (
        <GradeField
          key={key}
          label={a.label[lang]}
          weight={a.weight}
          value={input?.values?.[key] ?? ""}
          disabled={excluded}
          onChange={(raw) => onValue(key, raw)}
        />
      );
    });

  return (
    <section className={`card subject-card ${excluded ? "is-excluded" : ""}`}>
      <div className="subject-head">
        <SubjectTile subjectId={subject.id} />
        <div className="subject-head-text">
          <h2>{subject.label[lang]}</h2>
          <small>
            {t.coef} {subject.coef}
          </small>
        </div>
        <span className={`subject-avg ${avg !== null ? "has-value" : ""}`} dir="ltr" aria-label={t.average}>
          {excluded ? "—" : format2(avg)}
          <small> /20</small>
        </span>
      </div>

      {subject.parts
        ? subject.parts.map((part) => (
            <div key={part.id}>
              <p className="part-title">
                {part.label[lang]}
                {part.weight && part.weight !== 1 ? <bdi> ×{part.weight}</bdi> : null}
              </p>
              {renderFields(part.assessments, `${part.id}.`)}
            </div>
          ))
        : renderFields(subject.assessments ?? [])}

      <div className="subject-toggles">
        <Switch label={t.exempt} checked={Boolean(input?.exempt)} onChange={(on) => onFlag("exempt", on)} />
        {subject.optional && (
          <Switch label={t.notTaught} checked={Boolean(input?.notTaught)} onChange={(on) => onFlag("notTaught", on)} />
        )}
      </div>
    </section>
  );
}
