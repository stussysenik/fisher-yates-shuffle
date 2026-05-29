export type ThemeId =
  | "minimal"
  | "cartoon"
  | "blueprint"
  | "velvet"
  | "signal";

export type ThemeSpec = {
  id: ThemeId;
  label: string;
  strap: string;
  rationale: string;
  motion: {
    layout: {
      type: "spring";
      stiffness: number;
      damping: number;
      mass: number;
    };
    lift: number;
    tilt: number;
    duration: number;
  };
};

export const THEMES: ThemeSpec[] = [
  {
    id: "minimal",
    label: "Minimal",
    strap: "paper, stripped, exact",
    rationale: "Quiet card treatment for the most analytical read.",
    motion: {
      layout: { type: "spring", stiffness: 260, damping: 30, mass: 0.8 },
      lift: 0,
      tilt: 0,
      duration: 0.12,
    },
  },
  {
    id: "cartoon",
    label: "Cartoon",
    strap: "thick outline, loud edges",
    rationale: "Playful card treatment without changing the debugger shell.",
    motion: {
      layout: { type: "spring", stiffness: 210, damping: 22, mass: 0.9 },
      lift: 0,
      tilt: 0,
      duration: 0.2,
    },
  },
  {
    id: "blueprint",
    label: "Blueprint",
    strap: "cyan drafting card",
    rationale: "Technical card material for a lab-like read.",
    motion: {
      layout: { type: "spring", stiffness: 300, damping: 30, mass: 0.72 },
      lift: 0,
      tilt: 0,
      duration: 0.1,
    },
  },
  {
    id: "velvet",
    label: "Velvet",
    strap: "formal, tactile, dressy",
    rationale: "A richer material pass for presentation mode.",
    motion: {
      layout: { type: "spring", stiffness: 220, damping: 24, mass: 0.86 },
      lift: 0,
      tilt: 0,
      duration: 0.16,
    },
  },
  {
    id: "signal",
    label: "Signal",
    strap: "terminal, control-room, sharp",
    rationale: "The densest card skin, tuned for a quant-console feel.",
    motion: {
      layout: { type: "spring", stiffness: 280, damping: 24, mass: 0.75 },
      lift: 0,
      tilt: 0,
      duration: 0.1,
    },
  },
];

export const THEME_MAP = Object.fromEntries(
  THEMES.map((theme) => [theme.id, theme]),
) as Record<ThemeId, ThemeSpec>;
