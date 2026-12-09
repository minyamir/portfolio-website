
import Image from "next/image"
import { Badge } from "@/components/ui/badge"

import {
  Trophy,
  Award,
  Gift,
  Sparkles,
  Users,
  Code2,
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

type Statistic = {
  value: string
  label: string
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
// HACKATHON STATISTICS
// ==========================================

const statistics: Statistic[] = [
  {
    value: "1st",
    label: "Place Winner",
    icon: Trophy,
  },
  {
    value: "16",
    label: "Competing Teams",
    icon: Users,
  },
  {
    value: "80+",
    label: "Participants",
    icon: Code2,
  },
]

// ==========================================
// PRIZES AND AWARDS
// ==========================================

const prizes: Prize[] = [
  {
    title: "Winner's Certificate",

    description:
      "Official recognition for achieving first place in the hackathon.",

    icon: Award,
  },

  {
    title: "1 Year ChatGPT Pro",

    description:
      "A one-year ChatGPT Pro subscription received as a hackathon prize.",

    icon: Sparkles,
  },

  {
    title: "$1,000 OpenAI API Credits",

    description:
      "Announced first-place team prize to support further AI development and innovation.",

    icon: Gift,
  },
]

// ==========================================
// MAIN ACHIEVEMENTS COMPONENT
// ==========================================

export function Achievements() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="
        relative overflow-hidden
        scroll-mt-24
        px-4 py-20 sm:px-6
      "
    >

      {/* ========================================== */}
      {/* BACKGROUND EFFECTS */}
      {/* ========================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 overflow-hidden
        "
      >

        <div
          className="
            absolute -left-40 top-20
            h-96 w-96 rounded-full
            bg-primary/5 blur-3xl
          "
        />

        <div
          className="
            absolute -right-40 bottom-10
            h-96 w-96 rounded-full
            bg-accent/5 blur-3xl
          "
        />

      </div>

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* ========================================== */}
        {/* SECTION HEADER */}
        {/* ========================================== */}

        <div className="mb-10 space-y-4">

          <div
            className="
              flex items-center gap-3
              text-xs font-medium uppercase
              tracking-widest text-primary
            "
          >

            <span>05</span>

            <span className="h-px w-10 bg-primary/50" />

            Awards & Recognition

          </div>

          <h2
            id="achievements-heading"
            className="
              text-3xl font-bold
              tracking-tight sm:text-4xl
            "
          >

            Achievements

            <span className="text-primary">.</span>

          </h2>

          <div
            className="
              h-1 w-12 rounded-full
              bg-gradient-to-r
              from-primary to-accent
            "
          />

          <p
            className="
              max-w-2xl text-base
              leading-relaxed
              text-muted-foreground
              sm:text-lg
            "
          >

            Milestones that reflect my passion for
            innovation, teamwork, artificial intelligence
            and solving real-world engineering challenges.

          </p>

        </div>

        {/* ========================================== */}
        {/* ACHIEVEMENT PHOTO GALLERY */}
        {/* ========================================== */}

        <div className="mb-8 grid gap-5 md:grid-cols-2">

          {achievementPhotos.map((photo, index) => (
            <figure
              key={photo.src}
              className="
                group relative
                aspect-[4/3]
                overflow-hidden
                rounded-2xl
                border border-border
                bg-card

                transition-all duration-500

                hover:border-primary/50
                hover:shadow-xl
                hover:shadow-primary/10
              "
            >

              {/* ACHIEVEMENT IMAGE */}

              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 100vw, 560px"
                className="
                  object-contain
                  transition-transform duration-700
                  motion-safe:group-hover:scale-105
                "
              />

              {/* IMAGE OVERLAY */}

              <div
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute inset-0
                  bg-gradient-to-t
                  from-black/80
                  via-transparent
                  to-transparent
                  opacity-70
                "
              />

              {/* IMAGE NUMBER */}

              <div className="absolute left-4 top-4">

                <Badge
                  variant="outline"
                  className="
                    border-white/20
                    bg-black/60
                    font-mono text-xs
                    text-white
                    backdrop-blur-md
                  "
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
                className="
                  absolute right-4 top-4
                  flex h-9 w-9
                  items-center justify-center
                  rounded-full
                  border border-white/20
                  bg-black/50
                  text-white
                  backdrop-blur-md

                  transition-colors duration-300
                  hover:bg-primary
                  hover:text-primary-foreground

                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-primary
                "
              >

                <ArrowUpRight className="h-4 w-4" />

              </a>

              {/* PHOTO CAPTION */}

              <figcaption
                className="
                  pointer-events-none
                  absolute inset-x-0 bottom-0
                  flex items-center gap-3 p-5
                "
              >

                <div
                  className="
                    flex h-10 w-10
                    shrink-0 items-center justify-center
                    rounded-lg
                    border border-white/20
                    bg-black/40
                    backdrop-blur-md
                  "
                >

                  <Trophy className="h-5 w-5 text-cyan-400" />

                </div>

                <div>

                  <p className="text-sm font-semibold text-white">

                    Achievement Gallery

                  </p>

                  <p className="mt-1 text-xs text-gray-300">

                    Moments of innovation and recognition

                  </p>

                </div>

              </figcaption>

            </figure>
          ))}

        </div>

        {/* ========================================== */}
        {/* MAIN ACHIEVEMENT CARD */}
        {/* ========================================== */}

        <article
          className="
            relative overflow-hidden
            rounded-2xl
            border border-primary/20
            bg-card/60 p-6 sm:p-8

            transition-colors duration-300
            hover:border-primary/40
          "
        >

          {/* BACKGROUND GLOW */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute -right-24 -top-24
              h-72 w-72 rounded-full
              bg-primary/10 blur-3xl
            "
          />

          {/* ========================================== */}
          {/* AWARD HEADER */}
          {/* ========================================== */}

          <div className="relative mb-6 flex items-start gap-4">

            <div
              className="
                flex h-14 w-14
                shrink-0 items-center justify-center
                rounded-2xl
                border border-primary/30
                bg-primary/10
                shadow-lg shadow-primary/10
                sm:h-16 sm:w-16
              "
            >

              <Trophy className="h-8 w-8 text-primary" />

            </div>

            <div className="space-y-3">

              <Badge
                variant="outline"
                className="
                  gap-1.5
                  rounded-full
                  border-primary/30
                  bg-primary/10
                  px-3 py-1
                  text-primary
                "
              >

                <Trophy className="h-3 w-3" />

                First Place Winner

              </Badge>

              <h3
                className="
                  text-xl font-bold
                  tracking-tight
                  text-foreground
                  sm:text-2xl lg:text-3xl
                "
              >

                OpenAI DevDay Exchange
                Community Hackathon

              </h3>

              {/* DATE AND LOCATION */}

              <div
                className="
                  flex flex-wrap items-center
                  gap-x-5 gap-y-2
                  text-xs text-muted-foreground
                  sm:text-sm
                "
              >

                <span className="flex items-center gap-2">

                  <CalendarDays className="h-4 w-4 text-primary" />

                  2026

                </span>

                <span className="flex items-center gap-2">

                  <MapPin className="h-4 w-4 text-primary" />

                  Bahir Dar, Ethiopia

                </span>

              </div>

            </div>

          </div>

          {/* ========================================== */}
          {/* WINNING PROJECT */}
          {/* ========================================== */}

          <div
            className="
              relative mb-6 rounded-xl
              border border-border
              bg-background/40 p-5
            "
          >

            <p
              className="
                mb-2 text-xs font-medium
                uppercase tracking-widest
                text-primary
              "
            >

              Winning Project

            </p>

            <h4 className="mb-3 text-xl font-bold text-foreground">

              Bahir Dar AI Traffic Management System

            </h4>

            <p
              className="
                text-sm leading-relaxed
                text-muted-foreground
                sm:text-base
              "
            >

              Our team secured first place by developing
              an intelligent traffic management prototype
              that applies artificial intelligence and
              computer vision to vehicle detection,
              tracking, counting and traffic congestion
              analysis.

              The project demonstrates how AI can contribute
              to smarter urban transportation and address
              real-world traffic management challenges.

            </p>

            {/* PROJECT TECHNOLOGIES */}

            <div className="mt-4 flex flex-wrap gap-2">

              {[
                "Python",
                "YOLO",
                "OpenCV",
                "FastAPI",
                "Computer Vision",
                "Machine Learning",
              ].map((technology) => (
                <Badge
                  key={technology}
                  variant="secondary"
                  className="
                    rounded-md
                    bg-secondary
                    px-2.5 py-1
                    text-xs
                    text-secondary-foreground
                  "
                >

                  {technology}

                </Badge>
              ))}

            </div>

          </div>

          {/* ========================================== */}
          {/* HACKATHON STATISTICS */}
          {/* ========================================== */}

          <div
            className="
              relative mb-8 grid
              grid-cols-1 gap-3
              sm:grid-cols-3
            "
          >

            {statistics.map((stat) => {
              const Icon = stat.icon

              return (
                <div
                  key={stat.label}
                  className="
                    group flex flex-col
                    items-center justify-center
                    gap-3 rounded-xl
                    border border-border
                    bg-background/50
                    p-5 text-center

                    transition-all duration-300

                    hover:border-primary/40
                    hover:bg-primary/5
                    motion-safe:hover:-translate-y-1
                  "
                >

                  <Icon
                    aria-hidden="true"
                    className="
                      h-6 w-6 text-primary
                      transition-transform duration-300
                      motion-safe:group-hover:scale-110
                    "
                  />

                  <p
                    className="
                      text-3xl font-bold
                      tracking-tight text-primary
                      sm:text-4xl
                    "
                  >

                    {stat.value}

                  </p>

                  <p className="text-xs text-muted-foreground">

                    {stat.label}

                  </p>

                </div>
              )
            })}

          </div>

          {/* ========================================== */}
          {/* PRIZES AND RECOGNITION */}
          {/* ========================================== */}

          <div className="relative">

            <div className="mb-5 flex items-center gap-3">

              <Gift className="h-5 w-5 text-primary" />

              <h4 className="text-lg font-bold">

                Prizes & Recognition

              </h4>

              <div className="h-px flex-1 bg-border" />

            </div>

            {/* PRIZE CARDS */}

            <div className="grid gap-4 md:grid-cols-3">

              {prizes.map((prize) => {
                const Icon = prize.icon

                return (
                  <div
                    key={prize.title}
                    className="
                      group relative flex
                      flex-col gap-4
                      overflow-hidden
                      rounded-xl
                      border border-border
                      bg-background/50 p-5

                      transition-all duration-300

                      hover:border-primary/40
                      hover:bg-primary/5
                      hover:shadow-lg
                      hover:shadow-primary/5
                    "
                  >

                    {/* PRIZE ICON */}

                    <div
                      className="
                        flex h-11 w-11
                        items-center justify-center
                        rounded-xl
                        border border-primary/20
                        bg-primary/10
                      "
                    >

                      <Icon
                        aria-hidden="true"
                        className="
                          h-6 w-6 text-primary
                          transition-transform duration-300
                          motion-safe:group-hover:scale-110
                        "
                      />

                    </div>

                    {/* PRIZE INFORMATION */}

                    <div className="space-y-2">

                      <h5
                        className="
                          font-bold text-foreground
                          transition-colors
                          group-hover:text-primary
                        "
                      >

                        {prize.title}

                      </h5>

                      <p
                        className="
                          text-xs leading-relaxed
                          text-muted-foreground
                          sm:text-sm
                        "
                      >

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
        {/* ACHIEVEMENT STATEMENT */}
        {/* ========================================== */}

        <div
          className="
            mt-8 rounded-2xl
            border border-primary/15
            bg-primary/[0.025]
            p-6 text-center sm:p-8
          "
        >

          <Trophy className="mx-auto mb-4 h-8 w-8 text-primary" />

          <blockquote
            className="
              mx-auto max-w-2xl
              text-lg font-medium
              leading-relaxed
              text-foreground sm:text-xl
            "
          >

            "Innovation is not just about building
            technology. It is about building solutions
            that make a meaningful difference."

          </blockquote>

          <p
            className="
              mt-4 text-sm
              text-muted-foreground
            "
          >

            Keep learning. Keep building. Keep innovating.

          </p>

        </div>

        {/* ========================================== */}
        {/* PROJECTS LINK */}
        {/* ========================================== */}

        <div className="mt-8 flex justify-end">

          <a
            href="#projects"
            className="
              group inline-flex items-center
              gap-2 rounded-lg
              px-4 py-2.5
              text-sm font-medium
              text-muted-foreground

              transition-colors duration-300

              hover:bg-primary/5
              hover:text-primary

              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-primary
            "
          >

            Explore my projects

            <ArrowUpRight
              aria-hidden="true"
              className="
                h-4 w-4
                transition-transform duration-300
                motion-safe:group-hover:-translate-y-0.5
                motion-safe:group-hover:translate-x-0.5
              "
            />

          </a>

        </div>

      </div>

    </section>
  )
}

