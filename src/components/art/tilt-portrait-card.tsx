"use client"

import { assetPath } from "@/lib/utils"
import Image from "next/image"
import { useEffect, useRef } from "react"
import { LissajousSignature } from "./lissajous-seal"

interface TiltPortraitCardProps {
  src: string
  alt: string
}

export function TiltPortraitCard({ src, alt }: TiltPortraitCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const sheenRef = useRef<HTMLDivElement>(null)
  const reducedMotionRef = useRef(false)

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    reducedMotionRef.current = query.matches
    const onChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches
    }
    query.addEventListener("change", onChange)
    return () => query.removeEventListener("change", onChange)
  }, [])

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotionRef.current) return
    const el = cardRef.current
    const sheen = sheenRef.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    if (rect.width <= 0 || rect.height <= 0) return

    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height
    const rotateY = (px - 0.5) * 16
    const rotateX = (0.5 - py) * 14

    el.style.transform = `perspective(720px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`
    if (sheen) {
      sheen.style.opacity = "1"
      sheen.style.background = `radial-gradient(circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(255,255,255,0.28) 0%, transparent 62%)`
    }
  }

  const onPointerLeave = () => {
    const el = cardRef.current
    const sheen = sheenRef.current
    if (el) {
      el.style.transform =
        "perspective(720px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"
    }
    if (sheen) {
      sheen.style.opacity = "0"
    }
  }

  return (
    <div className="relative flex w-full max-w-[155px] items-center justify-center">
      <LissajousSignature
        variant="portrait"
        className="absolute -inset-6 h-[calc(100%+3rem)] w-[calc(100%+3rem)]"
      />
      <div
        ref={cardRef}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className="relative aspect-[788/1318] w-full overflow-hidden rounded-2xl border border-border bg-muted/40 shadow-xs transition-transform duration-200 ease-out will-change-transform"
      >
        <Image
          src={assetPath(src)}
          alt={alt}
          fill
          sizes="160px"
          className="object-cover"
        />
        <div
          ref={sheenRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200"
        />
      </div>
    </div>
  )
}
