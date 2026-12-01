"use client"

import { type ReactNode, useEffect, useRef } from "react"

interface HeroParallaxStageProps {
  background: ReactNode
  children: ReactNode
  footnote?: ReactNode
}

/**
 * Multi-plane hero scroll parallax:
 * - WebGL background recedes slightly slower downward (+0.20 * scroll) with subtle zoom
 * - Foreground copy & CTAs lift gently upward (-0.15 * scroll) and soften opacity cleanly
 */
export function HeroParallaxStage({
  background,
  children,
  footnote,
}: HeroParallaxStageProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)
  const fgRef = useRef<HTMLDivElement>(null)
  const noteRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const bg = bgRef.current
    const fg = fgRef.current
    const note = noteRef.current
    if (!section || !bg || !fg) return

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    let reduced = motionQuery.matches
    let rafId = 0

    const resetStyles = () => {
      bg.style.transform = ""
      fg.style.transform = ""
      fg.style.opacity = ""
      if (note) {
        note.style.transform = ""
        note.style.opacity = ""
      }
    }

    const applyParallax = () => {
      rafId = 0
      if (reduced) {
        resetStyles()
        return
      }
      const rect = section.getBoundingClientRect()
      const height = Math.max(1, rect.height)
      const scrolled = Math.max(0, Math.min(height, -rect.top))
      const ratio = scrolled / height

      bg.style.transform = `translate3d(0, ${(scrolled * 0.22).toFixed(1)}px, 0) scale(${(1 + ratio * 0.06).toFixed(4)})`
      fg.style.transform = `translate3d(0, ${(-scrolled * 0.16).toFixed(1)}px, 0)`
      fg.style.opacity = `${Math.max(0.12, 1 - ratio * 1.15).toFixed(3)}`
      if (note) {
        note.style.transform = `translate3d(0, ${(-scrolled * 0.08).toFixed(1)}px, 0)`
        note.style.opacity = `${Math.max(0, 1 - ratio * 2.2).toFixed(3)}`
      }
    }

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(applyParallax)
    }

    const onMotionChange = (e: MediaQueryListEvent) => {
      reduced = e.matches
      applyParallax()
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll, { passive: true })
    motionQuery.addEventListener("change", onMotionChange)
    applyParallax()

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      motionQuery.removeEventListener("change", onMotionChange)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="overview"
      tabIndex={-1}
      className="relative -mt-[58px] flex min-h-[calc(100dvh+4px)] scroll-mt-24 flex-col justify-between overflow-hidden px-4 pt-24 pb-8 focus:outline-none sm:px-8"
    >
      <div
        ref={bgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        {background}
      </div>

      {/* Soft center legibility cushion & seamless bottom fade into page canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_48%_38%_at_50%_46%,var(--background)_0%,transparent_100%)] opacity-75 dark:opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-background via-background/75 to-transparent"
      />

      <div aria-hidden="true" className="h-4" />

      <div
        ref={fgRef}
        className="relative z-10 mx-auto my-auto flex max-w-4xl flex-col items-center space-y-6 text-center will-change-transform"
      >
        {children}
      </div>

      {footnote && (
        <div
          ref={noteRef}
          className="pointer-events-none relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between pt-8 font-mono text-[11px] text-foreground/70 will-change-transform"
        >
          {footnote}
        </div>
      )}
    </section>
  )
}
