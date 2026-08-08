// Pipeline stages, in contract order. Section ids in app/page.tsx must match.
export const STAGES = [
  { id: "lex", label: "Lex", index: 1 },
  { id: "parse", label: "Parse", index: 2 },
  { id: "codegen", label: "Codegen", index: 3 },
  { id: "log", label: "Log", index: 4 },
  { id: "link", label: "Link", index: 5 },
] as const
