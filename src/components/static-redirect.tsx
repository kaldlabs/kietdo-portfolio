"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

/** Client-side redirect compatible with Next.js static export and basePath. */
export function StaticRedirect({
  to,
  label,
}: {
  to: string
  label: string
}) {
  const router = useRouter()

  useEffect(() => {
    router.replace(to)
  }, [router, to])

  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <p className="text-sm text-muted-foreground">Redirecting to {label}…</p>
      <Link
        href={to}
        className="mt-3 text-sm font-medium text-foreground underline underline-offset-4"
      >
        Open {label}
      </Link>
    </main>
  )
}
