"use client"

import { useState } from "react"

// Glass is parked until Aadel flips it on — uncomment this import together
// with the <ChaiGlass /> block below.
// import { ChaiGlass } from "@/components/chai-glass"
import { useActiveStage } from "@/hooks/use-active-stage"
// import { useScrollProgress } from "@/hooks/use-scroll-progress"
import { STAGES } from "@/lib/stages"

function jumpTo(id: string) {
  history.pushState(null, "", `#${id}`)
  // Scroll one frame after the click's re-render — the native fragment
  // scroll gets canceled by same-tick React updates.
  requestAnimationFrame(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches
    document.getElementById(id)?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
    })
  })
}

/**
 * Fixed chai glass + current-stage label, doubling as a table of contents:
 * hover, focus, or tap expands the stage list; clicking a stage scrolls to
 * its section. Sits bottom-right — where build status lives in an editor
 * status bar, and where a glass rests on the desk. The stage list expands
 * upward from it. The label is plain text (no scramble — it churned during
 * scrolling); it swaps once the stage has settled.
 */
export function ScrollHud() {
  // const progress = useScrollProgress()
  const { stage, settled } = useActiveStage()
  const [open, setOpen] = useState(false)

  return (
    <nav
      aria-label="Sections"
      className="fixed right-6 bottom-5 z-10 flex flex-col items-center gap-2 max-sm:right-4 max-sm:bottom-4"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false)
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false)
      }}
    >
      <ul
        id="stage-toc"
        hidden={!open}
        className="mb-1 flex flex-col items-end gap-1.5 self-end"
      >
        {STAGES.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              aria-current={stage === s.label ? "true" : undefined}
              onClick={(e) => {
                e.preventDefault()
                setOpen(false)
                jumpTo(s.id)
              }}
              className={`font-mono text-[11px] tracking-[0.15em] transition-colors ${
                stage === s.label
                  ? "text-chai"
                  : "text-text-dim hover:text-text"
              }`}
            >
              0{s.index} · {s.label}
            </a>
          </li>
        ))}
      </ul>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="stage-toc"
        onClick={() => setOpen(true)}
        // min 44px hit area even while the glass is parked and the button
        // is only the stage label
        className="flex min-h-11 min-w-11 flex-col items-center justify-center gap-1.5"
      >
        {/* <ChaiGlass
          level={1 - progress}
          className="h-24 w-auto max-sm:h-16"
        /> */}
        <span
          aria-hidden
          className="text-text-dim font-mono text-[10px] tracking-[0.2em]"
        >
          {settled}
        </span>
      </button>
    </nav>
  )
}
