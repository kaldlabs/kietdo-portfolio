import { PROFILE } from "@/data/cv"
import React from "react"
import { CommandPalette } from "../art/command-palette"
import { CursorInkTrail } from "../art/cursor-ink-trail"
import { ScrollProgressBar } from "../art/scroll-progress-bar"
import { ScrollToTopButton } from "../art/scroll-to-top-button"
import { Header } from "./header"

export const LayoutWithHeader = ({
  children,
}: {
  children: React.ReactNode
}) => {
  return (
    <div className="relative flex min-h-dvh w-full flex-col bg-background font-sans text-foreground">
      <a
        href="#overview"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <ScrollProgressBar />
      <CursorInkTrail />
      <Header />
      <CommandPalette />
      <ScrollToTopButton />

      <main className="w-full flex-1">{children}</main>

      <footer className="mx-auto mt-20 flex w-full max-w-6xl flex-col items-center justify-between gap-4 border-t border-border px-4 py-8 text-center text-xs text-muted-foreground sm:flex-row sm:px-8 sm:text-left">
        <p className="font-mono tracking-wide">
          {PROFILE.shortName} · {PROFILE.location}
        </p>
        <div className="flex items-center gap-6">
          <a
            href={`mailto:${PROFILE.email}`}
            className="transition-colors hover:text-foreground"
          >
            {PROFILE.email}
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            GitHub
          </a>
        </div>
      </footer>
    </div>
  )
}
