"use client"

import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer"
import { PROJECTS, type ProjectDomain, type ProjectItem } from "@/data/cv"
import { cn } from "@/lib/utils"
import {
  IconArrowUpRight,
  IconChevronLeft,
  IconChevronRight,
  IconX,
} from "@tabler/icons-react"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { ArtworkCover } from "./artwork-cover"

const CATEGORIES: ("All" | ProjectDomain)[] = [
  "All",
  "LLM & Agents",
  "Vision & OCR",
  "NLP Research",
  "Infrastructure",
]

export function ArtWorksGallery() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectDomain>("All")
  const [activeIndex, setActiveIndex] = useState(0)
  const [slidesPerView, setSlidesPerView] = useState(3)
  const [inspecting, setInspecting] = useState<ProjectItem | null>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return PROJECTS
    return PROJECTS.filter((p) => p.category === selectedCategory)
  }, [selectedCategory])

  useEffect(() => {
    const syncPerView = () => {
      if (window.innerWidth >= 1024) setSlidesPerView(3)
      else if (window.innerWidth >= 768) setSlidesPerView(2)
      else setSlidesPerView(1)
    }
    syncPerView()
    window.addEventListener("resize", syncPerView, { passive: true })
    return () => window.removeEventListener("resize", syncPerView)
  }, [])

  const scrollToSlide = useCallback((index: number) => {
    const track = trackRef.current
    if (!track) return
    const slides = track.querySelectorAll<HTMLElement>(".project-slide")
    const target = slides[index]
    if (!target) return
    track.scrollTo({
      left: target.offsetLeft,
    })
    setActiveIndex(index)
  }, [])

  const handleCategoryChange = (cat: "All" | ProjectDomain) => {
    setSelectedCategory(cat)
    setActiveIndex(0)
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0 })
    }
  }

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const slides = Array.from(
          track.querySelectorAll<HTMLElement>(".project-slide")
        )
        if (slides.length > 0) {
          const scrollLeft = track.scrollLeft
          let closest = 0
          let minDiff = Infinity
          slides.forEach((slide, i) => {
            const diff = Math.abs(slide.offsetLeft - scrollLeft)
            if (diff < minDiff) {
              minDiff = diff
              closest = i
            }
          })
          setActiveIndex(closest)
        }
        ticking = false
      })
    }

    track.addEventListener("scroll", onScroll, { passive: true })
    return () => track.removeEventListener("scroll", onScroll)
  }, [filteredProjects.length])

  const maxStartIndex = Math.max(0, filteredProjects.length - slidesPerView)
  const visibleEnd = Math.min(filteredProjects.length, activeIndex + slidesPerView)
  const inspectingIndex = inspecting
    ? filteredProjects.findIndex((p) => p.id === inspecting.id)
    : -1

  const categoryCounts = useMemo(() => {
    const counts: Record<"All" | ProjectDomain, number> = {
      All: PROJECTS.length,
      "LLM & Agents": 0,
      "Vision & OCR": 0,
      "NLP Research": 0,
      Infrastructure: 0,
    }
    PROJECTS.forEach((p) => {
      counts[p.category] += 1
    })
    return counts
  }, [])

  const stepInspecting = useCallback(
    (delta: number) => {
      if (inspectingIndex < 0 || filteredProjects.length === 0) return
      const nextIndex = Math.max(
        0,
        Math.min(filteredProjects.length - 1, inspectingIndex + delta)
      )
      const target = filteredProjects[nextIndex]
      if (target) {
        setInspecting(target)
        scrollToSlide(nextIndex)
      }
    },
    [filteredProjects, inspectingIndex, scrollToSlide]
  )

  useEffect(() => {
    const onOpenProject = (event: Event) => {
      const custom = event as CustomEvent<{ id?: string }>
      const projectId = custom.detail?.id
      if (!projectId) return
      const targetIndex = PROJECTS.findIndex((p) => p.id === projectId)
      if (targetIndex < 0) return

      setSelectedCategory("All")
      setInspecting(PROJECTS[targetIndex])
      const worksEl = document.getElementById("works")
      worksEl?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      })
      requestAnimationFrame(() => scrollToSlide(targetIndex))
    }

    window.addEventListener("portfolio:open-project", onOpenProject)
    return () => window.removeEventListener("portfolio:open-project", onOpenProject)
  }, [scrollToSlide])

  useEffect(() => {
    if (!inspecting) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault()
        stepInspecting(1)
      } else if (e.key === "ArrowLeft") {
        e.preventDefault()
        stepInspecting(-1)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [inspecting, stepInspecting])

  return (
    <div className="space-y-8">
      {/* Gallery Controls Row */}
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-5 md:flex-row md:items-end">
        <div
          className="flex flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label="Filter works by discipline"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleCategoryChange(category)}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                )}
              >
                <span>{category}</span>
                <span className="text-[10px] tabular-nums opacity-65">
                  {categoryCounts[category]}
                </span>
              </button>
            )
          })}
        </div>

        <div className="flex items-center justify-between gap-4 md:justify-end">
          <p
            aria-live="polite"
            className="font-mono text-xs text-muted-foreground tabular-nums"
          >
            0{activeIndex + 1}–0{visibleEnd} / 0{filteredProjects.length}
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToSlide(Math.max(0, activeIndex - 1))}
              disabled={activeIndex === 0}
              aria-label="Previous work"
              className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-30"
            >
              <IconChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                scrollToSlide(Math.min(filteredProjects.length - 1, activeIndex + 1))
              }
              disabled={activeIndex >= maxStartIndex}
              aria-label="Next work"
              className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-30"
            >
              <IconChevronRight className="size-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Exhibition Track (3 works visible on desktop) */}
      <div
        ref={trackRef}
        className="project-carousel-track pb-2"
        tabIndex={0}
        aria-label="Selected AI works gallery"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault()
            scrollToSlide(Math.min(filteredProjects.length - 1, activeIndex + 1))
          } else if (e.key === "ArrowLeft") {
            e.preventDefault()
            scrollToSlide(Math.max(0, activeIndex - 1))
          }
        }}
      >
        {filteredProjects.map((project, idx) => (
          <article key={project.id} className="project-slide">
            <button
              type="button"
              onClick={() => setInspecting(project)}
              className="group flex h-full w-full cursor-pointer flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {/* Artwork Frame */}
              <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-card shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-all duration-300 group-hover:-translate-y-1 group-hover:border-accent/35 group-hover:shadow-[0_14px_34px_rgba(2,132,199,0.1)] dark:shadow-none dark:group-hover:border-border dark:group-hover:shadow-none">
                <ArtworkCover project={project} />
              </div>

              {/* Minimal Editorial Caption */}
              <div className="flex flex-1 flex-col pt-4">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                  <span>
                    {String(idx + 1).padStart(2, "0")} · {project.category}
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-foreground/70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-foreground">
                    Notes
                    <IconArrowUpRight className="size-3.5" />
                  </span>
                </div>

                <h3 className="mt-2 text-lg font-medium tracking-tight text-foreground transition-colors group-hover:text-accent">
                  {project.title}
                </h3>

                <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                  {project.hrSummary}
                </p>

                <div className="mt-auto space-y-3 pt-4">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {project.tech.slice(0, 3).map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-border/80 bg-muted/50 px-2 py-0.5 text-[11px] font-medium text-foreground/80 dark:bg-secondary/60"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 text-xs tabular-nums text-foreground/80">
                    <span>{project.impactMetrics[0]}</span>
                    <span aria-hidden="true" className="text-muted-foreground">
                      ·
                    </span>
                    <span className="text-muted-foreground">
                      {project.impactMetrics[1]}
                    </span>
                  </div>
                </div>
              </div>
            </button>
          </article>
        ))}
      </div>

      {/* Tactile Marker Dots (>= 28x28px hit targets) */}
      <div className="flex items-center justify-center gap-1 pt-1">
        {filteredProjects.map((project, idx) => {
          const isCurrent = idx === activeIndex
          return (
            <button
              key={project.id}
              type="button"
              onClick={() => scrollToSlide(idx)}
              aria-label={`Jump to ${project.title}`}
              aria-current={isCurrent ? "true" : undefined}
              className="flex size-7 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span
                className={cn(
                  "block h-1.5 rounded-full transition-all duration-300",
                  isCurrent
                    ? "w-6 bg-foreground"
                    : "w-1.5 bg-foreground/25 hover:bg-foreground/50"
                )}
              />
            </button>
          )
        })}
      </div>

      {/* Detail Notes Drawer */}
      <Drawer
        open={inspecting !== null}
        onOpenChange={(open) => {
          if (!open) setInspecting(null)
        }}
      >
        <DrawerContent className="mx-auto max-w-2xl">
          {inspecting && (
            <>
              <DrawerHeader className="flex flex-row items-start justify-between gap-4 border-b border-border pb-4 text-left">
                <div className="space-y-1">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                    {inspecting.category} · {inspecting.context}
                  </p>
                  <DrawerTitle className="text-2xl font-semibold tracking-tight sm:text-3xl">
                    {inspecting.title}
                  </DrawerTitle>
                  <DrawerDescription className="text-sm text-muted-foreground">
                    {inspecting.summary}
                  </DrawerDescription>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  {filteredProjects.length > 1 && inspectingIndex >= 0 && (
                    <>
                      <span className="mr-1 hidden text-xs tabular-nums text-muted-foreground sm:inline">
                        {String(inspectingIndex + 1).padStart(2, "0")} /{" "}
                        {String(filteredProjects.length).padStart(2, "0")}
                      </span>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        disabled={inspectingIndex <= 0}
                        onClick={() => stepInspecting(-1)}
                        aria-label="Previous project notes"
                        className="size-9 rounded-full"
                      >
                        <IconChevronLeft className="size-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        disabled={inspectingIndex >= filteredProjects.length - 1}
                        onClick={() => stepInspecting(1)}
                        aria-label="Next project notes"
                        className="size-9 rounded-full"
                      >
                        <IconChevronRight className="size-4" />
                      </Button>
                    </>
                  )}
                  <DrawerClose asChild>
                    <Button
                      variant="outline"
                      size="icon"
                      aria-label="Close project notes"
                      className="size-9 rounded-full"
                    >
                      <IconX className="size-4" />
                    </Button>
                  </DrawerClose>
                </div>
              </DrawerHeader>

              <div className="space-y-5 overflow-y-auto px-6 py-5">
                <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-border">
                  <ArtworkCover project={inspecting} contain />
                </div>

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                    Key Implementation
                  </h4>
                  <ul className="mt-2.5 space-y-2">
                    {inspecting.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/90"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 size-1 shrink-0 rounded-full bg-accent"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-border pt-4">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                    Stack
                  </h4>
                  <p className="mt-1.5 font-mono text-xs text-foreground/85">
                    {inspecting.tech.join(" · ")}
                  </p>
                </div>
              </div>

              <DrawerFooter className="flex-row flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  {inspecting.links.map((link) => {
                    const external = link.href.startsWith("http")
                    return (
                      <a
                        key={link.label}
                        href={link.href}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                        onClick={!external ? () => setInspecting(null) : undefined}
                        className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
                      >
                        {link.label}
                        <IconArrowUpRight className="size-3.5" />
                      </a>
                    )
                  })}
                </div>

                <DrawerClose asChild>
                  <Button variant="ghost" size="sm" className="rounded-full text-xs">
                    Close
                  </Button>
                </DrawerClose>
              </DrawerFooter>
            </>
          )}
        </DrawerContent>
      </Drawer>
    </div>
  )
}
