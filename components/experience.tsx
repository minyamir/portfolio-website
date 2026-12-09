
import { Badge } from "@/components/ui/badge"

import {
  Smartphone,
  ShieldCheck,
  BrainCircuit,
  GraduationCap,
  Code2,
  CalendarDays,
  ArrowUpRight,
  BriefcaseBusiness,
  type LucideIcon,
} from "lucide-react"

// ==========================================
// TYPES
// ==========================================

type ExperienceItem = {
  id: string
  period: string
  title: string
  project: string
  description: string
  technologies: string[]
  contributions: string[]
  icon: LucideIcon
  ongoing?: boolean
}

// ==========================================
// ENGINEERING EXPERIENCE
// ==========================================

const experiences: ExperienceItem[] = [
  {
    id: "hahu-marketplace",

    period: "2026 — Present",

    title: "Mobile & Backend Developer",

    project: "HaHu Marketplace",

    description:
      "Developing a secure cross-platform second-hand marketplace that connects buyers and sellers through a Flutter mobile application and a real-time backend system.",

    contributions: [
      "Cross-platform mobile application development",
      "REST API development and JWT authentication",
      "Real-time buyer and seller messaging",
      "Database modeling and user verification",
    ],

    technologies: [
      "Flutter",
      "Dart",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
    ],

    icon: Smartphone,

    ongoing: true,
  },

  {
    id: "smartguard-ai",

    period: "2026 — Present",

    title: "AI & Mobile Developer",

    project: "SmartGuard AI",

    description:
      "Developing an intelligent surveillance system that combines computer vision with a mobile application for home and business security monitoring.",

    contributions: [
      "Real-time fire and smoke detection",
      "Computer vision and live camera processing",
      "Flutter mobile interface development",
      "Detection performance optimization",
    ],

    technologies: [
      "Python",
      "YOLO",
      "OpenCV",
      "Flutter",
      "Dart",
    ],

    icon: ShieldCheck,

    ongoing: true,
  },

  {
    id: "visionvoice-ai",

    period: "2026",

    title: "AI & Backend Developer",

    project: "VisionVoice-AI",

    description:
      "Developed an AI-powered accessibility assistant designed to help visually impaired users interact with their environment and digital services through voice commands and computer vision.",

    contributions: [
      "AI-powered object detection",
      "Voice recognition and speech processing",
      "Camera-based environmental guidance",
      "Backend API development with FastAPI",
    ],

    technologies: [
      "Python",
      "FastAPI",
      "YOLO",
      "OpenCV",
      "Whisper",
      "MongoDB",
    ],

    icon: BrainCircuit,
  },

  {
    id: "ethio-kids",

    period: "2025 — 2026",

    title: "Full-Stack & AI Developer",

    project: "ETHIO-Kids",

    description:
      "Built an AI-powered educational social media platform designed to transform children's screen time into growth time through education, creativity, Ethiopian heritage and entrepreneurship.",

    contributions: [
      "AI Gatekeeper for video content moderation",
      "Live Stadium using full-mesh WebRTC",
      "Real-time communication with Socket.IO",
      "Backend services and media management",
    ],

    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Gemini AI",
      "WebRTC",
      "Socket.IO",
      "Cloudinary",
    ],

    icon: GraduationCap,
  },

  {
    id: "farmer-rent-tool",

    period: "2025 — 2026",

    title: "Full-Stack Developer",

    project: "Farmer Rent Tool",

    description:
      "Designed an agricultural equipment rental marketplace that helps local farming communities access and share farming resources through a bilingual digital platform.",

    contributions: [
      "Marketplace backend and REST APIs",
      "Equipment listings and booking workflows",
      "Amharic and English language support",
      "Responsive web application development",
    ],

    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
    ],

    icon: Code2,
  },
]

// ==========================================
// EXPERIENCE CARD
// ==========================================

function ExperienceCard({
  experience,
}: {
  experience: ExperienceItem
}) {
  const Icon = experience.icon

  return (
    <article
      className="
        group relative grid
        grid-cols-[36px_minmax(0,1fr)]
        gap-4
        md:grid-cols-[160px_44px_minmax(0,1fr)]
        md:gap-6
      "
    >

      {/* ========================================== */}
      {/* DESKTOP DATE */}
      {/* ========================================== */}

      <div className="hidden pt-3 md:block">

        <div className="flex items-center gap-2">

          <CalendarDays
            aria-hidden="true"
            className="h-4 w-4 text-primary"
          />

          <span
            className="
              font-mono text-sm font-medium
              text-primary
            "
          >
            {experience.period}
          </span>

        </div>

        {experience.ongoing && (
          <div
            className="
              mt-3 flex items-center gap-2
              text-xs text-muted-foreground
            "
          >

            <span
              className="
                h-1.5 w-1.5 rounded-full
                bg-primary
                motion-safe:animate-pulse
              "
            />

            In Development

          </div>
        )}

      </div>

      {/* ========================================== */}
      {/* TIMELINE ICON */}
      {/* ========================================== */}

      <div className="relative z-10 pt-1">

        <div
          className="
            flex h-9 w-9
            items-center justify-center
            rounded-xl border border-primary/30
            bg-background text-primary
            shadow-lg shadow-primary/10

            transition-all duration-300

            group-hover:border-primary
            group-hover:bg-primary/10
            group-hover:shadow-primary/20

            md:h-11 md:w-11
          "
        >

          <Icon
            aria-hidden="true"
            className="h-5 w-5"
          />

        </div>

      </div>

      {/* ========================================== */}
      {/* EXPERIENCE CONTENT */}
      {/* ========================================== */}

      <div
        className="
          relative min-w-0 overflow-hidden
          rounded-2xl border border-border
          bg-card/60 p-5 sm:p-6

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

        {/* MOBILE DATE */}

        <div
          className="
            relative mb-3 flex flex-wrap
            items-center gap-2 md:hidden
          "
        >

          <span className="font-mono text-xs text-primary">

            {experience.period}

          </span>

          {experience.ongoing && (
            <Badge
              variant="outline"
              className="
                border-primary/20
                bg-primary/5 text-primary
                text-[10px]
              "
            >

              In Development

            </Badge>
          )}

        </div>

        {/* ========================================== */}
        {/* TITLE AND PROJECT */}
        {/* ========================================== */}

        <div className="relative mb-4 space-y-2">

          <div className="flex flex-wrap items-center gap-2">

            <span
              className="
                text-xs font-medium uppercase
                tracking-wider text-primary
              "
            >

              {experience.project}

            </span>

          </div>

          <h3
            className="
              text-xl font-bold tracking-tight
              text-foreground sm:text-2xl

              transition-colors duration-300
              group-hover:text-primary
            "
          >

            {experience.title}

          </h3>

        </div>

        {/* ========================================== */}
        {/* DESCRIPTION */}
        {/* ========================================== */}

        <p
          className="
            relative mb-5 text-sm
            leading-relaxed text-muted-foreground
          "
        >

          {experience.description}

        </p>

        {/* ========================================== */}
        {/* KEY CONTRIBUTIONS */}
        {/* ========================================== */}

        <div className="relative mb-5 space-y-3">

          <h4
            className="
              text-xs font-semibold uppercase
              tracking-wider text-foreground
            "
          >

            Key Contributions

          </h4>

          <ul className="grid gap-2 sm:grid-cols-2">

            {experience.contributions.map(
              (contribution) => (
                <li
                  key={contribution}
                  className="
                    flex items-start gap-2.5
                    text-sm text-muted-foreground
                  "
                >

                  <span
                    aria-hidden="true"
                    className="
                      mt-[7px] h-1.5 w-1.5
                      shrink-0 rounded-full
                      bg-primary
                    "
                  />

                  <span>{contribution}</span>

                </li>
              )
            )}

          </ul>

        </div>

        {/* DIVIDER */}

        <div className="relative mb-4 h-px bg-border" />

        {/* ========================================== */}
        {/* TECHNOLOGY STACK */}
        {/* ========================================== */}

        <div className="relative flex flex-wrap gap-2">

          {experience.technologies.map((technology) => (
            <Badge
              key={technology}

              variant="secondary"

              className="
                cursor-default rounded-md
                border border-transparent
                bg-secondary px-2.5 py-1
                text-xs font-medium
                text-secondary-foreground

                transition-colors duration-200

                hover:border-primary/30
                hover:bg-primary/10
                hover:text-primary
              "
            >

              {technology}

            </Badge>
          ))}

        </div>

      </div>

    </article>
  )
}

// ==========================================
// MAIN EXPERIENCE COMPONENT
// ==========================================

export function Experience() {
  return (
    <section
      id="experience"

      aria-labelledby="experience-heading"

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
          pointer-events-none absolute
          inset-0 overflow-hidden
        "
      >

        <div
          className="
            absolute -left-40 top-20
            h-80 w-80 rounded-full
            bg-primary/5 blur-3xl
          "
        />

        <div
          className="
            absolute -right-40 bottom-10
            h-80 w-80 rounded-full
            bg-accent/5 blur-3xl
          "
        />

      </div>

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* ========================================== */}
        {/* SECTION HEADER */}
        {/* ========================================== */}

        <div className="mb-12 space-y-4">

          <div
            className="
              flex items-center gap-3
              text-xs font-medium uppercase
              tracking-widest text-primary
            "
          >

            <span>02</span>

            <span className="h-px w-10 bg-primary/50" />

            Professional Journey

          </div>

          <h2
            id="experience-heading"

            className="
              text-3xl font-bold tracking-tight
              sm:text-4xl
            "
          >

            Engineering Experience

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
              max-w-2xl text-base leading-relaxed
              text-muted-foreground sm:text-lg
            "
          >

            My practical engineering journey through
            mobile applications, backend systems and
            artificial intelligence, building solutions
            that address real-world challenges.

          </p>

        </div>

        {/* ========================================== */}
        {/* EXPERIENCE TYPE */}
        {/* ========================================== */}

        <div className="mb-8 flex items-center gap-3">

          <div
            className="
              flex h-10 w-10 shrink-0
              items-center justify-center
              rounded-xl border border-primary/20
              bg-primary/10
            "
          >

            <BriefcaseBusiness
              aria-hidden="true"
              className="h-5 w-5 text-primary"
            />

          </div>

          <div>

            <h3 className="text-base font-semibold">

              Project-Based Engineering Experience

            </h3>

            <p className="mt-1 text-xs text-muted-foreground">

              Independent and collaborative software projects

            </p>

          </div>

          <div className="hidden h-px flex-1 bg-border sm:block" />

        </div>

        {/* ========================================== */}
        {/* EXPERIENCE TIMELINE */}
        {/* ========================================== */}

        <div className="relative">

          {/* TIMELINE VERTICAL LINE */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              bottom-8 left-[17px] top-5
              w-px

              bg-gradient-to-b
              from-primary/70
              via-primary/30
              to-transparent

              md:left-[205px]
            "
          />

          {/* EXPERIENCE ITEMS */}

          <div className="relative space-y-6">

            {experiences.map((experience) => (
              <ExperienceCard
                key={experience.id}
                experience={experience}
              />
            ))}

          </div>

        </div>

        {/* ========================================== */}
        {/* EXPLORE PROJECTS */}
        {/* ========================================== */}

        <div className="mt-8 flex justify-end">

          <a
            href="#projects"

            className="
              group inline-flex items-center
              gap-2 rounded-lg px-4 py-2.5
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
