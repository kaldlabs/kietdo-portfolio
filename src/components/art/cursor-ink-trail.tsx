"use client"

import { useTheme } from "next-themes"
import { useEffect, useRef, useState } from "react"

interface TrailNode {
  x: number
  y: number
  t: number
}

const MAX_AGE_MS = 640
const MAX_POINTS = 32

export function CursorInkTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const isDark = !mounted || resolvedTheme !== "light"

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const finePointer = window.matchMedia("(pointer: fine)")
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (!finePointer.matches || reducedMotion.matches) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let width = 0
    let height = 0
    let rafId = 0
    const points: TrailNode[] = []

    const syncSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (now: number) => {
      while (points.length > 0 && now - points[0].t > MAX_AGE_MS) {
        points.shift()
      }

      ctx.clearRect(0, 0, width, height)

      if (points.length >= 2) {
        ctx.lineCap = "round"
        ctx.lineJoin = "round"

        for (let i = 1; i < points.length; i++) {
          const prev = points[i - 1]
          const curr = points[i]
          const ageRatio = 1 - (now - curr.t) / MAX_AGE_MS
          if (ageRatio <= 0) continue

          const progress = i / points.length
          const dist = Math.hypot(curr.x - prev.x, curr.y - prev.y)
          if (dist > 140) continue

          const widthPx = Math.max(0.6, Math.min(3.1, progress * ageRatio * 3.2))
          const alpha = ageRatio * progress * (isDark ? 0.28 : 0.2)

          const grad = ctx.createLinearGradient(prev.x, prev.y, curr.x, curr.y)
          if (isDark) {
            grad.addColorStop(0, `rgba(56, 189, 248, ${alpha.toFixed(3)})`)
            grad.addColorStop(0.5, `rgba(167, 139, 250, ${alpha.toFixed(3)})`)
            grad.addColorStop(1, `rgba(251, 191, 36, ${(alpha * 0.85).toFixed(3)})`)
          } else {
            grad.addColorStop(0, `rgba(2, 132, 199, ${alpha.toFixed(3)})`)
            grad.addColorStop(0.5, `rgba(79, 70, 229, ${alpha.toFixed(3)})`)
            grad.addColorStop(1, `rgba(249, 115, 22, ${(alpha * 0.9).toFixed(3)})`)
          }

          ctx.beginPath()
          ctx.moveTo(prev.x, prev.y)
          const mx = (prev.x + curr.x) * 0.5
          const my = (prev.y + curr.y) * 0.5
          ctx.quadraticCurveTo(prev.x, prev.y, mx, my)
          ctx.strokeStyle = grad
          ctx.lineWidth = widthPx
          ctx.stroke()
        }
      }

      if (points.length > 0) {
        rafId = requestAnimationFrame(draw)
      } else {
        rafId = 0
      }
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse") return
      const now = performance.now()
      const last = points[points.length - 1]
      if (last && Math.hypot(e.clientX - last.x, e.clientY - last.y) < 3) {
        return
      }
      points.push({ x: e.clientX, y: e.clientY, t: now })
      if (points.length > MAX_POINTS) points.shift()
      if (!rafId) {
        rafId = requestAnimationFrame(draw)
      }
    }

    const onMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        points.length = 0
        if (rafId) {
          cancelAnimationFrame(rafId)
          rafId = 0
        }
        ctx.clearRect(0, 0, width, height)
      }
    }

    syncSize()
    window.addEventListener("resize", syncSize, { passive: true })
    window.addEventListener("pointermove", onPointerMove, { passive: true })
    reducedMotion.addEventListener("change", onMotionChange)

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener("resize", syncSize)
      window.removeEventListener("pointermove", onPointerMove)
      reducedMotion.removeEventListener("change", onMotionChange)
    }
  }, [isDark])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 h-full w-full"
    />
  )
}
