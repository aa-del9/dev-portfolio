import type { RemoteConfigClientState } from "./remote-config.types"

// Fallback state when Remote Config is unreachable or a parameter is unset.
export const REMOTE_CONFIG_CLIENT_DEFAULT_STATE: RemoteConfigClientState = {
  heroSection: {
    title: "Aadel Asad",
    taglines: [
      "Frontend Engineer",
      "Vyro (Chatly)",
      "Oryns Solutions — Lead",
      "Islamabad PK",
    ],
    description:
      "Frontend engineer at Vyro, and I lead frontend at Oryns Solutions on the side. Drink a lot of tea. When something breaks, the first thing out of me is usually “why” — everything after that is just following it down. Based in Islamabad.",
  },
  stack: {
    frontend: ["Next.js", "React", "TypeScript", "Tailwind", "shadcn"],
    tools: ["Zed", "Claude Code", "git worktrees"],
    infra: ["CI/CD", "Docker", "Vercel"],
  },
  projects: [
    {
      name: "Model router",
      link: "https://github.com/aa-del9",
      org: "Vyro / Chatly",
      techs: ["Next.js", "TypeScript"],
      description:
        "model-agnostic router, picks the right AI model per request instead of hardcoding one",
    },
    {
      name: "Silent speech",
      link: "",
      org: "",
      techs: ["Kotlin", "ML", "Android"],
      description:
        "reads sign language from a live camera feed, frame by frame, turns it into text",
    },
    {
      name: "RAG file explorer",
      link: "",
      org: "",
      techs: ["Python", "RAG"],
      description:
        "searches by document content, tags, and summaries, not just filename",
    },
  ],
  // Seed dates = the day each entry was logged, not invented event dates.
  log: [
    {
      date: "2026-08-08",
      text: "Dropped Conductor.build. Token overhead wasn't worth the Mac-only lock-in — building my own orchestration setup with Claude Code instead.",
    },
    {
      date: "2026-08-08",
      text: "Shadcn and Tailwind are the default now, not a preference. Saves an argument with every handoff.",
    },
    {
      date: "2026-08-08",
      text: "Model router shipped for Chatly — routes by request type instead of hardcoding a single model.",
    },
  ],
  links: [
    { label: "email", href: "mailto:aadel.sheikh34@gmail.com" },
    { label: "github", href: "https://github.com/aa-del9" },
    { label: "linkedin", href: "https://linkedin.com/in/aadel-asad" },
    { label: "resume", href: "/Aadel_resume.pdf" },
  ],
}
