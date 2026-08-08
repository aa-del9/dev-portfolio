import { InkPortrait } from "@/components/ink-portrait"
import { ScrollHud } from "@/components/scroll-hud"
import { DecryptText } from "@/components/ui/decrypt-text"
import { TextUnderline } from "@/components/ui/text-underline"

const roleTokens = [
  "Frontend Engineer",
  "Vyro (Chatly)",
  "Oryns Solutions — Lead",
  "Islamabad PK",
]

const stack = [
  {
    branch: "├─",
    key: "frontend",
    items: "Next.js · React · TypeScript · Tailwind · shadcn",
  },
  { branch: "├─", key: "tools", items: "Zed · Claude Code · git worktrees" },
  { branch: "└─", key: "infra", items: "CI/CD · Docker · Vercel" },
]

const projects = [
  {
    name: "Model router",
    status: "shipped",
    org: "Vyro / Chatly",
    tags: "Next.js · TypeScript",
    description:
      "model-agnostic router, picks the right AI model per request instead of hardcoding one",
  },
  {
    name: "Silent speech",
    status: "personal",
    org: null,
    tags: "Kotlin · ML · Android",
    description:
      "reads sign language from a live camera feed, frame by frame, turns it into text",
  },
  {
    name: "RAG file explorer",
    status: "personal",
    org: null,
    tags: "Python · RAG",
    description:
      "searches by document content, tags, and summaries, not just filename",
  },
]

// Seed dates = the day each entry was logged, not invented event dates.
const logEntries = [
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
]

const links = [
  { label: "email", href: "mailto:aadel.sheikh34@gmail.com" },
  { label: "github", href: "https://github.com/aa-del9" },
  { label: "linkedin", href: "https://linkedin.com/in/aadel-asad" },
  { label: "resume", href: "/Aadel_resume.pdf" },
]

function Section({
  id,
  stage,
  tag,
  children,
}: {
  id: string
  stage: string
  tag: string
  children: React.ReactNode
}) {
  return (
    <section
      id={id}
      data-stage={stage}
      className="mt-24 border-t border-line pt-10 lg:grid lg:grid-cols-[180px_1fr] lg:gap-12"
    >
      <h2 className="font-mono text-xs tracking-[0.25em] text-text-dim lg:sticky lg:top-24 lg:self-start">
        {tag}
      </h2>
      <div className="mt-6 max-w-2xl lg:mt-0">{children}</div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <ScrollHud />

      <main className="mx-auto max-w-5xl px-6 pb-24">
        <section
          id="lex"
          data-stage="Lex"
          className="grid gap-12 pt-32 lg:grid-cols-[1fr_300px] lg:gap-16"
        >
          <div>
            <p className="font-mono text-xs tracking-[0.25em] text-text-dim">
              01 · Lex
            </p>
            <h1 className="mt-6 font-mono text-5xl font-medium tracking-tight text-text sm:text-6xl">
              <DecryptText text="Aadel Asad" stagger={70} seed={3} />
            </h1>
            <p className="mt-6 font-mono text-sm leading-7 text-text-dim">
              {roleTokens.map((token, i) => (
                <span key={token}>
                  {i > 0 && (
                    <span aria-hidden className="mx-2 text-text-dim/50">
                      ·
                    </span>
                  )}
                  <span className="whitespace-nowrap">{token}</span>
                </span>
              ))}
            </p>
            <p className="mt-10 max-w-prose font-serif text-lg leading-8 text-text-dim">
              Frontend engineer at Vyro, and I lead frontend at Oryns
              Solutions on the side. Drink a lot of tea. When something
              breaks, the first thing out of me is usually &ldquo;why&rdquo; —
              everything after that is just following it down. Based in
              Islamabad.
            </p>
          </div>
          <InkPortrait
            alt="Ink portrait of Aadel Asad"
            className="max-w-[260px] justify-self-start lg:mt-9 lg:max-w-[300px] lg:justify-self-end"
          />
        </section>

        <Section id="parse" stage="Parse" tag="02 · Parse">
          <ul className="space-y-2 font-mono text-sm leading-7">
            <li className="text-text">stack</li>
            {stack.map((row) => (
              <li key={row.key} className="flex gap-3">
                <span aria-hidden className="text-text-dim/60 select-none">
                  {row.branch}
                </span>
                <span className="w-20 shrink-0 text-text">{row.key}</span>
                <span className="text-text-dim">{row.items}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="codegen" stage="Codegen" tag="03 · Codegen">
          <div>
            {projects.map((project) => (
              <article
                key={project.name}
                className="border-t border-line py-6 first:border-t-0 first:pt-0"
              >
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="font-mono text-base text-text">
                    {project.name}
                  </h3>
                  <span
                    className={`font-mono text-xs ${
                      project.status === "shipped"
                        ? "text-chai"
                        : "text-text-dim"
                    }`}
                  >
                    {project.status}
                  </span>
                  {project.org && (
                    <span className="font-mono text-xs text-text-dim">
                      {project.org}
                    </span>
                  )}
                </div>
                <p className="mt-2 font-mono text-sm leading-6 text-text-dim">
                  {project.description}
                </p>
                <p className="mt-3 font-mono text-xs text-text-dim/70">
                  {project.tags}
                </p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="log" stage="Log" tag="04 · Log">
          <ol className="space-y-8">
            {logEntries.map((entry) => (
              <li key={entry.text}>
                <time
                  dateTime={entry.date}
                  className="font-mono text-xs text-text-dim"
                >
                  {entry.date}
                </time>
                <p className="mt-1.5 max-w-prose font-serif text-[17px] leading-7 text-text">
                  {entry.text}
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-10 font-mono text-sm text-sage">
            {
              "// not a blog. this grows when something happens, not on a schedule."
            }
          </p>
        </Section>

        <Section id="link" stage="Link" tag="05 · Link">
          <ul className="flex flex-wrap gap-x-8 gap-y-3 font-mono text-sm">
            {links.map((link) => (
              <li key={link.label}>
                <TextUnderline
                  href={link.href}
                  className="text-text"
                  {...(link.href.startsWith("http")
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                >
                  {link.label}
                </TextUnderline>
              </li>
            ))}
          </ul>
        </Section>

        <footer className="mt-24 border-t border-line pt-6">
          <p className="font-mono text-xs text-text-dim">Aadel Asad · 2026</p>
        </footer>
      </main>
    </>
  )
}
