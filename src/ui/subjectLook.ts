import type { IconName } from "./Icon";

/** Tile color (a --subject-* token) and icon per subject id. Display only, kept out of the config. */
export const subjectLook: Record<string, { color: string; icon: IconName }> = {
  arabic: { color: "arabic", icon: "book" },
  french: { color: "french", icon: "letters" },
  english: { color: "english", icon: "globe" },
  math: { color: "math", icon: "sigma" },
  computer: { color: "math", icon: "monitor" },
  physics: { color: "physics", icon: "atom" },
  svt: { color: "physics", icon: "leaf" },
  technology: { color: "physics", icon: "cog" },
  history: { color: "history", icon: "clock" },
  geography: { color: "history", icon: "map" },
  islamic: { color: "history", icon: "moon" },
  civic: { color: "history", icon: "scale" },
  music: { color: "arts", icon: "music" },
  art: { color: "arts", icon: "palette" },
  theatre: { color: "arts", icon: "mask" },
  sport: { color: "arts", icon: "dumbbell" },
};

export const lookOf = (id: string) => subjectLook[id] ?? { color: "french", icon: "book" as IconName };
