"use client"

import { PROFILE } from "@/data/cv"
import { cn } from "@/lib/utils"
import {
  IconArrowUpRight,
  IconBrandGithub,
  IconBrandLinkedin,
  IconMail,
  IconMenu2,
  IconSearch,
  IconX,
} from "@tabler/icons-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useCallback, useEffect, useRef, useState } from "react"
import { ModeToggle } from "../mode-toggle"
import {
  CommandPaletteTrigger,
  openCommandPalette,
} from "../art/command-palette"
import { Logo } from "../svg/logo"
import { Button } from "../ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "../ui/drawer"

const SECTION_LINKS = [
  { title: "Overview", id: "overview" },
  { title: "Research", id: "research" },
  { title: "Works", id: "works" },
  { title: "Experience", id: "experience" },
] as const

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const commandTimerRef = useRef<number | null>(null)
  const pathname = usePathname()
  const isHome = pathname === "/"

  const handleOpenCommandFromDrawer = useCallback(() => {
    setIsDrawerOpen(false)
    if (commandTimerRef.current !== null) {
      window.clearTimeout(commandTimerRef.current)
    }
    // Wait for Vaul drawer close transition so focus returns cleanly to the command input.
    commandTimerRef.current = window.setTimeout(() => {
      commandTimerRef.current = null
      openCommandPalette()
    }, 220)
  }, [])

  useEffect(() => {
    return () => {
      if (commandTimerRef.current !== null) {
        window.clearTimeout(commandTimerRef.current)
      }
    }
  }, [])

  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 24)
  }, [])

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [handleScroll])

  // Track active section and update .target-current + aria-current
  useEffect(() => {
    if (!isHome) return
    const navEl = navRef.current
    if (!navEl) return

    const navLinks = Array.from(navEl.querySelectorAll("a"))
    const sections = SECTION_LINKS.map((s) =>
      document.getElementById(s.id)
    ).filter((el): el is HTMLElement => el !== null)

    const setActive = (activeId: string) => {
      navLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${activeId}`
        link.classList.toggle("target-current", isActive)
        link.setAttribute("aria-current", isActive ? "true" : "false")
      })
    }

    setActive("overview")

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const activeId = entry.target.getAttribute("id")
          if (activeId) setActive(activeId)
        })
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: 0 }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [isHome])

  return (
    <header className="sticky top-4 z-40 px-4">
      <div
        className={cn(
          "mx-auto grid max-w-6xl grid-cols-2 items-center gap-4 rounded-full px-4 py-2.5 transition-all duration-300 sm:grid-cols-[1fr_auto_1fr]",
          isScrolled
            ? "border border-border bg-card/85 shadow-sm backdrop-blur-xl dark:bg-background/80"
            : "border border-transparent bg-transparent"
        )}
      >
        {/* Left Mark */}
        <div className="flex items-center justify-self-start">
          <Link
            href={isHome ? "#overview" : "/"}
            className="flex items-center gap-2 rounded-full px-1 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Logo className="h-8 w-14 transition-transform duration-300 hover:scale-105" />
          </Link>
        </div>

        {/* Geometric Center Navigation */}
        <nav
          ref={navRef}
          aria-label="Primary section navigation"
          className="scrollspy-nav hidden items-center justify-center gap-1 justify-self-center sm:flex"
        >
          {SECTION_LINKS.map((item) => {
            const href = isHome ? `#${item.id}` : `/#${item.id}`
            return (
              <Link
                key={item.id}
                href={href}
                className="rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide text-muted-foreground transition-colors duration-200 hover:text-foreground"
              >
                {item.title}
              </Link>
            )
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center justify-end gap-2 justify-self-end">
          <CommandPaletteTrigger />

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="flex size-9 items-center justify-center rounded-full border border-border bg-background/60 text-foreground backdrop-blur-md transition-colors hover:bg-secondary"
          >
            <IconBrandGithub className="size-4" />
          </a>

          <ModeToggle />

          <Drawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
            <DrawerTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                aria-label="Open navigation menu"
                className="size-9 rounded-full sm:hidden"
              >
                <IconMenu2 className="size-4" />
              </Button>
            </DrawerTrigger>
            <DrawerContent className="min-h-[48dvh]">
              <DrawerHeader className="flex flex-row items-center justify-between border-b border-border pb-4">
                <DrawerTitle className="flex items-center gap-2 text-lg font-medium tracking-tight">
                  <Logo className="h-7 w-12" />
                  <span>{PROFILE.shortName}</span>
                </DrawerTitle>
                <DrawerClose asChild>
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label="Close menu"
                    className="size-9 rounded-full"
                  >
                    <IconX className="size-4" />
                  </Button>
                </DrawerClose>
              </DrawerHeader>

              <div className="flex flex-col gap-1.5 px-6 pt-5 pb-[max(1.75rem,env(safe-area-inset-bottom))]">
                {SECTION_LINKS.map((item, idx) => (
                  <Link
                    key={item.id}
                    href={isHome ? `#${item.id}` : `/#${item.id}`}
                    onClick={() => setIsDrawerOpen(false)}
                    className="flex items-center justify-between rounded-xl px-4 py-3 text-base text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="text-lg font-medium tracking-tight">
                      {item.title}
                    </span>
                    <span className="text-xs tabular-nums text-muted-foreground">
                      0{idx + 1}
                    </span>
                  </Link>
                ))}

                <div className="mt-3 flex flex-col gap-2.5 border-t border-border/80 pt-5">
                  <button
                    type="button"
                    onClick={handleOpenCommandFromDrawer}
                    className="flex min-h-11 w-full cursor-pointer items-center justify-between rounded-xl border border-border bg-secondary/45 px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="flex items-center gap-2.5">
                      <IconSearch className="size-4 text-muted-foreground" />
                      <span>Open Quick Menu</span>
                    </span>
                    <span className="rounded-md border border-border bg-background/80 px-1.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                      ⌘K
                    </span>
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      onClick={() => setIsDrawerOpen(false)}
                      className="flex min-h-10 items-center justify-between rounded-xl border border-border/80 bg-background/70 px-3.5 py-2.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span className="flex items-center gap-2">
                        <IconMail className="size-3.5 text-muted-foreground" />
                        <span>Email</span>
                      </span>
                      <IconArrowUpRight className="size-3.5 text-muted-foreground" />
                    </a>

                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsDrawerOpen(false)}
                      className="flex min-h-10 items-center justify-between rounded-xl border border-border/80 bg-background/70 px-3.5 py-2.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span className="flex items-center gap-2">
                        <IconBrandLinkedin className="size-3.5 text-muted-foreground" />
                        <span>LinkedIn</span>
                      </span>
                      <IconArrowUpRight className="size-3.5 text-muted-foreground" />
                    </a>
                  </div>
                </div>
              </div>
            </DrawerContent>
          </Drawer>
        </div>
      </div>
    </header>
  )
}
