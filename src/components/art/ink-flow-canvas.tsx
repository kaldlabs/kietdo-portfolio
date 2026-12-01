"use client"

import { useTheme } from "next-themes"
import { useEffect, useRef, useState } from "react"

interface FlowParticle {
  x: number
  y: number
  px: number
  py: number
  speed: number
  width: number
  color: string
  life: number
  maxLife: number
}

const PALETTE_DARK = [
  "#38BDF8",
  "#818CF8",
  "#2DD4BF",
  "#F472B6",
  "#FBBF24",
  "#A78BFA",
]
const PALETTE_LIGHT = [
  "#0284C7",
  "#2563EB",
  "#059669",
  "#EA580C",
  "#7C3AED",
  "#0891B2",
]

export function InkFlowCanvas() {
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
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    let reducedMotion = motionQuery.matches
    let isVisible = true
    let rafId = 0

    let width = 1
    let height = 1
    let mx = 0.72
    let my = 0.48
    const palette = isDark ? PALETTE_DARK : PALETTE_LIGHT

    const spawnParticle = (index: number, w: number, h: number): FlowParticle => {
      const x = Math.random() * w
      const y = Math.random() * h
      return {
        x,
        y,
        px: x,
        py: y,
        speed: 0.95 + Math.random() * 1.3,
        width: 0.9 + Math.random() * 1.25,
        color: palette[index % palette.length],
        life: Math.random() * 140,
        maxLife: 180 + Math.random() * 120,
      }
    }

    let particles: FlowParticle[] = []

    const paintBackdropBase = () => {
      ctx.fillStyle = isDark ? "#08090F" : "#FFFFFF"
      ctx.fillRect(0, 0, width, height)

      // Subtle ambient radial underpainting so empty spaces never read flat
      const grad = ctx.createRadialGradient(
        width * 0.74,
        height * 0.45,
        10,
        width * 0.74,
        height * 0.45,
        Math.max(width, height) * 0.65
      )
      if (isDark) {
        grad.addColorStop(0, "rgba(56, 189, 248, 0.08)")
        grad.addColorStop(0.5, "rgba(129, 140, 248, 0.04)")
        grad.addColorStop(1, "rgba(8, 9, 15, 0)")
      } else {
        grad.addColorStop(0, "rgba(14, 165, 233, 0.11)")
        grad.addColorStop(0.5, "rgba(249, 115, 22, 0.05)")
        grad.addColorStop(1, "rgba(255, 255, 255, 0)")
      }
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, width, height)
    }

    const stepParticles = (t: number) => {
      const mousePx = mx * width
      const mousePy = my * height

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.px = p.x
        p.py = p.y

        const nx = p.x * 0.0038
        const ny = p.y * 0.0044
        const s1 = Math.sin(nx * 2.5 + Math.cos(ny * 2.1 - t * 0.75) + t * 0.45)
        const s2 = Math.cos(ny * 2.7 - Math.sin(nx * 2.2 + t * 0.65) - t * 0.35)
        let ang =
          Math.atan2(s2, s1) * 1.45 +
          Math.sin((nx - ny) * 1.8 + t * 0.9) * 0.85

        const dx = p.x - mousePx
        const dy = p.y - mousePy
        const dist = Math.hypot(dx, dy)
        if (dist < 155 && dist > 1) {
          const swirl = (1 - dist / 155) * 2.1
          ang += (Math.atan2(dy, dx) + Math.PI * 0.42) * swirl * 0.34
        }

        p.x += Math.cos(ang) * p.speed
        p.y += Math.sin(ang) * p.speed
        p.life += 1

        if (
          p.x < -8 ||
          p.x > width + 8 ||
          p.y < -8 ||
          p.y > height + 8 ||
          p.life > p.maxLife
        ) {
          p.x = Math.random() * width
          p.y = Math.random() * height
          p.px = p.x
          p.py = p.y
          p.life = 0
          continue
        }

        ctx.beginPath()
        ctx.moveTo(p.px, p.py)
        ctx.lineTo(p.x, p.y)
        ctx.strokeStyle = p.color
        ctx.globalAlpha = isDark ? 0.56 : 0.64
        ctx.lineWidth = isDark ? p.width : p.width * 1.15
        ctx.stroke()
      }
      ctx.globalAlpha = 1
    }

    const syncSize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = Math.max(1, parent.clientWidth)
      height = Math.max(1, parent.clientHeight)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      paintBackdropBase()
      particles = Array.from({ length: 620 }, (_, i) =>
        spawnParticle(i, width, height)
      )

      // Pre-warm strokes so canvas looks lush across entire area immediately
      const prewarmSteps = reducedMotion ? 85 : 65
      for (let step = 0; step < prewarmSteps; step++) {
        ctx.fillStyle = isDark
          ? "rgba(8, 9, 15, 0.022)"
          : "rgba(255, 255, 255, 0.038)"
        ctx.fillRect(0, 0, width, height)
        stepParticles(step * 0.018)
      }
    }

    const tick = (now: number) => {
      if (!isVisible || reducedMotion) {
        rafId = 0
        return
      }
      ctx.fillStyle = isDark
        ? "rgba(8, 9, 15, 0.024)"
        : "rgba(255, 255, 255, 0.04)"
      ctx.fillRect(0, 0, width, height)
      stepParticles(now * 0.00032)
      rafId = requestAnimationFrame(tick)
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      if (rect.width <= 0 || rect.height <= 0) return
      mx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
      my = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height))
    }

    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches
      syncSize()
      if (!reducedMotion && isVisible && !rafId) {
        rafId = requestAnimationFrame(tick)
      }
    }

    const resizeObserver = new ResizeObserver(syncSize)
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement)
    }

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry?.isIntersecting ?? true
        if (!isVisible && rafId) {
          cancelAnimationFrame(rafId)
          rafId = 0
        } else if (isVisible && !reducedMotion && !rafId) {
          rafId = requestAnimationFrame(tick)
        }
      },
      { threshold: 0.02 }
    )
    visibilityObserver.observe(canvas)

    const parentEl = canvas.parentElement
    parentEl?.addEventListener("pointermove", onPointerMove, { passive: true })
    motionQuery.addEventListener("change", onMotionChange)

    syncSize()
    if (!reducedMotion) {
      rafId = requestAnimationFrame(tick)
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
      parentEl?.removeEventListener("pointermove", onPointerMove)
      motionQuery.removeEventListener("change", onMotionChange)
    }
  }, [isDark])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}
