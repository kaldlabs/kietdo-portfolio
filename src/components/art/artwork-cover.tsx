import type { ProjectItem } from "@/data/cv"
import { assetPath } from "@/lib/utils"
import Image from "next/image"

export function ArtworkCover({
  project,
  contain = false,
}: {
  project: ProjectItem
  contain?: boolean
}) {
  if (project.image) {
    return (
      <div
        className={`relative h-full w-full overflow-hidden ${
          contain ? "bg-muted/35 p-2" : "bg-muted/40"
        }`}
      >
        <Image
          src={assetPath(project.image)}
          alt={project.title}
          fill
          sizes={
            contain
              ? "(max-width: 768px) 92vw, 640px"
              : "(max-width: 768px) 90vw, (max-width: 1024px) 46vw, 32vw"
          }
          className={
            contain
              ? "object-contain p-1 transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              : "object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          }
        />
      </div>
    )
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-white via-slate-50 to-sky-50/75 text-foreground/90 dark:from-muted/60 dark:via-background dark:to-secondary/50">
      {project.id === "ofivi" && (
        <div className="relative flex h-full w-full items-center justify-center p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,118,168,0.1)_0%,transparent_68%)] dark:bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.16)_0%,transparent_70%)]"
          />
          <div className="relative rounded-2xl px-6 py-3 transition-transform duration-700 ease-out group-hover:scale-[1.04] dark:bg-white/95 dark:shadow-sm">
            <div className="relative h-12 w-44 sm:h-14 sm:w-52">
              <Image
                src={assetPath("/images/mockup/ofivi-logo.png")}
                alt="Ofivi logo"
                fill
                sizes="220px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}

      {project.id === "turnip-english" && (
        <div className="flex h-full w-full items-center justify-center p-4 sm:p-5">
          <div className="flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-border bg-background/95 p-3.5 shadow-xs transition-transform duration-700 ease-out group-hover:scale-[1.02]">
            <div className="flex items-center justify-between border-b border-border/80 pb-2 text-[10px]">
              <div className="flex items-center gap-1.5 font-semibold tracking-tight text-foreground">
                <span className="size-2 rounded-full bg-accent" />
                <span>LangGraph StateGraph</span>
              </div>
              <span className="rounded-full bg-secondary px-2 py-0.5 text-[9px] font-medium text-muted-foreground">
                Qwen2.5 · BGE-M3
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 py-2.5 text-[9px]">
              <div className="flex flex-col justify-between rounded-lg border border-border/70 bg-muted/35 p-2">
                <p className="font-semibold uppercase tracking-wider text-accent">
                  Agent Routing
                </p>
                <div className="mt-1.5 space-y-1 text-foreground/85">
                  <div className="flex items-center justify-between">
                    <span>Tutor + RAG</span>
                    <span className="text-accent">Active</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Assessor</span>
                    <span className="text-muted-foreground">IELTS</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Roleplay</span>
                    <span className="text-muted-foreground">Coach</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-lg border border-border/70 bg-muted/35 p-2">
                <p className="font-semibold uppercase tracking-wider text-foreground/75">
                  Memory + Cache
                </p>
                <div className="mt-1.5 space-y-1 tabular-nums text-muted-foreground">
                  <div className="flex items-center justify-between">
                    <span>L1 / L2</span>
                    <span className="text-foreground/85">TTL + SQLite</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>L3 RAG</span>
                    <span className="text-foreground/85">ChromaDB</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Cache</span>
                    <span className="text-accent">cos ≥ 0.92</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-border/80 pt-2 text-[9px] text-muted-foreground">
              <span>YouTube Course Gen</span>
              <span>Whisper ASR · FastAPI</span>
            </div>
          </div>
        </div>
      )}

      {project.id === "viejobbert" && (
        <div className="flex h-full w-full items-center justify-center p-4 sm:p-5">
          <div className="flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-border bg-background/95 p-3.5 shadow-sm transition-transform duration-700 ease-out group-hover:scale-[1.02]">
            {/* App Top Bar */}
            <div className="flex items-center justify-between border-b border-border/80 pb-2 text-[10px]">
              <div className="flex items-center gap-1.5 font-semibold tracking-tight text-foreground">
                <span className="size-2 rounded-full bg-accent" />
                <span>VieJobBERT Demo UI</span>
              </div>
              <span className="rounded-full bg-secondary px-2 py-0.5 text-[9px] font-medium text-muted-foreground">
                PhoBERT-v2 · 60 labels
              </span>
            </div>

            {/* Simulated Job Input & Predicted Labels */}
            <div className="grid grid-cols-[0.92fr_1.08fr] gap-2.5 py-2.5 text-[10px]">
              <div className="rounded-lg border border-border/70 bg-muted/35 p-2 leading-snug text-muted-foreground">
                <p className="text-[9px] font-medium uppercase tracking-wider text-foreground/70">
                  Job Posting Input
                </p>
                <p className="mt-1 line-clamp-3 text-[10px] text-foreground/85">
                  Tuyển Kỹ sư AI / Python xây dựng hệ thống NLP &amp; RAG doanh nghiệp...
                </p>
              </div>

              <div className="space-y-1.5">
                {[
                  { label: "CNTT - Phần mềm", score: "0.94", width: "94%" },
                  { label: "Quản lý dự án", score: "0.81", width: "81%" },
                  { label: "Tư vấn", score: "0.68", width: "68%" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-md border border-border/60 bg-muted/25 px-2 py-1"
                  >
                    <div className="flex items-center justify-between text-[9px]">
                      <span className="truncate font-medium text-foreground">
                        {item.label}
                      </span>
                      <span className="tabular-nums text-accent">
                        {item.score}
                      </span>
                    </div>
                    <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-border/60">
                      <div
                        className="h-full rounded-full bg-accent/80"
                        style={{ width: item.width }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Paper Archival Footer Metrics */}
            <div className="flex items-center justify-between border-t border-border/80 pt-2 text-[9px] tabular-nums text-muted-foreground">
              <span>LCA F1-Macro: 0.8171</span>
              <span>F1-Micro: 0.8673</span>
            </div>
          </div>
        </div>
      )}

      {project.id === "degraded-ocr" && (
        <div className="flex h-full w-full items-center justify-center p-4 sm:p-5">
          <div className="flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-border bg-background/95 p-3.5 shadow-xs transition-transform duration-700 ease-out group-hover:scale-[1.02]">
            <div className="flex items-center justify-between border-b border-border/80 pb-2 text-[10px]">
              <div className="flex items-center gap-1.5 font-semibold tracking-tight text-foreground">
                <span className="size-2 rounded-full bg-accent" />
                <span>VLM OCR · BBox QA</span>
              </div>
              <span className="rounded-full bg-secondary px-2 py-0.5 text-[9px] font-medium tabular-nums text-muted-foreground">
                186 / 186 Fields
              </span>
            </div>

            <div className="grid grid-cols-[0.88fr_1.12fr] gap-2.5 py-2.5 text-[10px]">
              {/* Skewed Scan Preview */}
              <div className="relative flex flex-col justify-between overflow-hidden rounded-lg border border-border/70 bg-muted/35 p-2">
                <div className="space-y-1.5 opacity-75">
                  <div className="h-1.5 w-3/4 -rotate-2 rounded bg-foreground/25" />
                  <div className="h-1.5 w-full -rotate-1 rounded border border-dashed border-accent bg-accent/15" />
                  <div className="h-1.5 w-5/6 -rotate-2 rounded bg-foreground/20" />
                  <div className="h-1.5 w-2/3 -rotate-1 rounded bg-foreground/20" />
                </div>
                <span className="mt-1 text-[8px] font-medium uppercase tracking-wider text-accent">
                  Deskew + BBox
                </span>
              </div>

              {/* Structured 186-Field Schema Output */}
              <div className="space-y-1.5 text-[9px] tabular-nums">
                {[
                  { key: "owner_name", val: "Verified" },
                  { key: "parcel_id", val: "LLM QA ✓" },
                  { key: "area_sqm", val: "JSON Pair" },
                ].map((row) => (
                  <div
                    key={row.key}
                    className="flex items-center justify-between rounded-md border border-border/60 bg-muted/25 px-2 py-1"
                  >
                    <span className="font-medium text-foreground/85">
                      {row.key}
                    </span>
                    <span className="text-accent">{row.val}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-border/80 pt-2 text-[9px] text-muted-foreground">
              <span>Block split &amp; merge UI</span>
              <span>Human-in-the-Loop</span>
            </div>
          </div>
        </div>
      )}

      {project.id === "huit-gpu" && (
        <div className="flex h-full w-full items-center justify-center p-4 sm:p-5">
          <div className="flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-border bg-background/95 p-3.5 shadow-xs transition-transform duration-700 ease-out group-hover:scale-[1.02]">
            <div className="flex items-center justify-between border-b border-border/80 pb-2 text-[10px]">
              <div className="flex items-center gap-1.5 font-semibold tracking-tight text-foreground">
                <span className="size-2 rounded-full bg-emerald-500" />
                <span>Proxmox VE · R750</span>
              </div>
              <span className="rounded-full bg-secondary px-2 py-0.5 text-[9px] font-medium text-muted-foreground">
                VFIO Passthrough
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 py-2.5 text-[9px]">
              {["GPU 0 · NVIDIA A2", "GPU 1 · NVIDIA A2"].map((gpu) => (
                <div
                  key={gpu}
                  className="flex flex-col justify-between rounded-lg border border-border/70 bg-muted/35 p-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-foreground">{gpu}</span>
                  </div>
                  <div className="mt-2 space-y-1">
                    <div className="flex items-center justify-between text-muted-foreground">
                      <span>CUDA</span>
                      <span className="text-accent">Online</span>
                    </div>
                    <div className="h-1 w-full overflow-hidden rounded-full bg-border/60">
                      <div className="h-full w-4/5 rounded-full bg-accent/80" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-border/80 pt-2 text-[9px] tabular-nums text-muted-foreground">
              <span>JupyterHub Pods</span>
              <span>Isolated Teaching Labs</span>
            </div>
          </div>
        </div>
      )}

      {project.id === "tax-scraper" && (
        <div className="flex h-full w-full items-center justify-center p-4 sm:p-5">
          <div className="grid h-full w-full grid-cols-2 gap-2.5 overflow-hidden rounded-xl border border-border bg-background/95 p-3 shadow-xs transition-transform duration-700 ease-out group-hover:scale-[1.02]">
            {/* Scheduled ETL Crawler Track */}
            <div className="flex flex-col justify-between rounded-lg border border-border/70 bg-muted/35 p-2.5">
              <div className="space-y-1">
                <p className="text-[9px] font-semibold uppercase tracking-wider text-accent">
                  CI · Selenium ETL
                </p>
                <p className="text-[10px] font-medium leading-tight text-foreground">
                  Tax &amp; E-Invoice
                </p>
              </div>
              <div className="space-y-1 text-[9px] tabular-nums text-muted-foreground">
                <div className="flex items-center justify-between border-b border-border/60 pb-0.5">
                  <span>hoadondientu</span>
                  <span className="text-foreground/80">Synced</span>
                </div>
                <div className="flex items-center justify-between border-b border-border/60 pb-0.5">
                  <span>thuedientu</span>
                  <span className="text-foreground/80">PostgreSQL</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Jenkins</span>
                  <span className="text-accent">Scheduled</span>
                </div>
              </div>
            </div>

            {/* YOLOv8 & OpenCV Vision Track */}
            <div className="relative flex flex-col justify-between rounded-lg border border-border/70 bg-muted/35 p-2.5">
              <div className="flex items-center justify-between text-[9px]">
                <span className="font-semibold uppercase tracking-wider text-foreground/85">
                  YOLOv8 · CV
                </span>
                <span className="size-1.5 rounded-full bg-accent" />
              </div>

              <div className="my-auto flex items-center justify-center py-2">
                <div className="relative flex h-14 w-full items-center justify-center rounded-md border border-dashed border-accent/65 bg-background/60">
                  <span className="text-[10px] font-medium tracking-wider text-foreground">
                    PLATE · DETECT
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between text-[9px] text-muted-foreground">
                <span>OpenCV</span>
                <span>Flask UI</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
