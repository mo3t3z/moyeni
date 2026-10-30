import { useState, type FormEvent } from "react";
import { customKinds } from "../config/custom";
import type { CustomKind } from "../config/types";
import { parseGrade } from "../engine/calc";
import { useApp } from "../state";
import { Button, SegmentedControl, SubjectTile } from "../ui/components";
import { Icon } from "../ui/Icon";

/** Lists the user's own subjects and adds new ones with a name, a coefficient and a formula. */
export function CustomSubjects() {
  const { state, dispatch, t } = useApp();
  const [name, setName] = useState("");
  const [coef, setCoef] = useState("1");
  const [kind, setKind] = useState<CustomKind>("average");

  // a coefficient follows the same 0–20 rule as a grade, but must be above 0
  const coefValue = parseGrade(coef);
  const valid = name.trim() !== "" && coefValue !== null && coefValue > 0;

  const add = (e: FormEvent) => {
    e.preventDefault();
    if (!valid) return;
    const id = `c${Date.now().toString(36)}`;
    dispatch({ type: "addCustom", subject: { id, name: name.trim(), coef: coefValue, kind } });
    setName("");
    setCoef("1");
  };

  return (
    <section className="card select-card">
      <p className="field-label">{t.subjects}</p>
      {state.custom.length === 0 ? (
        <p className="muted custom-empty">{t.noCustom}</p>
      ) : (
        <ul className="custom-list">
          {state.custom.map((s) => (
            <li key={s.id}>
              <SubjectTile subjectId={s.id} size={32} />
              <div className="custom-text">
                <strong>{s.name}</strong>
                <small>
                  {t.coef} {s.coef} · {t.kinds[s.kind]}
                </small>
              </div>
              <button
                type="button"
                className="icon-btn"
                aria-label={t.remove(s.name)}
                onClick={() => dispatch({ type: "removeCustom", id: s.id })}
              >
                <Icon name="trash" size={20} />
              </button>
            </li>
          ))}
        </ul>
      )}

      <form className="custom-form" onSubmit={add}>
        <div className="custom-row">
          <label className="custom-field custom-name">
            <span>{t.subjectName}</span>
            <input className="text-input" value={name} maxLength={40} onChange={(e) => setName(e.target.value)} />
          </label>
          <label className="custom-field custom-coef">
            <span>{t.coef}</span>
            <input
              className="text-input"
              inputMode="decimal"
              value={coef}
              aria-invalid={coef !== "" && !(coefValue && coefValue > 0)}
              onChange={(e) => setCoef(e.target.value)}
            />
          </label>
        </div>
        <span className="custom-field">
          <span>{t.kind}</span>
        </span>
        <SegmentedControl
          ariaLabel={t.kind}
          value={kind}
          onChange={(v) => setKind(v as CustomKind)}
          options={customKinds.map((k) => ({ value: k, label: t.kinds[k] }))}
        />
        <Button type="submit" variant="secondary" block icon="edit" disabled={!valid}>
          {t.addSubject}
        </Button>
      </form>
    </section>
  );
}
