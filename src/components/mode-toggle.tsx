"use client"

import { Button } from "@/components/ui/button"
import { Monitor, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

const THEME_ORDER = ["dark", "light", "system"] as const
type ThemeMode = (typeof THEME_ORDER)[number]

const THEME_META: Record<
  ThemeMode,
  { label: string; nextLabel: string; Icon: typeof Moon }
> = {
  dark: { label: "Dark", nextLabel: "Light", Icon: Moon },
  light: { label: "Light", nextLabel: "System", Icon: Sun },
  system: { label: "System", nextLabel: "Dark", Icon: Monitor },
}

export function ModeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const current: ThemeMode =
    mounted && (theme === "dark" || theme === "light" || theme === "system")
      ? theme
      : "dark"

  const nextTheme =
    THEME_ORDER[(THEME_ORDER.indexOf(current) + 1) % THEME_ORDER.length]
  const { label, nextLabel, Icon } = THEME_META[current]

  return (
    <Button
      type="button"
      variant="outline"
      onClick={() => setTheme(nextTheme)}
      aria-label={`Theme: ${label}. Click to switch to ${nextLabel}.`}
      title={`Theme: ${label} (click for ${nextLabel})`}
      className="h-9 gap-1.5 rounded-full border border-border bg-background/60 px-3 text-xs font-medium backdrop-blur-md transition-colors hover:bg-secondary"
    >
      <Icon className="size-4" />
      <span className="hidden sm:inline">{label}</span>
    </Button>
  )
}
