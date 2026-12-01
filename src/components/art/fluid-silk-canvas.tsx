"use client"

import { useTheme } from "next-themes"
import { useEffect, useRef, useState } from "react"

const VERTEX_SHADER = `
  attribute vec2 aPos;
  void main() {
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`

const FRAGMENT_SHADER = `
  precision highp float;
  uniform vec2 uRes;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uDark;
  uniform float uScroll;
  uniform vec3 uPalette;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / uRes;
    vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / max(uRes.y, 1.0);
    p.y -= uScroll * 0.25;

    vec2 m = (uMouse - 0.5) * vec2(uRes.x / max(uRes.y, 1.0), 1.0);
    float distM = length(p - m);
    vec2 ripple = (p - m) * exp(-distM * 2.8) * 0.36;

    vec2 q = vec2(
      fbm(p * 1.55 + vec2(0.0, uTime * 0.13) + ripple),
      fbm(p * 1.55 + vec2(5.2, -uTime * 0.11))
    );
    vec2 r = vec2(
      fbm(p * 2.05 + 3.0 * q + vec2(1.7, 9.2) + 0.16 * uTime),
      fbm(p * 2.05 + 3.0 * q + vec2(8.3, 2.8) - 0.14 * uTime)
    );
    float f = fbm(p * 1.75 + 2.35 * r);

    // Palette 0: Cobalt Silk | Palette 1: Dawn Coral | Palette 2: Monochrome Ink
    vec3 colDarkBase = vec3(0.0235, 0.0235, 0.0392);
    vec3 colDark2 =
      uPalette.x * vec3(0.14, 0.21, 0.52) +
      uPalette.y * vec3(0.32, 0.12, 0.36) +
      uPalette.z * vec3(0.12, 0.13, 0.16);
    vec3 colDark3 =
      uPalette.x * vec3(0.09, 0.64, 0.72) +
      uPalette.y * vec3(0.76, 0.32, 0.42) +
      uPalette.z * vec3(0.28, 0.30, 0.36);
    vec3 colDark4 =
      uPalette.x * vec3(0.88, 0.54, 0.34) +
      uPalette.y * vec3(0.96, 0.72, 0.42) +
      uPalette.z * vec3(0.78, 0.80, 0.85);

    vec3 darkCol = mix(colDarkBase, colDark2, clamp(f * 1.48, 0.0, 1.0));
    darkCol = mix(darkCol, colDark3, clamp(length(q) * 0.72, 0.0, 1.0));
    darkCol = mix(darkCol, colDark4, clamp(pow(max(r.x, 0.0), 2.2) * 0.82, 0.0, 1.0));
    darkCol += exp(-distM * 4.2) * 0.12;

    // Light Prismatic Silk (#FAFAFC exact base)
    vec3 colLightBase = vec3(0.9804, 0.9804, 0.9882);
    vec3 colLight2 =
      uPalette.x * vec3(0.36, 0.66, 0.99) +
      uPalette.y * vec3(0.98, 0.56, 0.50) +
      uPalette.z * vec3(0.66, 0.69, 0.75);
    vec3 colLight3 =
      uPalette.x * vec3(0.18, 0.84, 0.84) +
      uPalette.y * vec3(0.92, 0.48, 0.72) +
      uPalette.z * vec3(0.48, 0.52, 0.58);
    vec3 colLight4 =
      uPalette.x * vec3(0.98, 0.55, 0.44) +
      uPalette.y * vec3(0.98, 0.80, 0.44) +
      uPalette.z * vec3(0.26, 0.29, 0.34);
    vec3 colLightCursor =
      uPalette.x * vec3(0.16, 0.68, 0.98) +
      uPalette.y * vec3(0.96, 0.46, 0.42) +
      uPalette.z * vec3(0.32, 0.36, 0.44);

    float fold1 = smoothstep(0.28, 0.82, f);
    float fold2 = smoothstep(0.45, 1.15, length(q));
    float warmCrest = smoothstep(0.32, 0.84, max(r.x, 0.0));
    float pearlSheen = pow(clamp(1.0 - abs(f - 0.56) * 4.2, 0.0, 1.0), 2.0);

    vec3 lightCol = mix(colLightBase, colLight2, fold1 * 0.72);
    lightCol = mix(lightCol, colLight3, fold2 * 0.54);
    lightCol = mix(lightCol, colLight4, warmCrest * 0.62);
    lightCol = mix(lightCol, vec3(1.0), pearlSheen * 0.42);
    lightCol = mix(lightCol, colLightCursor, exp(-distM * 3.8) * 0.32);

    vec3 c1 = mix(colLightBase, colDarkBase, uDark);
    vec3 col = mix(lightCol, darkCol, uDark);

    // Dissolve 100% into page background at top & bottom edges (zero horizontal seam)
    float bottomFade = smoothstep(0.0, 0.34, uv.y);
    float topFade = smoothstep(1.0, 0.88, uv.y);
    col = mix(c1, col, bottomFade * topFade);

    gl_FragColor = vec4(col, 1.0);
  }
`

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader)
    return null
  }
  return shader
}

export function FluidSilkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const targetDarkRef = useRef(1)
  const currentDarkRef = useRef(1)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    targetDarkRef.current = resolvedTheme === "light" ? 0 : 1
  }, [mounted, resolvedTheme])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      powerPreference: "high-performance",
    })
    if (!gl) return

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER)
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER)
    if (!vs || !fs) {
      if (vs) gl.deleteShader(vs)
      if (fs) gl.deleteShader(fs)
      return
    }

    const program = gl.createProgram()
    if (!program) {
      gl.deleteShader(vs)
      gl.deleteShader(fs)
      return
    }

    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
      return
    }

    gl.useProgram(program)

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    )

    const posLoc = gl.getAttribLocation(program, "aPos")
    gl.enableVertexAttribArray(posLoc)
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0)

    const uRes = gl.getUniformLocation(program, "uRes")
    const uTime = gl.getUniformLocation(program, "uTime")
    const uMouse = gl.getUniformLocation(program, "uMouse")
    const uDark = gl.getUniformLocation(program, "uDark")
    const uScroll = gl.getUniformLocation(program, "uScroll")
    const uPalette = gl.getUniformLocation(program, "uPalette")

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    let reducedMotion = motionQuery.matches
    let isVisible = true
    let rafId = 0

    let targetMouseX = 0.54
    let targetMouseY = 0.44
    let mouseX = targetMouseX
    let mouseY = targetMouseY
    let scrollVal = 0
    const targetPalette = [1, 0, 0]
    const currentPalette = [1, 0, 0]

    currentDarkRef.current = targetDarkRef.current

    const syncSize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      const w = Math.max(1, Math.floor(parent.clientWidth * dpr))
      const h = Math.max(1, Math.floor(parent.clientHeight * dpr))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      gl.viewport(0, 0, w, h)
    }

    const renderFrame = (now: number) => {
      mouseX += (targetMouseX - mouseX) * 0.075
      mouseY += (targetMouseY - mouseY) * 0.075
      currentDarkRef.current +=
        (targetDarkRef.current - currentDarkRef.current) * 0.12
      for (let i = 0; i < 3; i++) {
        currentPalette[i] += (targetPalette[i] - currentPalette[i]) * 0.08
      }

      gl.uniform2f(uRes, canvas.width, canvas.height)
      gl.uniform1f(uTime, reducedMotion ? 2.4 : now * 0.001)
      gl.uniform2f(uMouse, mouseX, 1.0 - mouseY)
      gl.uniform1f(uDark, currentDarkRef.current)
      gl.uniform1f(uScroll, scrollVal)
      gl.uniform3f(
        uPalette,
        currentPalette[0],
        currentPalette[1],
        currentPalette[2]
      )
      gl.drawArrays(gl.TRIANGLES, 0, 6)
    }

    const tick = (now: number) => {
      renderFrame(now)
      if (!reducedMotion && isVisible) {
        rafId = requestAnimationFrame(tick)
      } else {
        rafId = 0
      }
    }

    const ensureAnimating = () => {
      if (reducedMotion) {
        currentDarkRef.current = targetDarkRef.current
        renderFrame(0)
        return
      }
      if (isVisible && !rafId) {
        rafId = requestAnimationFrame(tick)
      }
    }

    const updateCoords = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect()
      if (rect.width <= 0 || rect.height <= 0) return
      targetMouseX = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width))
      targetMouseY = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height))
    }

    const onPointerMove = (e: PointerEvent) => {
      updateCoords(e.clientX, e.clientY)
    }

    const onPointerDown = (e: PointerEvent) => {
      updateCoords(e.clientX, e.clientY)
    }

    const onTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0]
      if (touch) updateCoords(touch.clientX, touch.clientY)
    }

    const onScroll = () => {
      scrollVal = Math.min(1.5, window.scrollY / Math.max(1, window.innerHeight))
      if (reducedMotion) renderFrame(0)
    }

    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches
      if (reducedMotion && rafId) {
        cancelAnimationFrame(rafId)
        rafId = 0
      }
      ensureAnimating()
    }

    const resizeObserver = new ResizeObserver(() => {
      syncSize()
      renderFrame(performance.now())
    })
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement)
    }

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry?.isIntersecting ?? true
        if (!isVisible && rafId) {
          cancelAnimationFrame(rafId)
          rafId = 0
        } else {
          ensureAnimating()
        }
      },
      { threshold: 0.01 }
    )
    visibilityObserver.observe(canvas)

    const onPaletteChange = (event: Event) => {
      const custom = event as CustomEvent<{ index?: number }>
      const idx = custom.detail?.index
      if (idx === 0 || idx === 1 || idx === 2) {
        targetPalette[0] = idx === 0 ? 1 : 0
        targetPalette[1] = idx === 1 ? 1 : 0
        targetPalette[2] = idx === 2 ? 1 : 0
        if (reducedMotion) {
          currentPalette[0] = targetPalette[0]
          currentPalette[1] = targetPalette[1]
          currentPalette[2] = targetPalette[2]
          renderFrame(0)
        } else {
          ensureAnimating()
        }
      }
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true })
    window.addEventListener("pointerdown", onPointerDown, { passive: true })
    window.addEventListener("touchmove", onTouchMove, { passive: true })
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("portfolio:set-silk-palette", onPaletteChange)
    motionQuery.addEventListener("change", onMotionChange)

    syncSize()
    ensureAnimating()

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerdown", onPointerDown)
      window.removeEventListener("touchmove", onTouchMove)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("portfolio:set-silk-palette", onPaletteChange)
      motionQuery.removeEventListener("change", onMotionChange)
      if (buffer) gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}
