import { InkPortrait } from "@/components/ink-portrait"
import { ScrollHud } from "@/components/scroll-hud"
import { DecryptText } from "@/components/ui/decrypt-text"
import { TextUnderline } from "@/components/ui/text-underline"
import { typedObjectEntries } from "@/lib/object"
import { getRemoteConfigState } from "@/lib/remote-config"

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

export default async function Home() {
  const { client } = await getRemoteConfigState()
  const { heroSection, stack, log, links } = client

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
              <DecryptText text={heroSection.title} stagger={70} seed={3} />
            </h1>
            <p className="mt-6 font-mono text-sm leading-7 text-text-dim">
              {heroSection.taglines.map((token, i) => (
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
              {heroSection.description}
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
            {typedObjectEntries(stack).map(([key, items], i, entries) => (
              <li key={key} className="flex gap-3">
                <span aria-hidden className="text-text-dim/60 select-none">
                  {i === entries.length - 1 ? "└─" : "├─"}
                </span>
                <span className="w-20 shrink-0 text-text">{key}</span>
                <span className="text-text-dim">{items.join(" · ")}</span>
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
            {log.map((entry) => (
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
