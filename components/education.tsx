
import { Badge } from "@/components/ui/badge"

import {
  GraduationCap,
  MapPin,
  BookOpen,
  Building2,
} from "lucide-react"

// ==========================================
// RELEVANT COURSEWORK
// ==========================================

const coursework = [
  "Data Structures & Algorithms",
  "Machine Learning",
  "Software Testing",
  "Database Systems",
  "Computer Networks",
  "Operating Systems",
  "Software Architecture",
]

// ==========================================
// EDUCATION COMPONENT
// ==========================================

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative overflow-hidden scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16"
    >
      {/* BACKGROUND GLOW */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -right-40 top-10 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl">

        {/* SECTION HEADER */}

        <div className="mb-6 space-y-3">
          <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-widest text-primary">

            <span>06</span>

            <span className="h-px w-10 bg-primary/50" />

            Academic Background

          </div>

          <h2
            id="education-heading"
            className="text-3xl font-bold tracking-tight sm:text-4xl"
          >
            Education
            <span className="text-primary">.</span>
          </h2>

          <div className="h-1 w-12 rounded-full bg-gradient-to-r from-primary to-accent" />

        </div>

        {/* ========================================== */}
        {/* UNIVERSITY CARD */}
        {/* ========================================== */}

        <article
          className="
            group relative overflow-hidden
            rounded-2xl border border-border
            bg-card/60 p-5 sm:p-7

            transition-all duration-300

            hover:border-primary/40
            hover:shadow-xl
            hover:shadow-primary/5
          "
        >

          {/* HOVER GLOW */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              -right-20 -top-20
              h-48 w-48 rounded-full
              bg-primary/10 blur-3xl
              opacity-0
              transition-opacity duration-500
              group-hover:opacity-100
            "
          />

          {/* ========================================== */}
          {/* UNIVERSITY INFORMATION */}
          {/* ========================================== */}

          <div className="relative flex items-start gap-4 sm:gap-6">

            {/* EDUCATION ICON */}

            <div
              className="
                flex h-14 w-14 shrink-0
                items-center justify-center
                rounded-xl border border-primary/20
                bg-primary/10

                transition-colors duration-300
                group-hover:bg-primary/20

                sm:h-16 sm:w-16
              "
            >

              <GraduationCap className="h-7 w-7 text-primary sm:h-8 sm:w-8" />

            </div>

            <div className="min-w-0 flex-1 space-y-3">

              {/* STUDENT STATUS */}

              <Badge
                variant="outline"
                className="gap-2 rounded-full border-primary/20 bg-primary/5 px-3 py-1 text-[10px] text-primary"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-primary motion-safe:animate-pulse" />

                Currently Studying

              </Badge>

              {/* DEGREE */}

              <h3 className="text-xl font-bold tracking-tight sm:text-2xl">

                Software Engineering

              </h3>

              {/* UNIVERSITY */}

              <div className="space-y-1">

                <div className="flex items-center gap-2">

                  <Building2 className="h-4 w-4 shrink-0 text-primary" />

                  <p className="font-semibold text-foreground">

                    Bahir Dar University

                  </p>

                </div>

                <p className="text-sm text-muted-foreground">

                  Bahir Dar Institute of Technology (BiT)

                </p>

              </div>

              {/* ACADEMIC DETAILS */}

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground sm:text-sm">

                <span className="flex items-center gap-2">

                  <BookOpen className="h-4 w-4 text-primary" />

                  Fourth Year

                </span>

                <span className="flex items-center gap-2">

                  <MapPin className="h-4 w-4 text-primary" />

                  Bahir Dar, Ethiopia

                </span>

              </div>

            </div>

          </div>

          {/* DIVIDER */}

          <div className="relative my-5 h-px bg-border" />

          {/* ACADEMIC DESCRIPTION */}

          <p className="relative text-sm leading-relaxed text-muted-foreground sm:text-base">

            Building a strong academic foundation in
            software engineering, system design,
            algorithms, databases and artificial
            intelligence, while applying theoretical
            knowledge through practical software
            development projects.

          </p>

          {/* ========================================== */}
          {/* RELEVANT COURSEWORK */}
          {/* ========================================== */}

          <div className="relative mt-5 space-y-3">

            <div className="flex items-center gap-2">

              <BookOpen className="h-4 w-4 text-primary" />

              <h4 className="text-sm font-semibold">

                Relevant Coursework

              </h4>

              <div className="h-px flex-1 bg-border" />

            </div>

            <div className="flex flex-wrap gap-2">

              {coursework.map((course) => (
                <Badge
                  key={course}
                  variant="secondary"
                  className="
                    rounded-md border border-transparent
                    bg-secondary px-3 py-1
                    text-xs font-medium
                    text-secondary-foreground

                    transition-colors duration-200

                    hover:border-primary/30
                    hover:bg-primary/10
                    hover:text-primary
                  "
                >
                  {course}
                </Badge>
              ))}

            </div>

          </div>

        </article>

      </div>

    </section>
  )
}

