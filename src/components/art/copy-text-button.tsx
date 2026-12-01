"use client"

import { cn } from "@/lib/utils"
import { IconCheck, IconCopy } from "@tabler/icons-react"
import { useState } from "react"

interface CopyTextButtonProps {
  text: string
  label: string
  copiedLabel: string
  className?: string
}

export function CopyTextButton({
  text,
  label,
  copiedLabel,
  className,
}: CopyTextButtonProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        "inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-white/85 px-4 py-2 text-xs font-medium text-foreground shadow-[0_1px_4px_rgba(15,23,42,0.05)] backdrop-blur-md transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:bg-background/70 dark:shadow-none",
        className
      )}
    >
      {copied ? (
        <>
          <IconCheck className="size-3.5 text-accent" />
          <span>{copiedLabel}</span>
        </>
      ) : (
        <>
          <IconCopy className="size-3.5 text-muted-foreground" />
          <span>{label}</span>
        </>
      )}
    </button>
  )
}
