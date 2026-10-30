import { useId, type ButtonHTMLAttributes, type KeyboardEvent, type ReactNode } from "react";
import { fieldState } from "../engine/calc";
import { Icon, type IconName } from "./Icon";
import { lookOf } from "./subjectLook";

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

type Variant = "primary" | "secondary" | "ghost" | "danger";

/** Class string for a Button, also used on router <Link>s. */
export const buttonClass = (variant: Variant = "primary", opts: { lg?: boolean; block?: boolean } = {}) =>
  cx("mo-btn", `mo-btn--${variant}`, opts.lg && "mo-btn--lg", opts.block && "mo-btn--block");

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  lg?: boolean;
  block?: boolean;
  icon?: IconName;
}

export function Button({ variant, lg, block, icon, children, className, type = "button", ...rest }: ButtonProps) {
  return (
    <button type={type} className={cx(buttonClass(variant, { lg, block }), className)} {...rest}>
      {icon && <Icon name={icon} size={20} />}
      {children}
    </button>
  );
}

interface SegmentedProps {
  options: { value: string; label: ReactNode }[];
  value: string;
  onChange: (value: string) => void;
  ariaLabel: string;
}

export function SegmentedControl({ options, value, onChange, ariaLabel }: SegmentedProps) {
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
    let step = 0;
    if (e.key === "ArrowRight") step = rtl ? -1 : 1;
    if (e.key === "ArrowLeft") step = rtl ? 1 : -1;
    if (!step) return;
    e.preventDefault();
    const next = (i + step + options.length) % options.length;
    onChange(options[next].value);
    (e.currentTarget.parentElement?.children[next] as HTMLElement | undefined)?.focus();
  };

  return (
    <div className="mo-seg" role="radiogroup" aria-label={ariaLabel}>
      {options.map((o, i) => {
        const on = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            className={cx("mo-seg__opt", on && "is-on")}
            onClick={() => onChange(o.value)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

interface GradeFieldProps {
  label: string;
  weight: number;
  value: string;
  disabled?: boolean;
  onChange: (raw: string) => void;
}

export function GradeField({ label, weight, value, disabled, onChange }: GradeFieldProps) {
  const id = useId();
  const invalid = fieldState(value) === "invalid";
  return (
    <div className={cx("mo-grade", invalid && "is-invalid")}>
      <label htmlFor={id} className="mo-grade__label">
        {label}
        {weight !== 1 && <span className="mo-grade__weight">×{weight}</span>}
      </label>
      <div className="mo-grade__box">
        <input
          id={id}
          className="mo-grade__input"
          type="text"
          inputMode="decimal"
          autoComplete="off"
          maxLength={5}
          placeholder="—"
          value={value}
          disabled={disabled}
          aria-invalid={invalid || undefined}
          onChange={(e) => onChange(e.target.value.replace(/[^\d.,]/g, ""))}
        />
        <span className="mo-grade__max">/20</span>
      </div>
    </div>
  );
}

export function SubjectTile({ subjectId, size = 44 }: { subjectId: string; size?: number }) {
  const look = lookOf(subjectId);
  return (
    <span
      className="mo-tile-icon"
      style={{ background: `var(--subject-${look.color})`, width: size, height: size }}
      aria-hidden
    >
      <Icon name={look.icon} size={size >= 44 ? 24 : 20} />
    </span>
  );
}

interface SwitchProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function Switch({ label, checked, onChange }: SwitchProps) {
  const id = useId();
  return (
    <div className="mo-switch-row">
      <label htmlFor={id} className="mo-switch-row__label">
        {label}
      </label>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        className={cx("mo-switch", checked && "is-on")}
        onClick={() => onChange(!checked)}
      >
        <span className="mo-switch__thumb" />
      </button>
    </div>
  );
}

interface ConfirmDialogProps {
  message: string;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({ message, confirmLabel, cancelLabel, onConfirm, onCancel }: ConfirmDialogProps) {
  return (
    <div className="modal-backdrop" onClick={onCancel}>
      <div className="modal card" role="dialog" aria-modal onClick={(e) => e.stopPropagation()}>
        <p>{message}</p>
        <div className="actions">
          <Button variant="secondary" onClick={onCancel}>
            {cancelLabel}
          </Button>
          <Button variant="danger" onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}

interface AverageCardProps {
  label: string;
  /** already rounded display string, or null */
  value: number | null;
  display: string;
  delta?: number | null;
  deltaLabel?: string;
  footer?: ReactNode;
}

export function AverageCard({ label, value, display, delta, deltaLabel, footer }: AverageCardProps) {
  const r = 26;
  const c = 2 * Math.PI * r;
  const p = value === null ? 0 : Math.max(0, Math.min(1, value / 20));
  return (
    <section className="mo-avg">
      <div className="mo-avg__main">
        <span className="mo-avg__label">{label}</span>
        <span className="mo-avg__value" dir="ltr">
          <bdi className={cx("mo-avg__num", value !== null && value < 10 && "is-low")}>{display}</bdi>
          <span className="mo-avg__max"> /20</span>
        </span>
        {delta != null && (
          <span className="mo-avg__delta">
            <span className={cx("mo-avg__chip", delta < 0 && "is-down")}>
              <Icon name="arrow-up" size={16} className={delta < 0 ? "mo-icon--down" : undefined} />
              <bdi>
                {delta > 0 ? "+" : delta < 0 ? "−" : ""}
                {Math.abs(delta).toFixed(2)}
              </bdi>
            </span>
            {deltaLabel}
          </span>
        )}
        {footer}
      </div>
      <svg className="mo-ring" width={72} height={72} viewBox="0 0 72 72" aria-hidden>
        <circle className="mo-ring__track" cx={36} cy={36} r={r} />
        <circle
          className="mo-ring__arc"
          cx={36}
          cy={36}
          r={r}
          strokeDasharray={`${c * p} ${c}`}
          transform="rotate(-90 36 36)"
        />
      </svg>
    </section>
  );
}
