"use client"

import { useId } from "react"

import { cn } from "@/lib/utils"

/**
 * Cutting chai glass — realistic render. One consistent projection
 * (near-frontal, slight top view: every horizontal edge is an ellipse at
 * the same ratio), one light source (upper left). Realism comes from:
 * cylinder shading on the tea (dark edges, specular band left of center),
 * a fading highlight streak on the front wall, cut-glass facets on the
 * lower half, a thick refractive base slug that traps a darker slug of
 * tea, and a ground shadow so the glass rests on something.
 *
 * Colors: contract chai tokens only, plus neutral white/black rgba for
 * glass and shade. `level` 1 = full, 0 = empty. Size via className
 * (e.g. h-24 w-auto) — the svg has no fixed width/height.
 */

const VB_W = 100
const VB_H = 124
const CX = 50

const RIM_Y = 12
const RIM_RX = 31
const BASE_Y = 108
const BASE_RX = 22.5
const WALL = 3.2
/** Interior floor — everything below is solid glass (the base slug). */
const FLOOR_Y = 93
const FILL_TOP = 21
/** Ellipse ratio: ry = rx * K, identical for every horizontal edge. */
const K = 0.17

const outerRx = (y: number) =>
  RIM_RX + ((BASE_RX - RIM_RX) * (y - RIM_Y)) / (BASE_Y - RIM_Y)
const innerRx = (y: number) => outerRx(y) - WALL
const ry = (rx: number) => rx * K

const IVory = (a: number) => `rgba(243,238,230,${a})`
const Ink = (a: number) => `rgba(12,10,8,${a})`

// Cut-glass facet ridges on the lower half, following the taper.
const FACET_TOP = 52
const FACET_BOT = 90
const FACETS = [-0.8, -0.53, -0.27, 0, 0.27, 0.53, 0.8]

interface ChaiGlassProps {
  /** 1 = full, 0 = empty */
  level: number
  className?: string
}

export function ChaiGlass({ level, className }: ChaiGlassProps) {
  const id = useId()
  const clamped = Math.min(1, Math.max(0, level))

  // Liquid surface
  const sy = FILL_TOP + (1 - clamped) * (FLOOR_Y - FILL_TOP)
  const srx = innerRx(sy)
  const sry = ry(srx)
  const frx = innerRx(FLOOR_Y)
  const fry = ry(frx)

  // Silhouette: rim ellipse around, straight walls, base ellipse around.
  const silhouette = [
    `M ${CX - RIM_RX} ${RIM_Y}`,
    `A ${RIM_RX} ${ry(RIM_RX)} 0 0 1 ${CX + RIM_RX} ${RIM_Y}`,
    `L ${CX + BASE_RX} ${BASE_Y}`,
    `A ${BASE_RX} ${ry(BASE_RX)} 0 0 1 ${CX - BASE_RX} ${BASE_Y}`,
    "Z",
  ].join(" ")

  // Tea body: surface down the inner walls to the interior floor.
  const liquid = [
    `M ${CX - srx} ${sy}`,
    `L ${CX - frx} ${FLOOR_Y}`,
    `A ${frx} ${fry} 0 0 0 ${CX + frx} ${FLOOR_Y}`,
    `L ${CX + srx} ${sy}`,
    `A ${srx} ${sry} 0 0 1 ${CX - srx} ${sy}`,
    "Z",
  ].join(" ")

  return (
    <svg
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      className={cn("shrink-0", className)}
      role="progressbar"
      aria-label="Chai remaining — scroll progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(clamped * 100)}
    >
      <defs>
        {/* Tea cylinder shading: dark walls, specular band left of center */}
        <linearGradient id={`${id}-tea`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="var(--chai-deep)" />
          <stop offset="0.18" stopColor="var(--chai-deep)" />
          <stop offset="0.4" stopColor="var(--chai)" />
          <stop offset="0.52" stopColor="var(--chai-light)" />
          <stop offset="0.68" stopColor="var(--chai)" />
          <stop offset="1" stopColor="var(--chai-deep)" />
        </linearGradient>
        {/* Depth: tea darkens toward the bottom of the glass */}
        <linearGradient id={`${id}-depth`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.2" stopColor={Ink(0)} />
          <stop offset="1" stopColor={Ink(0.4)} />
        </linearGradient>
        {/* Surface: same shading logic as the body, seen from above */}
        <linearGradient id={`${id}-surf`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="var(--chai)" />
          <stop offset="0.45" stopColor="var(--chai-light)" />
          <stop offset="1" stopColor="var(--chai)" />
        </linearGradient>
        {/* Empty glass: edges catch light, center stays transparent */}
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={IVory(0.11)} />
          <stop offset="0.14" stopColor={IVory(0.035)} />
          <stop offset="0.5" stopColor={IVory(0.015)} />
          <stop offset="0.86" stopColor={IVory(0.035)} />
          <stop offset="1" stopColor={IVory(0.11)} />
        </linearGradient>
        {/* Highlight streak fades as it runs down the wall */}
        <linearGradient id={`${id}-hl`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={IVory(0.4)} />
          <stop offset="1" stopColor={IVory(0.05)} />
        </linearGradient>
      </defs>

      {/* ground shadow */}
      <ellipse cx={CX} cy={BASE_Y + 5} rx={30} ry={3.2} fill={Ink(0.22)} />
      <ellipse cx={CX} cy={BASE_Y + 5} rx={22} ry={2.4} fill={Ink(0.22)} />

      {/* glass body */}
      <path d={silhouette} fill={`url(#${id}-glass)`} />

      {/* tea */}
      {clamped > 0.01 && (
        <>
          <path d={liquid} fill={`url(#${id}-tea)`} />
          <path d={liquid} fill={`url(#${id}-depth)`} />
          <ellipse
            cx={CX}
            cy={sy}
            rx={srx}
            ry={sry}
            fill={`url(#${id}-surf)`}
          />
          <ellipse
            cx={CX}
            cy={sy}
            rx={srx}
            ry={sry}
            fill="none"
            stroke="var(--chai-light)"
            strokeWidth={0.7}
            opacity={0.7}
          />
        </>
      )}

      {/* interior floor edge */}
      <ellipse
        cx={CX}
        cy={FLOOR_Y}
        rx={frx}
        ry={fry}
        fill="none"
        stroke={IVory(clamped > 0.01 ? 0.06 : 0.1)}
        strokeWidth={0.8}
      />

      {/* tea refracted inside the base slug */}
      {clamped > 0.05 && (
        <ellipse
          cx={CX}
          cy={(FLOOR_Y + BASE_Y) / 2}
          rx={innerRx((FLOOR_Y + BASE_Y) / 2) * 0.85}
          ry={3}
          fill="var(--chai-deep)"
          opacity={0.4}
        />
      )}

      {/* cut-glass facets: each ridge is a lit edge beside a shaded edge */}
      {FACETS.map((f) => (
        <g key={f}>
          <line
            x1={CX + f * (outerRx(FACET_TOP) - 1.5)}
            y1={FACET_TOP}
            x2={CX + f * (outerRx(FACET_BOT) - 1.5)}
            y2={FACET_BOT}
            stroke={IVory(0.08)}
            strokeWidth={1.3}
          />
          <line
            x1={CX + f * (outerRx(FACET_TOP) - 1.5) + 1.6}
            y1={FACET_TOP}
            x2={CX + f * (outerRx(FACET_BOT) - 1.5) + 1.6}
            y2={FACET_BOT}
            stroke={Ink(0.13)}
            strokeWidth={1}
          />
        </g>
      ))}
      {/* top edge of the facet zone */}
      <path
        d={`M ${CX - outerRx(FACET_TOP) + 1.5} ${FACET_TOP} A ${
          outerRx(FACET_TOP) - 1.5
        } ${ry(outerRx(FACET_TOP))} 0 0 0 ${
          CX + outerRx(FACET_TOP) - 1.5
        } ${FACET_TOP}`}
        fill="none"
        stroke={IVory(0.07)}
        strokeWidth={0.8}
      />

      {/* highlight streak, front wall left */}
      <path
        d={`M ${CX - outerRx(19) + 6} 19 Q ${CX - outerRx(52) + 2} 52 ${
          CX - outerRx(88) + 5.5
        } 88`}
        fill="none"
        stroke={`url(#${id}-hl)`}
        strokeWidth={4.5}
        strokeLinecap="round"
        opacity={0.5}
      />
      <path
        d={`M ${CX - outerRx(19) + 6} 19 Q ${CX - outerRx(52) + 2} 52 ${
          CX - outerRx(88) + 5.5
        } 88`}
        fill="none"
        stroke={`url(#${id}-hl)`}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
      {/* thin counter-highlight, right wall */}
      <line
        x1={CX + outerRx(22) - 4}
        y1={22}
        x2={CX + outerRx(86) - 4}
        y2={86}
        stroke={IVory(0.1)}
        strokeWidth={1}
      />

      {/* walls */}
      <line
        x1={CX - RIM_RX}
        y1={RIM_Y}
        x2={CX - BASE_RX}
        y2={BASE_Y}
        stroke={IVory(0.16)}
        strokeWidth={1.1}
      />
      <line
        x1={CX + RIM_RX}
        y1={RIM_Y}
        x2={CX + BASE_RX}
        y2={BASE_Y}
        stroke={IVory(0.16)}
        strokeWidth={1.1}
      />

      {/* rim: outer edge bright, inner wall edge faint */}
      <ellipse
        cx={CX}
        cy={RIM_Y}
        rx={RIM_RX}
        ry={ry(RIM_RX)}
        fill="none"
        stroke={IVory(0.3)}
        strokeWidth={1.5}
      />
      <ellipse
        cx={CX}
        cy={RIM_Y}
        rx={RIM_RX - WALL}
        ry={ry(RIM_RX - WALL)}
        fill="none"
        stroke={IVory(0.12)}
        strokeWidth={0.8}
      />

      {/* base: thick slug, bottom edge catches light */}
      <ellipse
        cx={CX}
        cy={BASE_Y}
        rx={BASE_RX}
        ry={ry(BASE_RX)}
        fill={IVory(0.05)}
        stroke={IVory(0.22)}
        strokeWidth={1.2}
      />
    </svg>
  )
}
