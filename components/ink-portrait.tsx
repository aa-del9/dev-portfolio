import { cn } from "@/lib/utils"
import { PORTRAIT_PATH, PORTRAIT_VIEWBOX } from "@/lib/portrait-path"

/**
 * Ink-style portrait: a single potrace-traced vector path from Aadel's
 * PNG (see scripts/trace-portrait.mjs), rendered in the chai accent.
 * Crisp at any size, no runtime image processing. No entrance animation —
 * it just appears (reveal wipe removed per Aadel, 2026-08-08). To swap
 * the art: replace public/portrait.png and re-run
 * `node scripts/trace-portrait.mjs`.
 */
export function InkPortrait({
  alt,
  className,
}: {
  alt: string
  className?: string
}) {
  return (
    <svg
      viewBox={PORTRAIT_VIEWBOX}
      role="img"
      aria-label={alt}
      className={cn("w-full", className)}
    >
      <path d={PORTRAIT_PATH} fill="var(--chai)" fillRule="evenodd" />
    </svg>
  )
}
