"use client"

import { cn } from "@/lib/utils"
import { useMemo } from "react"

function buildLissajousPath(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  freqX: number,
  freqY: number,
  phase: number,
  steps = 220
) {
  let d = ""
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2
    const x = cx + rx * Math.sin(freqX * t + phase)
    const y = cy + ry * Math.sin(freqY * t)
    d += `${i === 0 ? "M" : " L"}${x.toFixed(1)} ${y.toFixed(1)}`
  }
  return `${d} Z`
}

export function LissajousSignature({
  variant = "horizon",
  className,
}: {
  variant?: "horizon" | "portrait"
  className?: string
}) {
  const paths = useMemo(() => {
    if (variant === "portrait") {
      return [
        buildLissajousPath(120, 120, 98, 98, 3, 2, Math.PI / 5),
        buildLissajousPath(120, 120, 76, 76, 4, 3, Math.PI / 3),
      ]
    }
    return [
      buildLissajousPath(300, 110, 265, 76, 3, 2, Math.PI / 4, 260),
      buildLissajousPath(300, 110, 225, 62, 5, 4, Math.PI / 6, 260),
      buildLissajousPath(300, 110, 180, 44, 2, 3, Math.PI / 2, 240),
    ]
  }, [variant])

  if (variant === "portrait") {
    return (
      <svg
        viewBox="0 0 240 240"
        aria-hidden="true"
        className={cn(
          "lissajous-orbit pointer-events-none text-foreground/20 dark:text-foreground/15",
          className
        )}
      >
        {paths.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke={i === 0 ? "var(--accent)" : "currentColor"}
            strokeOpacity={i === 0 ? 0.35 : 0.45}
            strokeWidth="0.9"
          />
        ))}
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 600 220"
      aria-hidden="true"
      className={cn(
        "pointer-events-none text-foreground/20 dark:text-foreground/18",
        className
      )}
    >
      <defs>
        <radialGradient id="lissajous-fade" cx="50%" cy="50%" r="52%">
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="68%" stopColor="white" stopOpacity="0.45" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="lissajous-mask">
          <rect width="600" height="220" fill="url(#lissajous-fade)" />
        </mask>
      </defs>
      <g mask="url(#lissajous-mask)">
        {paths.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke={i === 1 ? "var(--accent)" : "currentColor"}
            strokeOpacity={i === 1 ? 0.48 : 0.32}
            strokeWidth={i === 1 ? "0.95" : "0.75"}
          />
        ))}
      </g>
    </svg>
  )
}
