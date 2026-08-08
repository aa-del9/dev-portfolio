"use client"

import type { ComponentPropsWithoutRef } from "react"

import { cn } from "@/lib/utils"

/**
 * Adapted from soralabs' "Text Underline" (21st.dev): CSS-only underline
 * that wipes in from the left on hover/focus. Trimmed to one variant and
 * wired to the contract tokens — resting underline is --line, the wipe is
 * --chai. Reduced motion gets a full static underline.
 */
export function TextUnderline({
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<"a">) {
  return (
    <a
      className={cn(
        "relative inline-block pb-0.5 no-underline",
        "after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:content-['']",
        "after:origin-right after:scale-x-0 after:bg-chai after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.16,1,0.3,1)]",
        "hover:after:origin-left hover:after:scale-x-100",
        "focus-visible:after:origin-left focus-visible:after:scale-x-100",
        "motion-reduce:after:scale-x-100 motion-reduce:after:transition-none",
        "before:absolute before:bottom-0 before:left-0 before:h-px before:w-full before:bg-line before:content-['']",
        className,
      )}
      {...props}
    >
      {children}
    </a>
  )
}
