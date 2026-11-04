export const layout = {
  section: "px-6 py-24",
  sectionAlt: "bg-surface px-6 py-24",
  container: "mx-auto max-w-6xl",
  containerWide: "mx-auto max-w-7xl",
};

export const typography = {
  label:
    "font-mono text-xs font-bold uppercase tracking-[0.35em] text-muted-light",
  heading:
    "mt-5 text-4xl font-extrabold leading-tight tracking-tight text-foreground md:text-5xl",
  sectionHeading:
    "text-4xl font-extrabold tracking-tight text-foreground md:text-5xl",
  subheading: "text-2xl font-extrabold tracking-tight text-foreground",
  cardTitle: "text-xl font-extrabold tracking-tight text-foreground",
  body: "font-mono text-base leading-8 text-muted",
  bodyLarge: "font-mono text-lg leading-8 text-muted",
  small: "font-mono text-[11px] uppercase tracking-[0.25em] text-muted-light",
};

export const card = {
  base: "border border-border bg-card",
  soft: "border border-border bg-surface",
  hover:
    "transition duration-300 hover:-translate-y-1 hover:bg-surface hover:shadow-xl",
};

export const tag = {
  base:
    "border border-border bg-surface px-3 py-1 font-mono text-[11px] font-semibold text-muted",
  inverse:
    "bg-foreground px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-background",
};

export const button = {
  primary:
    "bg-foreground px-7 py-3 text-sm font-bold text-background transition hover:opacity-80",
  secondary:
    "border border-border px-7 py-3 text-sm font-bold text-foreground transition hover:border-foreground",
  nav:
    "border border-border px-5 py-2 text-sm font-semibold text-foreground transition hover:border-foreground hover:bg-foreground hover:text-background",
};