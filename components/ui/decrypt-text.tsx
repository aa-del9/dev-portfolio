"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Adapted from rmahammad's "Decrypt Text" (21st.dev, MIT, motiq.dev).
 * Trimmed to this site's needs: runs once, no loop, no terminal variant,
 * colors wired to the contract tokens (scramble = --text-dim, flash = --chai,
 * settled = inherited color). SSR and screen readers always get the real
 * string; reduced motion renders it static.
 */

const GLYPH_POOL = "#%&@$?!*+=/{}[]<>~^"
const CYCLE_SPREAD = 35
const FLASH_MS = 420

/** mulberry32 — deterministic, no Math.random at render (SSR-stable). */
function makeRng(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const REDUCED_MQ = "(prefers-reduced-motion: reduce)"

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_MQ)
  mq.addEventListener("change", onChange)
  return () => mq.removeEventListener("change", onChange)
}

function useReducedMotion(): boolean {
  return React.useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MQ).matches,
    () => false,
  )
}

interface CharItem {
  i: number
  ch: string
}

export interface DecryptTextProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  text: string
  /** Glyph cycle floor in ms. */
  speed?: number
  /** Per-character lock-in stagger in ms. */
  stagger?: number
  /** Delay before the first character can lock, in ms. */
  startDelay?: number
  /** Random spread on each character's lock time (± ms). */
  jitter?: number
  seed?: number
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div"
  onDecrypted?: () => void
}

export function DecryptText({
  text,
  speed = 45,
  stagger = 55,
  startDelay = 250,
  jitter = 120,
  seed = 1,
  as: Tag = "span",
  onDecrypted,
  className,
  ...rest
}: DecryptTextProps) {
  const charRefs = React.useRef<Array<HTMLSpanElement | null>>([])
  const rafRef = React.useRef<number | null>(null)
  const playedRef = React.useRef(false)
  const onDecryptedRef = React.useRef(onDecrypted)
  React.useEffect(() => {
    onDecryptedRef.current = onDecrypted
  })

  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, "")
  const scope = `dt-${uid}`
  const reduced = useReducedMotion()

  // Words keep their glyphs together so the line wraps on word boundaries.
  const words = React.useMemo(() => {
    const out: CharItem[][] = []
    let i = 0
    for (const word of text.split(" ")) {
      const item: CharItem[] = []
      for (const ch of Array.from(word)) {
        item.push({ i, ch })
        i += 1
      }
      out.push(item)
    }
    return out
  }, [text])

  React.useLayoutEffect(() => {
    if (reduced || playedRef.current) return
    playedRef.current = true

    const cells = charRefs.current.filter(
      (el): el is HTMLSpanElement => el !== null,
    )
    if (cells.length === 0) return

    const rng = makeRng(seed)
    const lockAt = new Float64Array(cells.length)
    const nextAt = new Float64Array(cells.length)
    const locked = new Uint8Array(cells.length)
    cells.forEach((el, idx) => {
      lockAt[idx] = startDelay + idx * stagger + (rng() * 2 - 1) * jitter
      el.dataset.state = "scramble"
      el.textContent = GLYPH_POOL.charAt((rng() * GLYPH_POOL.length) | 0)
    })

    let remaining = cells.length
    const t0 = performance.now()

    const frame = () => {
      const now = performance.now() - t0
      for (let idx = 0; idx < cells.length; idx += 1) {
        if (locked[idx]) continue
        const el = cells[idx]
        if (now >= lockAt[idx]) {
          el.textContent = el.dataset.char ?? ""
          el.dataset.state = "lock"
          locked[idx] = 1
          remaining -= 1
        } else if (now >= nextAt[idx]) {
          el.textContent = GLYPH_POOL.charAt((rng() * GLYPH_POOL.length) | 0)
          nextAt[idx] = now + speed + rng() * CYCLE_SPREAD
        }
      }
      if (remaining <= 0) {
        rafRef.current = null
        onDecryptedRef.current?.()
        return
      }
      rafRef.current = requestAnimationFrame(frame)
    }
    rafRef.current = requestAnimationFrame(frame)

    return () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current)
    }
  }, [reduced, seed, speed, stagger, startDelay, jitter])

  const css = `
.${scope} [data-char][data-state="scramble"]{color:var(--text-dim);}
.${scope} [data-char][data-state="lock"]{animation:${scope}-flash ${FLASH_MS}ms cubic-bezier(.2,0,0,1);}
@keyframes ${scope}-flash{0%{color:var(--chai);}100%{color:currentColor;}}
@media (prefers-reduced-motion: reduce){.${scope} [data-char][data-state="lock"]{animation:none;}}
`

  let cursor = -1
  return (
    <Tag className={cn(scope, className)} {...rest}>
      <style>{css}</style>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="select-none">
        {words.map((word, w) => (
          <React.Fragment key={w}>
            <span className="inline-block whitespace-pre">
              {word.map((item) => {
                cursor += 1
                const at = cursor
                return (
                  <span
                    key={item.i}
                    data-char={item.ch}
                    data-state="plain"
                    ref={(el) => {
                      charRefs.current[at] = el
                    }}
                  >
                    {item.ch}
                  </span>
                )
              })}
            </span>
            {w < words.length - 1 ? " " : null}
          </React.Fragment>
        ))}
      </span>
    </Tag>
  )
}
