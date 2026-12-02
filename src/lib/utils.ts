import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? ""

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Prepend Next.js basePath to root-relative public assets when exported to a subpath. */
export function assetPath(path: string): string {
  if (!path.startsWith("/") || (BASE_PATH && path.startsWith(`${BASE_PATH}/`))) {
    return path
  }
  return `${BASE_PATH}${path}`
}
