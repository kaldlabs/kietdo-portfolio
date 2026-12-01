"use client"

import { IEEE_BIBTEX, PROFILE, PROJECTS, PUBLICATION } from "@/data/cv"
import { cn } from "@/lib/utils"
import {
  IconArrowUpRight,
  IconCheck,
  IconCommand,
  IconCopy,
  IconMoon,
  IconSearch,
  IconX,
} from "@tabler/icons-react"
import { useTheme } from "next-themes"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"

export function openCommandPalette() {
  window.dispatchEvent(new CustomEvent("portfolio:open-command"))
}

export function openWorkInGallery(id: string) {
  window.dispatchEvent(
    new CustomEvent("portfolio:open-project", { detail: { id } })
  )
}

interface CommandItem {
  id: string
  group: "Navigate" | "Works" | "Actions"
  label: string
  hint: string
  keywords: string
  run: () => void
}

export function CommandPaletteTrigger() {
  return (
    <button
      type="button"
      onClick={openCommandPalette}
      aria-label="Open quick command menu (Command+K)"
      title="Quick navigation (⌘K)"
      className="flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-border bg-background/60 px-2.5 text-xs font-medium text-muted-foreground backdrop-blur-md transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <IconSearch className="size-3.5" />
      <span className="hidden items-center gap-0.5 text-[11px] sm:inline-flex">
        <IconCommand className="size-3" />K
      </span>
    </button>
  )
}

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [activeIndex, setActiveIndex] = useState(0)
  const [feedback, setFeedback] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const { theme, setTheme } = useTheme()

  const closePalette = useCallback(() => {
    setOpen(false)
    setQuery("")
    setActiveIndex(0)
  }, [])

  const items = useMemo<CommandItem[]>(() => {
    const sections: CommandItem[] = [
      {
        id: "nav-overview",
        group: "Navigate",
        label: "01 // Overview",
        hint: "Hero & WebGL Silk",
        keywords: "home overview hero silk",
        run: () => {
          document.getElementById("overview")?.scrollIntoView({ behavior: "smooth" })
          closePalette()
        },
      },
      {
        id: "nav-research",
        group: "Navigate",
        label: "02 // Research Exhibition",
        hint: "IEEE Access Q1 · VieJobBERT",
        keywords: "research paper ieee access q1 vietjobs",
        run: () => {
          document.getElementById("research")?.scrollIntoView({ behavior: "smooth" })
          closePalette()
        },
      },
      {
        id: "nav-works",
        group: "Navigate",
        label: "03 // Selected Works",
        hint: "Applied Systems Gallery",
        keywords: "projects works gallery portfolio",
        run: () => {
          document.getElementById("works")?.scrollIntoView({ behavior: "smooth" })
          closePalette()
        },
      },
      {
        id: "nav-experience",
        group: "Navigate",
        label: "04 // Practice & Foundations",
        hint: "Experience, Education & Stack",
        keywords: "experience education stack resume skills",
        run: () => {
          document
            .getElementById("experience")
            ?.scrollIntoView({ behavior: "smooth" })
          closePalette()
        },
      },
    ]

    const works: CommandItem[] = PROJECTS.map((project, idx) => ({
      id: `work-${project.id}`,
      group: "Works",
      label: project.title,
      hint: `0${idx + 1} · ${project.category}`,
      keywords: `${project.title} ${project.category} ${project.tech.join(" ")}`,
      run: () => {
        closePalette()
        openWorkInGallery(project.id)
      },
    }))

    const actions: CommandItem[] = [
      {
        id: "act-email",
        group: "Actions",
        label: `Copy Email (${PROFILE.email})`,
        hint: "Clipboard",
        keywords: "copy email contact kietdo",
        run: async () => {
          await navigator.clipboard.writeText(PROFILE.email)
          setFeedback("Email copied")
          window.setTimeout(() => {
            setFeedback(null)
            closePalette()
          }, 700)
        },
      },
      {
        id: "act-bibtex",
        group: "Actions",
        label: "Copy IEEE Access BibTeX Citation",
        hint: "Citation",
        keywords: "copy bibtex citation ieee access paper",
        run: async () => {
          await navigator.clipboard.writeText(IEEE_BIBTEX)
          setFeedback("BibTeX copied")
          window.setTimeout(() => {
            setFeedback(null)
            closePalette()
          }, 700)
        },
      },
      {
        id: "act-theme",
        group: "Actions",
        label: "Cycle Color Theme",
        hint: "Dark / Light / System",
        keywords: "theme dark light mode color",
        run: () => {
          const order = ["dark", "light", "system"] as const
          const idx = order.indexOf((theme as (typeof order)[number]) ?? "dark")
          setTheme(order[(idx + 1) % order.length])
          closePalette()
        },
      },
      {
        id: "act-doi",
        group: "Actions",
        label: "Open IEEE Access Q1 Article",
        hint: "External",
        keywords: "ieee doi paper link",
        run: () => {
          window.open(PUBLICATION.doi, "_blank", "noopener,noreferrer")
          closePalette()
        },
      },
      {
        id: "act-github",
        group: "Actions",
        label: "Open GitHub Profile",
        hint: "github.com/kaldlabs",
        keywords: "github kaldlabs code",
        run: () => {
          window.open(PROFILE.github, "_blank", "noopener,noreferrer")
          closePalette()
        },
      },
      {
        id: "act-linkedin",
        group: "Actions",
        label: "Open LinkedIn Profile",
        hint: "External",
        keywords: "linkedin profile",
        run: () => {
          window.open(PROFILE.linkedin, "_blank", "noopener,noreferrer")
          closePalette()
        },
      },
    ]

    return [...sections, ...works, ...actions]
  }, [closePalette, setTheme, theme])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    )
  }, [items, query])

  useEffect(() => {
    setActiveIndex(0)
  }, [query, open])

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setOpen((prev) => !prev)
      } else if (e.key === "Escape" && open) {
        e.preventDefault()
        closePalette()
      }
    }

    const onOpenEvent = () => setOpen(true)

    window.addEventListener("keydown", onGlobalKey)
    window.addEventListener("portfolio:open-command", onOpenEvent)
    return () => {
      window.removeEventListener("keydown", onGlobalKey)
      window.removeEventListener("portfolio:open-command", onOpenEvent)
    }
  }, [closePalette, open])

  useEffect(() => {
    if (open) {
      const id = window.setTimeout(() => inputRef.current?.focus(), 20)
      return () => window.clearTimeout(id)
    }
  }, [open])

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick command menu"
      onClick={closePalette}
      className="fixed inset-0 z-50 flex items-start justify-center bg-background/70 px-4 pt-[14vh] backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-popover text-popover-foreground shadow-2xl"
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <IconSearch className="size-4 shrink-0 text-muted-foreground" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault()
                setActiveIndex((prev) =>
                  filtered.length === 0 ? 0 : (prev + 1) % filtered.length
                )
              } else if (e.key === "ArrowUp") {
                e.preventDefault()
                setActiveIndex((prev) =>
                  filtered.length === 0
                    ? 0
                    : (prev - 1 + filtered.length) % filtered.length
                )
              } else if (e.key === "Enter" && filtered[activeIndex]) {
                e.preventDefault()
                filtered[activeIndex].run()
              }
            }}
            placeholder="Jump to section, inspect a work, copy email or BibTeX..."
            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <button
            type="button"
            onClick={closePalette}
            aria-label="Close command menu"
            className="flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <IconX className="size-3.5" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[340px] overflow-y-auto p-2">
          {feedback ? (
            <div className="flex items-center justify-center gap-2 py-8 text-sm font-medium text-accent">
              <IconCheck className="size-4" />
              <span>{feedback}</span>
            </div>
          ) : filtered.length === 0 ? (
            <p className="py-8 text-center text-xs text-muted-foreground">
              No matching sections, works, or actions.
            </p>
          ) : (
            <ul className="space-y-0.5">
              {filtered.map((item, idx) => {
                const isActive = idx === activeIndex
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.run}
                      className={cn(
                        "flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors",
                        isActive
                          ? "bg-secondary text-foreground"
                          : "text-foreground/85 hover:bg-secondary/60"
                      )}
                    >
                      <div className="min-w-0">
                        <p className="truncate font-medium">{item.label}</p>
                        <p className="text-[11px] text-muted-foreground">
                          {item.group} · {item.hint}
                        </p>
                      </div>
                      <span className="shrink-0 text-muted-foreground">
                        {item.id === "act-theme" ? (
                          <IconMoon className="size-3.5" />
                        ) : item.id.startsWith("act-email") ||
                          item.id.startsWith("act-bibtex") ? (
                          <IconCopy className="size-3.5" />
                        ) : (
                          <IconArrowUpRight className="size-3.5" />
                        )}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        {/* Footer Hints */}
        <div className="flex items-center justify-between border-t border-border px-4 py-2 text-[11px] text-muted-foreground">
          <span>↑↓ Navigate · ↵ Select</span>
          <span>ESC Close</span>
        </div>
      </div>
    </div>
  )
}
