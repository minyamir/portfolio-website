
"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Github,
  Eye,
  ShieldCheck,
  HeartPulse,
  ShoppingBag,
  Gamepad2,
  Car,
  GraduationCap,
  Users,
  Tractor,
  Lock,
  type LucideIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

// ==========================================
// TYPES
// ==========================================

type Category = "AI" | "Backend" | "Mobile" | "Full-Stack"

type Filter = "All" | Category

type Project = {
  id: string
  title: string
  subtitle: string
  description: string
  categories: Category[]
  technologies: string[]
  icon: LucideIcon
  image?: string
  github?: string
  demo?: string
  demoLabel?: string
  status?: string
  privateRepo?: boolean
}

// ==========================================
// PROJECT DATA
// ==========================================

const projects: Project[] = [
  {
    id: "visionvoice-ai",
    title: "VisionVoice-AI",
    subtitle: "AI-Powered Accessibility Assistant",
    description:
      "A voice and computer vision assistant designed to help visually impaired users interact with their surroundings and digital services through voice commands and camera-based guidance.",
    categories: ["AI", "Backend"],
    technologies: [
      "Python",
      "FastAPI",
      "YOLO",
      "OpenCV",
      "Whisper",
      "MongoDB",
    ],
    icon: Eye,
    privateRepo: true,
    // image: "/projects/visionvoice-ai.webp",
  },

  {
    id: "smartguard-ai",
    title: "SmartGuard AI",
    subtitle: "Intelligent Security & Surveillance",
    description:
      "An AI surveillance project featuring live camera-based fire and smoke detection, with a Flutter mobile interface for reviewing incidents. Visitor alerts are part of the development plan.",
    categories: ["AI", "Mobile"],
    technologies: [
      "Python",
      "YOLO",
      "OpenCV",
      "Flutter",
    ],
    icon: ShieldCheck,
    status: "In Development",
  },

  {
    id: "wholebody-ai",
    title: "WholeBody AI",
    subtitle: "AI-Assisted Healthcare Platform",
    description:
      "A healthcare prototype combining patient management, AI-assisted chest X-ray analysis, laboratory result flagging and clinician review workflows.",
    categories: ["AI", "Backend", "Full-Stack"],
    technologies: [
      "Python",
      "FastAPI",
      "React",
      "PostgreSQL",
      "DenseNet121",
      "Tailwind CSS",
    ],
    icon: HeartPulse,
    status: "Prototype",
  },

  {
    id: "hahu-marketplace",
    title: "HaHu Marketplace",
    subtitle: "Secure Second-Hand Marketplace",
    description:
      "A cross-platform C2C marketplace with product listings, search, authentication, user verification features and real-time buyer and seller messaging.",
    categories: ["Mobile", "Backend"],
    technologies: [
      "Flutter",
      "Dart",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "JWT",
      "Cloudinary",
    ],
    icon: ShoppingBag,
    github:
      "https://github.com/minyamir/Hahu_SecondHand_Marketplace_Backend",
    demo:
      "https://hahusecondhandmarket-backend.onrender.com",
    demoLabel: "Backend API",
  },

  {
    id: "telegram-bingo",
    title: "Telegram Bingo",
    subtitle: "Real-Time Multiplayer Game Backend",
    description:
      "A Telegram Mini App game system with real-time events, game sessions, ticket allocation, wallet transaction handling and database consistency features.",
    categories: ["Backend", "Full-Stack"],
    technologies: [
      "Node.js",
      "Express.js",
      "Socket.IO",
      "MongoDB",
      "React",
      "Telegram Bot API",
    ],
    icon: Gamepad2,
    status: "In Development",
  },

  {
    id: "ai-traffic-management",
    title: "Bahir Dar AI Traffic Management",
    subtitle: "Intelligent Traffic Management",
    description:
      "A computer vision prototype for vehicle detection, tracking, counting and congestion estimation to support intelligent traffic management.",
    categories: ["AI", "Backend"],
    technologies: [
      "Python",
      "FastAPI",
      "YOLOv8",
      "OpenCV",
      "ByteTrack",
    ],
    icon: Car,
    status: "Prototype",
  },

  {
    id: "ethio-kids",
    title: "ETHIO-Kids",
    subtitle: "AI-Powered Educational Backend",
    description:
      "An educational backend ecosystem with AI-powered content moderation, media processing and real-time collaboration capabilities.",
    categories: ["AI", "Backend"],
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Google Gemini AI",
      "WebRTC",
      "Socket.IO",
      "Cloudinary",
    ],
    icon: GraduationCap,
    github:
      "https://github.com/minyamir/Kids_Social_Media-Backend",
    demo:
      "https://kids-social-media-backend.onrender.com",
    demoLabel: "Backend API",
  },

  {
    id: "kid-social-media",
    title: "KidSocialMedia",
    subtitle: "Safety-Focused Social Platform",
    description:
      "A moderated social networking application for children, with authentication, age-appropriate interfaces and real-time communication features.",
    categories: ["Full-Stack"],
    technologies: [
      "React",
      "Node.js",
      "Firebase",
      "Express.js",
      "Socket.IO",
    ],
    icon: Users,
    github:
      "https://github.com/minyamir/Kids_Scoial_Media-Frontend",
    demo:
      "https://kids-scoial-media.vercel.app/",
  },

  {
    id: "farmer-rent-tool",
    title: "Farmer Rent Tool",
    subtitle: "Agricultural Equipment Marketplace",
    description:
      "A localized marketplace for renting agricultural equipment with Amharic and English language support, listings and booking features.",
    categories: ["Full-Stack"],
    technologies: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
      "Tailwind CSS",
    ],
    icon: Tractor,
    github:
      "https://github.com/minyamir/Farmer_tools_rent",
    demo:
      "https://farmer-tools-rent-frem.vercel.app/",
  },
]

// ==========================================
// FILTERS
// ==========================================

const filters: Filter[] = [
  "All",
  "AI",
  "Backend",
  "Mobile",
  "Full-Stack",
]

const wrap = (value: number, length: number) =>
  ((value % length) + length) % length

// ==========================================
// PROJECT COMPONENT
// ==========================================

export function Projects() {
  const [filter, setFilter] = useState<Filter>("All")
  const [position, setPosition] = useState(0)

  const stageRef = useRef<HTMLDivElement>(null)

  const touchStart = useRef<{
    x: number
    y: number
  } | null>(null)

  const lastWheel = useRef(-Infinity)

  const filtered =
    filter === "All"
      ? projects
      : projects.filter((p) =>
          p.categories.includes(filter)
        )

  const count = filtered.length

  const selectedIndex = wrap(position, count)

  const selected = filtered[selectedIndex]

  // Stable keys allow panels to travel along the helix
  const slots = Array.from(
    { length: 17 },
    (_, i) => position + i - 8
  )

  const move = (direction: number) => {
    setPosition((previous) => previous + direction)
  }

  // ==========================================
  // MOUSE WHEEL NAVIGATION
  // ==========================================

  useEffect(() => {
    const stage = stageRef.current

    if (!stage || count < 2) return

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.metaKey) return

      const delta =
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
          ? event.deltaX
          : event.deltaY

      if (Math.abs(delta) < 5) return

      const direction = delta > 0 ? 1 : -1

      // Allow normal page scrolling at either end
      if (
        (selectedIndex === 0 && direction < 0) ||
        (selectedIndex === count - 1 && direction > 0)
      ) {
        return
      }

      if (!event.cancelable) return

      event.preventDefault()

      const now = performance.now()

      if (now - lastWheel.current < 650) return

      lastWheel.current = now

      setPosition((previous) => previous + direction)
    }

    stage.addEventListener("wheel", onWheel, {
      passive: false,
    })

    return () => {
      stage.removeEventListener("wheel", onWheel)
    }
  }, [count, selectedIndex])

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 px-4 py-20 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">

        {/* ========================================== */}
        {/* SECTION HEADER */}
        {/* ========================================== */}

        <div className="mb-8 space-y-4">
          <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-widest text-primary">
            <span>03</span>

            <span className="h-px w-10 bg-primary/50" />

            Selected Work
          </div>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Projects
            <span className="text-primary">.</span>
          </h2>

          <div className="h-1 w-12 rounded-full bg-gradient-to-r from-primary to-accent" />

          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
            Explore my work across AI, backend engineering,
            mobile development and full-stack applications.
          </p>
        </div>

        {/* ========================================== */}
        {/* CATEGORY FILTERS */}
        {/* ========================================== */}

        <div
          role="group"
          aria-label="Filter projects"
          className="mb-6 flex flex-wrap gap-2"
        >
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              onClick={() => {
                if (filter !== item) {
                  setFilter(item)
                  setPosition(0)
                  lastWheel.current = -Infinity
                }
              }}
              className={`rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                filter === item
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-primary"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* ========================================== */}
        {/* MAIN PROJECT CAROUSEL */}
        {/* ========================================== */}

        <div className="grid overflow-hidden rounded-2xl border border-border bg-card/60 lg:grid-cols-[1.1fr_0.9fr]">

          {/* ========================================== */}
          {/* LEFT SIDE — 3D HELIX ANIMATION */}
          {/* ========================================== */}

          <div
            ref={stageRef}
            tabIndex={0}
            role="group"
            aria-label="3D project carousel. Use arrow keys to browse projects."

            onKeyDown={(event) => {
              if (
                event.key === "ArrowRight" ||
                event.key === "ArrowDown"
              ) {
                event.preventDefault()
                move(1)
              }

              if (
                event.key === "ArrowLeft" ||
                event.key === "ArrowUp"
              ) {
                event.preventDefault()
                move(-1)
              }
            }}

            onTouchStart={(event) => {
              const touch = event.touches[0]

              touchStart.current = {
                x: touch.clientX,
                y: touch.clientY,
              }
            }}

            onTouchCancel={() => {
              touchStart.current = null
            }}

            onTouchEnd={(event) => {
              const start = touchStart.current

              touchStart.current = null

              if (!start) return

              const touch = event.changedTouches[0]

              const dx = touch.clientX - start.x
              const dy = touch.clientY - start.y

              if (
                Math.abs(dx) > 45 &&
                Math.abs(dx) > Math.abs(dy)
              ) {
                move(dx < 0 ? 1 : -1)
              }
            }}

            className="
              relative isolate
              h-[340px]
              touch-pan-y
              overflow-hidden
              border-b border-border
              bg-background/60
              outline-none
              focus-visible:ring-2
              focus-visible:ring-inset
              focus-visible:ring-primary
              sm:h-[440px]
              lg:border-b-0
              lg:border-r

              [--helix-radius:112px]
              [--helix-width:130px]
              [--helix-height:92px]
              [--helix-step:32px]

              sm:[--helix-radius:150px]
              sm:[--helix-width:173px]
              sm:[--helix-height:120px]
              sm:[--helix-step:44px]
            "
          >

            {/* CYAN GLOW */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,185,195,0.10),transparent_65%)]"
            />

            {/* BACKGROUND GRID */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [background-size:32px_32px]"
            />

            {/* ========================================== */}
            {/* 3D PERSPECTIVE */}
            {/* ========================================== */}

            <div
              aria-hidden="true"
              className="absolute inset-0 [perspective:900px]"
            >
              <div
                key={filter}
                className="absolute inset-0 [transform-style:preserve-3d]"
              >
                {slots.map((slot) => {
                  const offset = slot - position

                  const project =
                    filtered[wrap(slot, count)]

                  const Icon = project.icon

                  const isActive = offset === 0

                  const facing = Math.cos(
                    offset * Math.PI / 3
                  )

                  const opacity = isActive
                    ? 1
                    : Math.abs(offset) > 6
                      ? 0
                      : facing < 0
                        ? 0.32
                        : Math.abs(offset) > 3
                          ? 0.48
                          : 0.84

                  return (
                    <div
                      key={slot}

                      style={{
                        transform: `
                          translateY(
                            calc(${offset} * var(--helix-step))
                          )
                          rotateY(${offset * 60}deg)
                          translateZ(var(--helix-radius))
                          rotateZ(15deg)
                        `,

                        opacity,

                        marginLeft:
                          "calc(var(--helix-width) / -2)",

                        marginTop:
                          "calc(var(--helix-height) / -2)",
                      }}

                      className={`
                        absolute left-1/2 top-1/2
                        h-[var(--helix-height)]
                        w-[var(--helix-width)]
                        overflow-hidden
                        rounded-lg border bg-card
                        transition-[transform,opacity,border-color,box-shadow]
                        duration-700
                        ease-[cubic-bezier(0.22,1,0.36,1)]
                        motion-reduce:transition-none

                        ${
                          isActive
                            ? "border-primary shadow-[0_0_24px_rgba(0,185,195,0.30)]"
                            : "border-primary/25"
                        }
                      `}
                    >

                      {/* PROJECT IMAGE */}

                      {project.image ? (
                        <Image
                          src={project.image}
                          alt=""
                          fill
                          sizes="180px"
                          className="object-cover"
                        />
                      ) : (
                        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-primary/15 via-card to-accent/10 px-2 text-center">

                          <Icon className="h-7 w-7 text-primary sm:h-9 sm:w-9" />

                          <span className="line-clamp-2 text-[10px] font-semibold leading-tight text-foreground sm:text-xs">
                            {project.title}
                          </span>

                        </div>
                      )}

                      {/* IMAGE TITLE */}

                      {project.image && (
                        <div className="absolute inset-x-0 bottom-0 bg-black/70 px-2 py-1 text-center text-[10px] font-semibold text-white">
                          {project.title}
                        </div>
                      )}

                    </div>
                  )
                })}
              </div>
            </div>

            {/* FADE TOP EDGE */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-background to-transparent"
            />

            {/* FADE BOTTOM EDGE */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-background to-transparent"
            />

            {/* CAROUSEL LABEL */}

            <span className="pointer-events-none absolute left-4 top-4 rounded-md border border-primary/20 bg-background/85 px-2.5 py-1 font-mono text-[10px] tracking-wider text-primary">
              PROJECT HELIX
            </span>

            {/* SCROLL INSTRUCTIONS */}

            <span className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-[11px] text-muted-foreground">
              Scroll or swipe to explore
            </span>

          </div>

          {/* ========================================== */}
          {/* RIGHT SIDE — PROJECT DETAILS */}
          {/* ========================================== */}

          <div className="flex min-w-0 flex-col justify-between gap-6 p-6 sm:p-8">

            <p
              className="sr-only"
              role="status"
              aria-atomic="true"
            >
              Project {selectedIndex + 1} of {count}:
              {selected.title}
            </p>

            <div
              key={`${filter}-${position}`}
              className="
                space-y-4
                motion-safe:animate-in
                motion-safe:fade-in
                motion-safe:slide-in-from-bottom-2
                motion-safe:duration-500
              "
            >

              {/* PROJECT NUMBER */}

              <div className="flex flex-wrap items-center gap-2">

                <span className="font-mono text-xs tracking-widest text-primary">
                  {String(selectedIndex + 1).padStart(2, "0")}
                  {" / "}
                  {String(count).padStart(2, "0")}
                </span>

                {selected.status && (
                  <Badge
                    variant="outline"
                    className="border-border text-muted-foreground"
                  >
                    {selected.status}
                  </Badge>
                )}

              </div>

              {/* PROJECT TITLE */}

              <div className="space-y-1.5">

                <p className="text-xs font-medium uppercase tracking-wider text-primary">
                  {selected.subtitle}
                </p>

                <h3 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  {selected.title}
                </h3>

              </div>

              {/* PROJECT DESCRIPTION */}

              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {selected.description}
              </p>

              {/* TECHNOLOGIES */}

              <div className="flex flex-wrap gap-1.5">
                {selected.technologies.map((tech) => (
                  <Badge
                    key={tech}
                    variant="secondary"
                    className="rounded-md bg-secondary px-2.5 py-1 text-xs text-secondary-foreground"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>

              {/* PROJECT LINKS */}

              <div className="flex flex-wrap items-center gap-2 pt-1">

                {selected.github && (
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="gap-2 hover:border-primary/50 hover:text-primary"
                  >
                    <a
                      href={selected.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="h-4 w-4" />
                      Code
                    </a>
                  </Button>
                )}

                {selected.demo && (
                  <Button
                    asChild
                    size="sm"
                    className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    <a
                      href={selected.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="h-4 w-4" />

                      {selected.demoLabel || "Live Demo"}
                    </a>
                  </Button>
                )}

                {selected.privateRepo && (
                  <span className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Lock className="h-4 w-4 text-primary" />

                    Private repository
                  </span>
                )}

                {!selected.github &&
                  !selected.demo &&
                  !selected.privateRepo && (
                    <span className="text-xs text-muted-foreground">
                      Public project links not yet available
                    </span>
                  )}

              </div>
            </div>

            {/* ========================================== */}
            {/* CAROUSEL CONTROLS */}
            {/* ========================================== */}

            <div className="flex items-center justify-between gap-3 border-t border-border pt-4">

              {/* PREVIOUS AND NEXT BUTTONS */}

              <div className="flex items-center gap-2">

                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Previous project"
                  onClick={() => move(-1)}
                  className="h-10 w-10 rounded-full hover:border-primary hover:text-primary"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Next project"
                  onClick={() => move(1)}
                  className="h-10 w-10 rounded-full hover:border-primary hover:text-primary"
                >
                  <ArrowRight className="h-4 w-4" />
                </Button>

              </div>

              {/* PROJECT INDICATORS */}

              <div
                role="group"
                aria-label="Choose project"
                className="flex flex-wrap justify-end gap-1.5"
              >
                {filtered.map((project, index) => (
                  <button
                    key={project.id}
                    type="button"
                    aria-label={`Show ${project.title}`}
                    aria-pressed={selectedIndex === index}

                    onClick={() => {
                      let delta = index - selectedIndex

                      if (delta > count / 2) {
                        delta -= count
                      }

                      if (delta < -count / 2) {
                        delta += count
                      }

                      move(delta)
                    }}

                    className="group flex h-6 w-4 items-center justify-center rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <span
                      className={`h-1.5 rounded-full transition-all ${
                        selectedIndex === index
                          ? "w-4 bg-primary"
                          : "w-1.5 bg-muted-foreground/50 group-hover:bg-primary/60"
                      }`}
                    />
                  </button>
                ))}
              </div>

            </div>
          </div>
        </div>

        {/* ========================================== */}
        {/* GITHUB LINK */}
        {/* ========================================== */}

        <div className="mt-6 flex justify-end">
          <Button
            asChild
            variant="ghost"
            className="gap-2 text-muted-foreground hover:text-primary"
          >
            <a
              href="https://github.com/minyamir"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="h-4 w-4" />

              Explore more on GitHub

              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </Button>
        </div>

      </div>
    </section>
  )
}
