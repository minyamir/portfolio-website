
import { Badge } from "@/components/ui/badge"

import {
  Trophy,
  Award,
  Gift,
  Sparkles,
  CalendarDays,
  MapPin,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react"

// ==========================================
// TYPES
// ==========================================

type Prize = {
  title: string
  description: string
  icon: LucideIcon
}

// ==========================================
// ACHIEVEMENT PHOTOS
// ==========================================

const achievementPhotos = [
  {
    src: "/photo1.jpg",
    alt: "Hackathon achievement photograph 1",
  },
  {
    src: "/photo2.jpg",
    alt: "Hackathon achievement photograph 2",
  },
]

// ==========================================
// STATISTICS
// ==========================================

const statistics = [
  {
    value: "1st",
    label: "Place Winner",
  },
  {
    value: "16",
    label: "Competing Teams",
  },
  {
    value: "80+",
    label: "Participants",
  },
]

// ==========================================
// PRIZES AND AWARDS
// ==========================================

const prizes: Prize[] = [
  {
    title: "Winner's Certificate",
    description: "Official first-place recognition.",
    icon: Award,
  },
  {
    title: "1 Year ChatGPT Pro",
    description: "One-year subscription award received.",
    icon: Sparkles,
  },
  {
    title: "$1,000 OpenAI API Credits",
    description: "Announced first-place team prize.",
    icon: Gift,
  },
]

// ==========================================
// ACHIEVEMENTS COMPONENT
// ==========================================

export function Achievements() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="relative overflow-hidden scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16"
    >

      {/* BACKGROUND EFFECTS */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-40 top-10 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />

        <div className="absolute -right-40 bottom-10 h-72 w-72 rounded-full bg-accent/5 blur-3xl" />
      </div>

      {/* CENTERED CONTAINER */}

      <div className="relative z-10 mx-auto max-w-5xl">

        {/* ========================================== */}
        {/* SECTION HEADER */}
        {/* ========================================== */}

        <div className="mb-6 space-y-3">

          <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-widest text-primary">
            <span>05</span>

            <span className="h-px w-10 bg-primary/50" />

            Awards & Recognition
          </div>

          <h2
            id="achievements-heading"
            className="text-3xl font-bold tracking-tight sm:text-4xl"
          >
            Achievements
            <span className="text-primary">.</span>
          </h2>

          <div className="h-1 w-12 rounded-full bg-gradient-to-r from-primary to-accent" />

          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
            Milestones in innovation, teamwork and
            real-world software engineering.
          </p>

        </div>

        {/* ========================================== */}
        {/* COMPACT PHOTO GALLERY */}
        {/* ========================================== */}

        <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2">

          {achievementPhotos.map((photo, index) => (
            <figure
              key={photo.src}
              className="group relative overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
            >

              {/* ACTUAL ACHIEVEMENT PHOTO */}

              <div className="relative h-[180px] w-full overflow-hidden sm:h-[240px]">

<img
  src={photo.src}
  alt={photo.alt}
  loading="eager"
  decoding="async"
  onLoad={() => {
    console.log("Image loaded:", photo.src)
  }}
  onError={() => {
    console.error("Image failed:", photo.src)
  }}
  className="
    block h-full w-full
    object-contain
    transition-transform duration-700
    motion-safe:group-hover:scale-105
  "
/>

                {/* IMAGE NUMBER */}

                <div className="absolute left-3 top-3">

                  <Badge
                    variant="outline"
                    className="border-white/20 bg-black/60 font-mono text-[10px] text-white backdrop-blur-md"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </Badge>

                </div>

                {/* VIEW FULL IMAGE */}

                <a
                  href={photo.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View achievement photo ${index + 1}`}
                  className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>

              </div>

              {/* SMALL PHOTO CAPTION */}

              <figcaption className="flex items-center gap-2 border-t border-border px-3 py-2.5">

                <Trophy className="h-4 w-4 text-primary" />

                <span className="text-xs font-medium text-muted-foreground">
                  Hackathon Achievement
                </span>

              </figcaption>

            </figure>
          ))}

        </div>

        {/* ========================================== */}
        {/* MAIN AWARD CARD */}
        {/* ========================================== */}

        <article className="relative overflow-hidden rounded-xl border border-primary/20 bg-card/60 p-4 transition-colors duration-300 hover:border-primary/40 sm:p-6">

          {/* SUBTLE GLOW */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-primary/10 blur-3xl"
          />

          {/* ========================================== */}
          {/* AWARD HEADER */}
          {/* ========================================== */}

          <div className="relative mb-4 flex items-start gap-3 sm:gap-4">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 sm:h-14 sm:w-14">

              <Trophy className="h-6 w-6 text-primary sm:h-7 sm:w-7" />

            </div>

            <div className="space-y-2">

              <Badge
                variant="outline"
                className="gap-1.5 rounded-full border-primary/30 bg-primary/10 px-2.5 py-1 text-[10px] text-primary"
              >
                <Trophy className="h-3 w-3" />

                First Place Winner

              </Badge>

              <h3 className="text-lg font-bold tracking-tight sm:text-xl">

                OpenAI DevDay Exchange
                Community Hackathon

              </h3>

              {/* DATE AND LOCATION */}

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">

                <span className="flex items-center gap-1.5">

                  <CalendarDays className="h-3.5 w-3.5 text-primary" />

                  2026

                </span>

                <span className="flex items-center gap-1.5">

                  <MapPin className="h-3.5 w-3.5 text-primary" />

                  Bahir Dar, Ethiopia

                </span>

              </div>

            </div>

          </div>

          {/* ========================================== */}
          {/* WINNING PROJECT */}
          {/* ========================================== */}

          <div className="relative mb-4 rounded-lg border border-border bg-background/40 p-3 sm:p-4">

            <p className="mb-1.5 text-[10px] font-medium uppercase tracking-widest text-primary">

              Winning Project

            </p>

            <h4 className="mb-2 text-base font-bold">

              Bahir Dar AI Traffic Management System

            </h4>

            <p className="text-sm leading-relaxed text-muted-foreground">

              Our team secured first place by developing
              an AI-powered traffic management prototype
              for vehicle detection, tracking, counting
              and congestion analysis.

            </p>

            {/* TECHNOLOGY STACK */}

            <div className="mt-3 flex flex-wrap gap-1.5">

              {[
                "Python",
                "YOLO",
                "OpenCV",
                "FastAPI",
                "Computer Vision",
              ].map((technology) => (
                <Badge
                  key={technology}
                  variant="secondary"
                  className="rounded-md bg-secondary px-2 py-0.5 text-[10px] font-medium text-secondary-foreground"
                >
                  {technology}
                </Badge>
              ))}

            </div>

          </div>

          {/* ========================================== */}
          {/* COMPACT STATISTICS */}
          {/* ========================================== */}

          <div className="relative mb-5 grid grid-cols-3 divide-x divide-border rounded-lg border border-border bg-background/40">

            {statistics.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center justify-center gap-1 px-1 py-3 text-center sm:px-3 sm:py-4"
              >

                <p className="text-xl font-bold text-primary sm:text-2xl">

                  {stat.value}

                </p>

                <p className="text-[10px] text-muted-foreground sm:text-xs">

                  {stat.label}

                </p>

              </div>
            ))}

          </div>

          {/* ========================================== */}
          {/* PRIZES & AWARDS */}
          {/* ========================================== */}

          <div className="relative">

            <div className="mb-3 flex items-center gap-2">

              <Gift className="h-4 w-4 text-primary" />

              <h4 className="shrink-0 text-sm font-bold sm:text-base">

                Prizes & Awards

              </h4>

              <div className="h-px flex-1 bg-border" />

            </div>

            {/* COMPACT PRIZE CARDS */}

            <div className="grid gap-2 sm:grid-cols-3">

              {prizes.map((prize) => {
                const Icon = prize.icon

                return (
                  <div
                    key={prize.title}
                    className="group flex items-start gap-3 rounded-lg border border-border bg-background/40 p-3 transition-colors duration-300 hover:border-primary/40 hover:bg-primary/5"
                  >

                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">

                      <Icon className="h-4 w-4 text-primary transition-transform duration-300 motion-safe:group-hover:scale-110" />

                    </div>

                    <div className="min-w-0 space-y-1">

                      <h5 className="text-xs font-semibold leading-relaxed text-foreground sm:text-sm">

                        {prize.title}

                      </h5>

                      <p className="text-[11px] leading-relaxed text-muted-foreground">

                        {prize.description}

                      </p>

                    </div>

                  </div>
                )
              })}

            </div>

          </div>

        </article>

        {/* ========================================== */}
        {/* PROJECT LINK */}
        {/* ========================================== */}

        <div className="mt-4 flex justify-end">

          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-primary/5 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:text-sm"
          >

            Explore my projects

            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />

          </a>

        </div>

      </div>

    </section>
  )
}
