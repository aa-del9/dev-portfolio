"use client"

import { useEffect, useState } from "react"

import { STAGES } from "@/lib/stages"

/**
 * Active pipeline stage = last section whose top has passed 40% of the
 * viewport ("Lex" at the very top, "Link" at the very bottom). `settled`
 * lags by a beat so one-shot animations don't churn while scrolling
 * crosses several sections quickly.
 */
export function useActiveStage() {
  const [stage, setStage] = useState<string>(STAGES[0].label)
  const [settled, setSettled] = useState<string>(STAGES[0].label)

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("section[data-stage]"),
    )
    if (sections.length === 0) return

    let raf = 0
    const update = () => {
      raf = 0
      const doc = document.documentElement
      const atTop = window.scrollY <= 2
      const atBottom =
        window.innerHeight + window.scrollY >= doc.scrollHeight - 2
      const threshold = window.innerHeight * 0.4
      let current = sections[0].dataset.stage ?? ""
      if (atTop) {
        // keep first stage
      } else if (atBottom) {
        current = sections[sections.length - 1].dataset.stage ?? current
      } else {
        for (const section of sections) {
          if (section.getBoundingClientRect().top <= threshold) {
            current = section.dataset.stage ?? current
          }
        }
      }
      setStage(current)
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    schedule()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(() => {
    const t = setTimeout(() => setSettled(stage), 200)
    return () => clearTimeout(t)
  }, [stage])

  return { stage, settled }
}
