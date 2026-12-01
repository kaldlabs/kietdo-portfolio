import { ArtWorksGallery } from "@/components/art/art-works-gallery"
import { CopyTextButton } from "@/components/art/copy-text-button"
import { FluidSilkCanvas } from "@/components/art/fluid-silk-canvas"
import { HeroParallaxStage } from "@/components/art/hero-parallax-stage"
import { HeroTelemetry } from "@/components/art/hero-telemetry"
import { InkFlowCanvas } from "@/components/art/ink-flow-canvas"
import { LissajousSignature } from "@/components/art/lissajous-seal"
import { ProjectJumpLink } from "@/components/art/project-jump-link"
import { TiltPortraitCard } from "@/components/art/tilt-portrait-card"
import { ParallaxLayer } from "@/components/parallax/parallax-layer"
import {
  EDUCATION,
  EXPERIENCES,
  IEEE_BIBTEX,
  PROFILE,
  PUBLICATION,
  SKILL_GROUPS,
} from "@/data/cv"
import { IconArrowDownRight, IconArrowUpRight } from "@tabler/icons-react"

export default function Home() {
  return (
    <div className="space-y-24 pb-10 sm:space-y-28">
      {/* 01 · Hero Exhibition — Full-bleed WebGL Fluid Silk Shader + Multi-Plane Parallax */}
      <HeroParallaxStage
        background={<FluidSilkCanvas />}
        footnote={<HeroTelemetry />}
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card/75 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-foreground/80 shadow-2xs backdrop-blur-md dark:bg-background/60 dark:shadow-none">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-emerald-500"
          />
          <span>
            {PROFILE.name} · {PROFILE.role}
          </span>
        </div>

        <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl lg:leading-[1.08]">
          Intelligence, Engineered.
          <span className="mt-2 block text-2xl font-normal tracking-tight text-foreground/75 sm:text-4xl lg:text-5xl">
            From Research to Production.
          </span>
        </h1>

        <p className="max-w-xl text-sm leading-relaxed text-foreground/75 sm:text-base">
          {PROFILE.bio}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href="#works"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            <span>Selected Works</span>
            <IconArrowDownRight className="size-4" />
          </a>

          <a
            href={PUBLICATION.doi}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/85 px-5 py-2.5 text-sm font-medium text-foreground backdrop-blur-md transition-colors hover:bg-secondary dark:bg-background/65"
          >
            <span>IEEE Access Q1</span>
            <IconArrowUpRight className="size-4" />
          </a>

          <CopyTextButton
            text={PROFILE.email}
            label={PROFILE.email}
            copiedLabel="Copied email"
          />
        </div>
      </HeroParallaxStage>

      {/* 02 · Research Exhibition — 3-Plane Parallax (Ink Flow-Field vs Prose vs Stats) */}
      <section
        id="research"
        tabIndex={-1}
        className="mx-auto max-w-6xl scroll-mt-24 px-4 focus:outline-none sm:px-8"
      >
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-[0_12px_40px_rgba(15,23,42,0.06)] dark:bg-background dark:shadow-none">
          <ParallaxLayer
            fromY={-36}
            toY={36}
            className="pointer-events-none absolute -inset-y-12 inset-x-0"
          >
            <InkFlowCanvas />
          </ParallaxLayer>

          <div className="relative z-10 grid lg:grid-cols-[1.1fr_0.9fr]">
            {/* Left Matte Gallery Plate */}
            <div className="flex flex-col justify-between gap-8 border-b border-border bg-card/90 p-8 backdrop-blur-md dark:bg-background/90 sm:p-12 lg:border-r lg:border-b-0">
              <ParallaxLayer fromY={18} toY={-18} className="space-y-8">
                <div className="space-y-4">
                  <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
                    02 // Research Exhibition · {PUBLICATION.venue} ({PUBLICATION.year})
                  </p>

                  <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
                    VietJobs-37K &amp; VieJobBERT
                  </h2>

                  <p className="max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {PUBLICATION.contribution}
                  </p>
                </div>

                <div className="space-y-5">
                  <p className="font-mono text-xs text-muted-foreground">
                    {PUBLICATION.authors} · {PUBLICATION.volume} · {PUBLICATION.badge}
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={PUBLICATION.doi}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
                    >
                      <span>Read Paper</span>
                      <IconArrowUpRight className="size-3.5" />
                    </a>
                    <a
                      href={PUBLICATION.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/70 px-5 py-2 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
                    >
                      <span>GitHub Benchmark</span>
                      <IconArrowUpRight className="size-3.5" />
                    </a>
                    <CopyTextButton
                      text={IEEE_BIBTEX}
                      label="Copy BibTeX"
                      copiedLabel="Copied BibTeX"
                    />
                  </div>
                </div>
              </ParallaxLayer>
            </div>

            {/* Right Open Generative Flow Canvas + Faster Floating Stat Plane */}
            <div className="flex min-h-[340px] flex-col justify-between gap-8 p-6 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full border border-border/80 bg-card/85 px-3 py-1 text-[11px] font-medium text-muted-foreground backdrop-blur-md dark:bg-background/70">
                  {PUBLICATION.venue} · Vol. 14
                </span>
                <span className="rounded-full border border-border/80 bg-card/85 px-3 py-1 text-[11px] text-muted-foreground backdrop-blur-md dark:bg-background/70">
                  Ink Flow-Field · Move cursor
                </span>
              </div>

              <ParallaxLayer fromY={42} toY={-42} className="my-auto">
                <div className="grid grid-cols-2 gap-3.5">
                  {PUBLICATION.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-border/80 bg-card/85 p-5 shadow-xs backdrop-blur-md dark:bg-background/75 dark:shadow-none"
                    >
                      <p className="text-2xl font-semibold tabular-nums tracking-tight text-foreground sm:text-3xl">
                        {stat.value}
                      </p>
                      <p className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </ParallaxLayer>

              <p className="text-right text-[11px] text-muted-foreground/85">
                Multi-label occupation classification · 6-seed reproducibility
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 03 · Selected Works Exhibition — Differential Header vs Gallery Parallax */}
      <section
        id="works"
        tabIndex={-1}
        className="relative mx-auto max-w-6xl scroll-mt-24 px-4 focus:outline-none sm:px-8"
      >
        <div
          aria-hidden="true"
          className="tech-dot-matrix pointer-events-none absolute -top-8 inset-x-4 h-44"
        />
        <ParallaxLayer fromY={20} toY={-20}>
          <div className="relative mx-auto mb-12 max-w-3xl space-y-3 text-center">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
              03 // Selected Works
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Applied Systems &amp; Craft
            </h2>
            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Three featured works per frame. Click any plate to inspect technical
              notes, benchmarks, and source links.
            </p>
          </div>
        </ParallaxLayer>

        <ParallaxLayer fromY={44} toY={-32}>
          <ArtWorksGallery />
        </ParallaxLayer>
      </section>

      {/* 04 · Editorial Experience & Foundations Ledger — Differential Dual-Column Parallax */}
      <section
        id="experience"
        tabIndex={-1}
        className="relative mx-auto max-w-6xl scroll-mt-24 px-4 focus:outline-none sm:px-8"
      >
        <div
          aria-hidden="true"
          className="tech-dot-matrix pointer-events-none absolute -top-8 inset-x-4 h-40"
        />
        <ParallaxLayer fromY={20} toY={-16}>
          <div className="relative mx-auto max-w-3xl space-y-3 text-center">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
              04 // Ledger &amp; Foundations
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Practice &amp; Foundations
            </h2>
          </div>
        </ParallaxLayer>

        {/* Minimalist Hairline Ledger Grid */}
        <div className="mt-12 grid gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Left: Work Experience (slower plane) */}
          <ParallaxLayer fromY={22} toY={-22} className="space-y-6">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Experience
            </h3>

            <div className="divide-y divide-border border-y border-border">
              {EXPERIENCES.map((exp) => (
                <div key={exp.company} className="space-y-4 py-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h4 className="text-lg font-medium tracking-tight text-foreground">
                        {exp.company}
                      </h4>
                      <p className="text-sm text-muted-foreground">{exp.role}</p>
                    </div>
                    <span className="font-mono text-xs text-muted-foreground">
                      {exp.period}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {exp.projects.map((proj) => (
                      <div key={proj.name} className="space-y-1.5">
                        <div className="flex items-center gap-2 text-sm font-medium text-foreground/90">
                          <ProjectJumpLink name={proj.name} href={proj.href} />
                        </div>
                        <ul className="space-y-1 text-sm leading-relaxed text-muted-foreground">
                          {proj.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </ParallaxLayer>

          {/* Right: Portrait Archive, Education & Disciplines Index (faster plane) */}
          <ParallaxLayer fromY={52} toY={-42} className="space-y-10">
            <div className="space-y-5">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Profile & Education
              </h3>

              <div className="grid items-center gap-6 border-y border-border py-6 sm:grid-cols-[155px_1fr]">
                <TiltPortraitCard
                  src="/images/avt-card.png"
                  alt="Kiet Do collectible studio portrait"
                />

                <div className="flex flex-col justify-between gap-3">
                  <div className="space-y-1.5">
                    <p className="text-xs tabular-nums text-muted-foreground">
                      {EDUCATION.period}
                    </p>
                    <h4 className="text-lg font-medium tracking-tight text-foreground">
                      {EDUCATION.university}
                    </h4>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {EDUCATION.degree}
                    </p>
                  </div>

                  <div className="space-y-1.5 pt-2">
                    <p className="text-xs font-medium tabular-nums text-foreground/85">
                      GPA {EDUCATION.gpa} · {EDUCATION.english}
                    </p>
                    <ul className="space-y-1 text-xs leading-relaxed text-muted-foreground">
                      {EDUCATION.activities.map((act) => (
                        <li key={act}>{act}</li>
                      ))}
                      <li>IEEE Access First Author (2026)</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Disciplines & Stack
              </h3>

              <dl className="divide-y divide-border border-y border-border">
                {SKILL_GROUPS.map((group) => (
                  <div
                    key={group.title}
                    className="grid gap-2 py-3.5 sm:grid-cols-[190px_1fr] sm:items-start"
                  >
                    <dt className="whitespace-nowrap pt-0.5 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                      {group.title}
                    </dt>
                    <dd className="flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-border/80 bg-card px-2 py-0.5 text-xs font-medium text-foreground/90 shadow-2xs dark:bg-secondary/50 dark:shadow-none"
                        >
                          {item}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </ParallaxLayer>
        </div>

        {/* Closing Contact Plate with Lissajous Horizon */}
        <div className="relative mt-20 space-y-5 overflow-hidden border-t border-border pt-16 pb-4 text-center">
          <LissajousSignature
            variant="horizon"
            className="pointer-events-none absolute top-1/2 left-1/2 h-52 w-[620px] -translate-x-1/2 -translate-y-1/2 opacity-85"
          />
          <p className="relative z-10 text-2xl font-medium tracking-tight text-foreground sm:text-4xl">
            Let&apos;s build intelligent systems with clarity.
          </p>
          <div className="relative z-10 flex flex-wrap items-center justify-center gap-3">
            <CopyTextButton
            text={PROFILE.email}
            label={PROFILE.email}
            copiedLabel="Copied email"
          />
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
            >
              <span>LinkedIn</span>
              <IconArrowUpRight className="size-3.5" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
            >
              <span>GitHub</span>
              <IconArrowUpRight className="size-3.5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
