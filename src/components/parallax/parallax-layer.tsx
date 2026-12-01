"use client"

import { cn } from "@/lib/utils"
import { type CSSProperties, type ReactNode, useEffect, useRef } from "react"

interface ParallaxLayerProps {
  children: ReactNode
  className?: string
  fromY?: number
  toY?: number
}

/**
 * Continuous scroll-driven depth plane using CSS view-timeline across entry..exit
 * with an IntersectionObserver-gated transform fallback for browsers without view().
 */
export function ParallaxLayer({
  children,
  className,
  fromY = 36,
  toY = -36,
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const supportsViewTimeline = CSS.supports(
      "(animation-timeline: view()) and (animation-range: entry)"
    )
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (supportsViewTimeline || motionQuery.matches) return

    let active = false
    let rafId = 0

    const updateTransform = () => {
      rafId = 0
      if (!active) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 1
      const progress = Math.min(
        1,
        Math.max(0, (vh - rect.top) / Math.max(1, vh + rect.height))
      )
      const y = fromY + (toY - fromY) * progress
      el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`
    }

    const onScroll = () => {
      if (!active || rafId) return
      rafId = requestAnimationFrame(updateTransform)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        active = entries.some((entry) => entry.isIntersecting)
        if (active) updateTransform()
      },
      { rootMargin: "120px 0px", threshold: 0 }
    )

    observer.observe(el)
    window.addEventListener("scroll", onScroll, { passive: true })
    updateTransform()

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      observer.disconnect()
      window.removeEventListener("scroll", onScroll)
    }
  }, [fromY, toY])

  const style = {
    "--parallax-from": `${fromY}px`,
    "--parallax-to": `${toY}px`,
  } as CSSProperties

  return (
    <div ref={ref} style={style} className={cn("parallax-layer", className)}>
      {children}
    </div>
  )
}
