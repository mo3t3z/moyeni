/** Icon names available in `Icon`. */
export type IconName =
  | "home" | "book" | "calculator" | "chart" | "settings" | "more" | "chevron" | "back" | "plus"
  | "arrow-up" | "sigma" | "atom" | "letters" | "globe" | "map" | "user" | "menu";

export interface IconProps {
  name: IconName;
  /** px, default 24 (20 in buttons, 22 in TabBar) */
  size?: number;
  /** accessible name; omit for decorative icons */
  label?: string;
  /** mirror in RTL (chevrons, arrows) */
  flip?: boolean;
  className?: string;
}

export interface ButtonProps {
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
  block?: boolean;
  /** trailing icon */
  icon?: IconName;
  disabled?: boolean;
  type?: "button" | "submit";
  onClick?: () => void;
  children: React.ReactNode;
}

export interface SegmentedControlProps {
  options: { value: string; label: string }[];
  /** controlled value; omit to let the control keep its own */
  value?: string;
  onChange?: (value: string) => void;
  ariaLabel?: string;
}

export interface GradeFieldProps {
  /** assessment name, as on the report card: «فرض مراقبة 1» */
  label: string;
  /** raw text, so "13," survives typing */
  value?: string;
  defaultValue?: string;
  onChange?: (raw: string) => void;
  /** multiplier in the trimester formula; shown as ×2 when not 1 */
  weight?: number;
  /** default 20 */
  max?: number;
  /** forced state; by default computed from value (outside 0–max) */
  invalid?: boolean;
  disabled?: boolean;
}

export type SubjectColor = "math" | "physics" | "arabic" | "french" | "english" | "history";

export interface SubjectRowProps {
  name: string;
  /** formatted average, e.g. "16.25"; null shows "—" */
  average?: string | null;
  /** default «المعدل:» */
  averageLabel?: string;
  color?: SubjectColor;
  icon?: IconName;
  /** makes the row a button with a chevron */
  onClick?: () => void;
}

export interface AverageCardProps {
  /** default «معدلك العام» */
  label?: string;
  value: number | null;
  max?: number;
  /** change since last trimester, e.g. 0.8 */
  delta?: number | null;
  /** default «مقارنة بالفصل الماضي» */
  deltaLabel?: string;
}

export interface FeatureTileProps {
  icon: IconName;
  title: string;
  subtitle?: string;
  onClick?: () => void;
}

export interface TabBarProps {
  items: { id: string; label: string; icon: IconName }[];
  value?: string;
  onChange?: (id: string) => void;
  ariaLabel?: string;
}

export interface SwitchProps {
  label?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
}
