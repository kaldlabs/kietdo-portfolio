"use client"

import { IconArrowUpRight } from "@tabler/icons-react"
import { openWorkInGallery } from "./command-palette"

export function ProjectJumpLink({
  name,
  href,
}: {
  name: string
  href?: string
}) {
  if (!href) {
    return <span>{name}</span>
  }

  if (href.startsWith("#work:")) {
    const projectId = href.slice("#work:".length)
    return (
      <button
        type="button"
        onClick={() => openWorkInGallery(projectId)}
        className="inline-flex cursor-pointer items-center gap-1 text-left transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span>{name}</span>
        <IconArrowUpRight className="size-3.5" />
      </button>
    )
  }

  const external = href.startsWith("http")
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="inline-flex items-center gap-1 transition-colors hover:text-accent"
    >
      <span>{name}</span>
      <IconArrowUpRight className="size-3.5" />
    </a>
  )
}
