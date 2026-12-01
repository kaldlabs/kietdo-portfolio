"use client"

import { cn } from "@/lib/utils"
import { useEffect, useState } from "react"

const PALETTES = [
  {
    index: 0 as const,
    name: "Cobalt Silk",
    swatch: "from-sky-400 to-indigo-500",
  },
  {
    index: 1 as const,
    name: "Dawn Coral",
    swatch: "from-rose-400 to-amber-300",
  },
  {
    index: 2 as const,
    name: "Monochrome Ink",
    swatch: "from-zinc-400 to-zinc-700",
  },
]

export function HeroTelemetry() {
  const [coords, setCoords] = useState({ x: "0.54", y: "0.44" })
  const [activePalette, setActivePalette] = useState<0 | 1 | 2>(0)

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const vw = Math.max(1, window.innerWidth)
      const vh = Math.max(1, window.innerHeight)
      const x = Math.max(0, Math.min(1, e.clientX / vw))
      const y = Math.max(0, Math.min(1, e.clientY / vh))
      setCoords({ x: x.toFixed(2), y: y.toFixed(2) })
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true })
    return () => window.removeEventListener("pointermove", onPointerMove)
  }, [])

  const selectPalette = (index: 0 | 1 | 2) => {
    setActivePalette(index)
    window.dispatchEvent(
      new CustomEvent("portfolio:set-silk-palette", { detail: { index } })
    )
  }

  return (
    <>
      <span className="inline-flex items-center gap-2 tracking-wider uppercase">
        <span aria-hidden="true" className="text-accent">
          +
        </span>
        <span>01 // GLSL FBM Fluid</span>
      </span>

      <div
        role="group"
        aria-label="Silk shader artwork palette"
        className="pointer-events-auto inline-flex items-center gap-1 rounded-full border border-border/70 bg-card/75 px-2 py-1 backdrop-blur-md dark:bg-background/60"
      >
        {PALETTES.map((p) => {
          const isCurrent = activePalette === p.index
          return (
            <button
              key={p.name}
              type="button"
              onClick={() => selectPalette(p.index)}
              aria-label={`Switch artwork palette to ${p.name}`}
              aria-pressed={isCurrent}
              title={p.name}
              className="flex size-5 cursor-pointer items-center justify-center rounded-full transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span
                className={cn(
                  "block size-3 rounded-full bg-gradient-to-br transition-all",
                  p.swatch,
                  isCurrent
                    ? "ring-2 ring-foreground ring-offset-1 ring-offset-background"
                    : "opacity-65 hover:opacity-100"
                )}
              />
            </button>
          )
        })}
      </div>

      <span className="hidden items-center gap-3 tabular-nums sm:inline-flex">
        <span>
          UV ({coords.x}, {coords.y})
        </span>
        <span aria-hidden="true" className="text-border">
          |
        </span>
        <span>WebGL Interactive</span>
      </span>
    </>
  )
}
