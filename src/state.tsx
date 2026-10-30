import { createContext, useContext, useEffect, useMemo, useReducer, useRef, type ReactNode } from "react";
import type { CustomSubject, Lang, Stage } from "./config/types";
import { college } from "./config/college";
import { customStage } from "./config/custom";
import { lycee } from "./config/lycee";
import { strings, type Strings } from "./i18n/strings";
import { emptySaved, load, save, type Last, type Saved } from "./storage/store";

/** The fixed stages, then the one holding the subjects the user added. */
export const stagesFor = (state: Saved): Stage[] => [college, lycee, customStage(state.custom)];

type Action =
  | { type: "lang"; lang: Lang }
  | { type: "last"; last: Last }
  | { type: "value"; key: string; subject: string; field: string; raw: string }
  | { type: "flag"; key: string; subject: string; flag: "exempt" | "notTaught"; on: boolean }
  | { type: "clear"; key: string }
  | { type: "addCustom"; subject: CustomSubject }
  | { type: "removeCustom"; id: string };

function reducer(state: Saved, action: Action): Saved {
  switch (action.type) {
    case "lang":
      return { ...state, lang: action.lang };
    case "last":
      return { ...state, last: action.last };
    case "value": {
      const inputs = state.grades[action.key] ?? {};
      const subject = inputs[action.subject] ?? {};
      const values = { ...subject.values, [action.field]: action.raw };
      return {
        ...state,
        grades: { ...state.grades, [action.key]: { ...inputs, [action.subject]: { ...subject, values } } },
      };
    }
    case "flag": {
      const inputs = state.grades[action.key] ?? {};
      const subject = { ...inputs[action.subject], [action.flag]: action.on };
      return { ...state, grades: { ...state.grades, [action.key]: { ...inputs, [action.subject]: subject } } };
    }
    case "addCustom":
      return { ...state, custom: [...state.custom, action.subject] };
    case "removeCustom":
      return { ...state, custom: state.custom.filter((s) => s.id !== action.id) };
    case "clear": {
      const grades = { ...state.grades };
      delete grades[action.key];
      return { ...state, grades };
    }
  }
}

interface AppContext {
  state: Saved;
  dispatch: (action: Action) => void;
  t: Strings;
  storageOk: boolean;
}

const Ctx = createContext<AppContext | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const initial = useMemo(() => load(), []);
  const [state, dispatch] = useReducer(reducer, initial ?? emptySaved());
  const storageOk = useRef(initial !== null);

  // debounced autosave
  useEffect(() => {
    if (!storageOk.current) return;
    const id = setTimeout(() => {
      storageOk.current = save(state);
    }, 300);
    return () => clearTimeout(id);
  }, [state]);

  useEffect(() => {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  }, [state.lang]);

  const value = { state, dispatch, t: strings[state.lang], storageOk: storageOk.current };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp(): AppContext {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useApp outside AppProvider");
  return ctx;
}

export function findLevel(state: Saved, stageId?: string, levelId?: string) {
  const stage = stagesFor(state).find((s) => s.id === stageId);
  const level = stage?.levels.find((l) => l.id === levelId);
  return stage && level ? { stage, level } : null;
}
