
"use client"

import { useState } from "react"
import Image from "next/image"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

import {
  Github,
  ExternalLink,
  ArrowUpRight,
  Eye,
  ShieldCheck,
  HeartPulse,
  ShoppingBag,
  Gamepad2,
  Car,
  GraduationCap,
  Users,
  Tractor,
  Layers,
  BrainCircuit,
  Server,
  Smartphone,
  Globe,
  Star,
  Lock,
} from "lucide-react"

import type { LucideIcon } from "lucide-react"

// ==========================================
// TYPES
// ==========================================

type Category = "AI" | "Backend" | "Mobile" | "Full-Stack"

type Filter = Category | "All Projects"

type Project = {
  id: string
  title: string
  subtitle: string
  description: string
  categories: Category[]
  technologies: string[]
  highlights: string[]
  icon: LucideIcon
  featured?: boolean
  status?: string
  image?: string
  github?: string
  demo?: string
  demoLabel?: string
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
      "An intelligent voice and computer vision assistant designed to help visually impaired individuals interact with their surroundings and digital services through natural voice commands.",

    categories: ["AI", "Backend"],

    technologies: [
      "Python",
      "FastAPI",
      "YOLO",
      "OpenCV",
      "Whisper",
      "MongoDB",
    ],

    highlights: [
      "Real-time object detection",
      "Voice-controlled automation",
      "Speech recognition and text-to-speech",
      "Camera-based environmental guidance",
    ],

    icon: Eye,
    featured: true,
    privateRepo: true,
  },

  {
    id: "smartguard-ai",
    title: "SmartGuard AI",
    subtitle: "Intelligent Security & Surveillance",
    description:
      "An AI-powered surveillance system designed to improve home and business security through computer vision, continuous camera monitoring, and intelligent incident alerts.",

    categories: ["AI", "Mobile", "Backend"],

    technologies: [
      "Python",
      "YOLO",
      "OpenCV",
      "Flutter",
    ],

    highlights: [
      "Live fire and smoke detection",
      "Continuous CCTV monitoring",
      "Mobile incident review interface",
      "Visitor alert and approval concept",
    ],

    icon: ShieldCheck,
    featured: true,
    status: "In Development",
  },

  {
    id: "wholebody-ai",
    title: "WholeBody AI",
    subtitle: "AI-Assisted Healthcare Platform",
    description:
      "A healthcare platform prototype that assists medical professionals with AI-powered medical image analysis, patient management, and laboratory result interpretation.",

    categories: ["AI", "Full-Stack", "Backend"],

    technologies: [
      "Python",
      "FastAPI",
      "React",
      "PostgreSQL",
      "DenseNet121",
      "Tailwind CSS",
    ],

    highlights: [
      "AI-assisted chest X-ray analysis",
      "Doctor and hospital dashboards",
      "Laboratory result flagging",
      "Role-based access and clinical review",
    ],

    icon: HeartPulse,
    featured: true,
    status: "Prototype",
  },

  {
    id: "hahu-marketplace",
    title: "HaHu Marketplace",
    subtitle: "Secure Second-Hand Marketplace",
    description:
      "A customer-to-customer marketplace for buying and selling second-hand products, combining a cross-platform mobile application with a real-time backend and user verification features.",

    categories: ["Mobile", "Backend"],

    technologies: [
      "Flutter",
      "Dart",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "Cloudinary",
      "JWT",
    ],

    highlights: [
      "Real-time buyer and seller messaging",
      "Product listing and category filtering",
      "JWT authentication",
      "User verification features",
    ],

    icon: ShoppingBag,
    featured: true,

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
      "A Telegram Mini App game system featuring real-time multiplayer communication, game session management, ticket allocation, and wallet transaction handling.",

    categories: ["Backend", "Full-Stack"],

    technologies: [
      "Node.js",
      "Express.js",
      "Socket.IO",
      "MongoDB",
      "React",
      "Telegram Bot API",
    ],

    highlights: [
      "Real-time game synchronization",
      "Concurrent game session management",
      "Wallet transaction handling",
      "Database indexing and data consistency",
    ],

    icon: Gamepad2,
    status: "In Development",
  },

  {
    id: "ai-traffic-management",
    title: "Bahir Dar AI Traffic Management",
    subtitle: "Intelligent Traffic Management",
    description:
      "A computer vision prototype designed to monitor traffic conditions, detect and track vehicles, estimate congestion, and support intelligent traffic management.",

    categories: ["AI", "Backend"],

    technologies: [
      "Python",
      "FastAPI",
      "YOLOv8",
      "OpenCV",
      "ByteTrack",
    ],

    highlights: [
      "Vehicle detection and tracking",
      "Automated vehicle counting",
      "Traffic congestion estimation",
      "Adaptive signal timing concept",
    ],

    icon: Car,
    status: "Prototype",
  },

  {
    id: "ethio-kids",
    title: "ETHIO-Kids",
    subtitle: "AI-Powered Educational Backend",
    description:
      "An educational backend ecosystem featuring AI-powered content moderation and real-time collaboration capabilities, designed to promote safe and meaningful digital learning.",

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

    highlights: [
      "AI-powered content moderation",
      "Real-time collaboration",
      "Media processing and management",
      "Educational content filtering",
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
      "A moderated social networking application designed for children, with age-appropriate interfaces, authentication, and real-time communication features.",

    categories: ["Full-Stack"],

    technologies: [
      "React",
      "Node.js",
      "Firebase",
      "Express.js",
      "Socket.IO",
    ],

    highlights: [
      "User authentication",
      "Real-time communication",
      "Age-appropriate user interface",
      "Content moderation features",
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
      "A localized marketplace that helps farmers rent and lease agricultural equipment through a bilingual interface and accessible booking system.",

    categories: ["Full-Stack"],

    technologies: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
      "Tailwind CSS",
    ],

    highlights: [
      "Amharic and English language support",
      "Agricultural equipment listings",
      "Equipment rental and booking",
      "Responsive marketplace interface",
    ],

    icon: Tractor,

    github:
      "https://github.com/minyamir/Farmer_tools_rent",

    demo:
      "https://farmer-tools-rent-frem.vercel.app/",
  },
]

// ==========================================
// CATEGORY FILTERS
// ==========================================

const filters: {
  name: Filter
  icon: LucideIcon
}[] = [
  { name: "All Projects", icon: Layers },
  { name: "AI", icon: BrainCircuit },
  { name: "Backend", icon: Server },
  { name: "Mobile", icon: Smartphone },
  { name: "Full-Stack", icon: Globe },
]

// ==========================================
// PROJECT CARD
// ==========================================

function ProjectCard({
  project,
}: {
  project: Project
}) {
  const Icon = project.icon

  return (
    <article
      className="group relative flex h-full min-w-0
      flex-col overflow-hidden rounded-2xl
      border border-border bg-card/60
      transition-all duration-300
      hover:border-primary/50
      hover:shadow-xl hover:shadow-primary/5"
    >

      {/* PROJECT IMAGE */}

      <div
        className="relative aspect-video overflow-hidden
        border-b border-border
        bg-gradient-to-br from-primary/10
        via-card to-accent/10"
      >

        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} application screenshot`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform
            duration-700 motion-safe:group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col
          items-center justify-center gap-4">

            {/* CYAN BACKGROUND GLOW */}

            <div
              aria-hidden="true"
              className="absolute inset-0
              bg-[radial-gradient(circle_at_center,rgba(0,185,195,0.12),transparent_70%)]"
            />

            {/* PROJECT ICON */}

            <div
              className="relative flex h-20 w-20
              items-center justify-center rounded-2xl
              border border-primary/20 bg-primary/10
              shadow-lg shadow-primary/5
              transition-transform duration-500
              motion-safe:group-hover:scale-110"
            >
              <Icon
                aria-hidden="true"
                className="h-10 w-10 text-primary"
              />
            </div>

            <span className="relative font-mono text-xs
            tracking-wider text-muted-foreground">
              {project.categories.join(" / ")}
            </span>
          </div>
        )}

        {/* FEATURED BADGE */}

        {project.featured && (
          <div className="absolute left-3 top-3">
            <Badge
              variant="outline"
              className="gap-1.5 border-primary/30
              bg-background/90 px-3 py-1.5
              text-primary backdrop-blur-md"
            >
              <Star className="h-3 w-3 fill-current" />
              Featured
            </Badge>
          </div>
        )}

        {/* STATUS BADGE */}

        {project.status && (
          <div className="absolute right-3 top-3">
            <Badge
              variant="secondary"
              className="border border-border
              bg-background/90 text-xs
              text-foreground backdrop-blur-md"
            >
              {project.status}
            </Badge>
          </div>
        )}
      </div>

      {/* PROJECT CONTENT */}

      <div className="flex flex-1 flex-col p-5 sm:p-6">

        {/* TITLE AND SUBTITLE */}

        <div className="mb-4 space-y-2">

          <p className="text-xs font-medium uppercase
          tracking-wider text-primary">
            {project.subtitle}
          </p>

          <h3 className="text-xl font-bold tracking-tight
          text-foreground transition-colors
          duration-300 group-hover:text-primary">
            {project.title}
          </h3>

        </div>

        {/* DESCRIPTION */}

        <p className="mb-5 text-sm leading-relaxed
        text-muted-foreground sm:text-base">
          {project.description}
        </p>

        {/* KEY FEATURES */}

        <div className="mb-6 space-y-3">

          <h4 className="text-xs font-semibold uppercase
          tracking-wider text-foreground">
            Key Features
          </h4>

          <ul className="space-y-2">

            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-2.5
                text-sm text-muted-foreground"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5
                  shrink-0 rounded-full bg-primary"
                />

                <span>{highlight}</span>
              </li>
            ))}

          </ul>
        </div>

        {/* TECHNOLOGIES */}

        <div className="mb-6 mt-auto space-y-3">

          <h4 className="text-xs font-semibold uppercase
          tracking-wider text-foreground">
            Technology Stack
          </h4>

          <div className="flex flex-wrap gap-2">

            {project.technologies.map((technology) => (
              <Badge
                key={technology}
                variant="secondary"
                className="rounded-md border
                border-transparent bg-secondary
                px-2.5 py-1 text-xs font-medium
                text-secondary-foreground
                transition-colors
                hover:border-primary/30
                hover:bg-primary/10
                hover:text-primary"
              >
                {technology}
              </Badge>
            ))}

          </div>
        </div>

        {/* DIVIDER */}

        <div className="mb-5 h-px bg-border" />

        {/* PROJECT LINKS */}

        <div className="flex flex-wrap items-center gap-3">

          {project.github && (
            <Button
              asChild
              variant="outline"
              size="sm"
              className="gap-2 border-border
              bg-secondary/40
              hover:border-primary/50
              hover:bg-primary/10
              hover:text-primary"
            >
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} source code`}
              >
                <Github className="h-4 w-4" />
                Source Code
              </a>
            </Button>
          )}

          {project.demo && (
            <Button
              asChild
              size="sm"
              className="gap-2 bg-primary
              font-semibold text-primary-foreground
              hover:bg-primary/90
              hover:shadow-lg hover:shadow-primary/20"
            >
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} ${project.demoLabel || "live demo"}`}
              >
                <ExternalLink className="h-4 w-4" />

                {project.demoLabel || "Live Demo"}
              </a>
            </Button>
          )}

          {project.privateRepo && (
            <div className="flex items-center gap-2
            text-xs text-muted-foreground">
              <Lock className="h-4 w-4 text-primary" />
              Private Repository
            </div>
          )}

          {!project.github &&
            !project.demo &&
            !project.privateRepo && (
              <span className="text-xs text-muted-foreground">
                Public project links not yet available
              </span>
            )}

        </div>
      </div>
    </article>
  )
}

// ==========================================
// MAIN PROJECTS COMPONENT
// ==========================================

export function Projects() {
  const [activeFilter, setActiveFilter] =
    useState<Filter>("All Projects")

  const filteredProjects =
    activeFilter === "All Projects"
      ? projects
      : projects.filter((project) =>
          project.categories.includes(activeFilter)
        )

  return (
    <section
      id="projects"
      className="relative overflow-hidden
      px-6 py-24 scroll-mt-24"
    >

      {/* BACKGROUND EFFECTS */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
        inset-0 overflow-hidden"
      >
        <div className="absolute -right-40 top-20
        h-96 w-96 rounded-full
        bg-primary/5 blur-3xl" />

        <div className="absolute -left-40 bottom-20
        h-96 w-96 rounded-full
        bg-accent/5 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* SECTION HEADER */}

        <div className="mb-12 space-y-4">

          <div className="flex items-center gap-3">

            <span className="font-mono text-sm
            font-medium tracking-widest text-primary">
              03
            </span>

            <div className="h-px w-10 bg-primary/50" />

            <span className="text-xs font-medium
            uppercase tracking-widest text-muted-foreground">
              Selected Work
            </span>

          </div>

          <h2 className="text-3xl font-bold
          tracking-tight sm:text-4xl lg:text-5xl">
            From ideas to{" "}

            <span className="bg-gradient-to-r
            from-primary to-accent bg-clip-text
            text-transparent">
              real-world solutions.
            </span>
          </h2>

          <div className="h-1 w-12 rounded-full
          bg-gradient-to-r from-primary to-accent" />

          <p className="max-w-2xl text-base
          leading-relaxed text-muted-foreground sm:text-lg">
            Explore my work across artificial intelligence,
            backend engineering, mobile development,
            and full-stack applications. Each project
            represents a unique challenge and an opportunity
            to build meaningful technology.
          </p>

        </div>

        {/* CATEGORY FILTER BUTTONS */}

        <div className="mb-8 space-y-5">

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2"
          >

            {filters.map((filter) => {
              const Icon = filter.icon

              const isActive =
                activeFilter === filter.name

              return (
                <button
                  key={filter.name}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() =>
                    setActiveFilter(filter.name)
                  }

                  className={`flex items-center gap-2
                  rounded-lg border px-4 py-2.5
                  text-sm font-medium transition-all
                  duration-300 focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-primary
                  ${
                    isActive
                      ? "border-primary bg-primary text-primary-foreground shadow-lg shadow-primary/10"
                      : "border-border bg-card/50 text-muted-foreground hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
                  }`}
                >

                  <Icon
                    aria-hidden="true"
                    className="h-4 w-4"
                  />

                  {filter.name}

                </button>
              )
            })}

          </div>

          {/* PROJECT COUNT */}

          <div className="flex items-center gap-4">

            <p
              role="status"
              className="shrink-0 text-sm
              text-muted-foreground"
            >
              Showing{" "}

              <span className="font-semibold text-primary">
                {filteredProjects.length}
              </span>

              {" "}of {projects.length} projects
            </p>

            <div className="h-px flex-1 bg-border" />

          </div>
        </div>

        {/* PROJECT GRID */}

        <div className="grid grid-cols-1
        gap-6 md:grid-cols-2">

          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}

        </div>

        {/* GITHUB CTA */}

        <div
          className="relative mt-16 flex flex-col
          items-center justify-between gap-6
          overflow-hidden rounded-2xl border
          border-border bg-card/50 p-6
          sm:flex-row sm:p-8
          transition-colors hover:border-primary/30"
        >

          <div
            aria-hidden="true"
            className="pointer-events-none absolute
            -right-20 -top-20 h-64 w-64
            rounded-full bg-primary/5 blur-3xl"
          />

          <div className="relative space-y-2">

            <div className="flex items-center gap-3">

              <Github className="h-6 w-6 text-primary" />

              <h3 className="text-xl font-bold">
                Want to explore more of my work?
              </h3>

            </div>

            <p className="max-w-lg text-sm
            leading-relaxed text-muted-foreground">
              Visit my GitHub profile to explore more
              repositories, experiments, and software
              engineering projects.
            </p>

          </div>

          <Button
            asChild
            size="lg"
            className="group relative shrink-0 gap-2
            bg-primary font-semibold
            text-primary-foreground
            hover:bg-primary/90
            hover:shadow-lg hover:shadow-primary/20"
          >

            <a
              href="https://github.com/minyamir"
              target="_blank"
              rel="noopener noreferrer"
            >

              <Github className="h-5 w-5" />

              Explore GitHub

              <ArrowUpRight
                className="h-4 w-4 transition-transform
                group-hover:-translate-y-0.5
                group-hover:translate-x-0.5"
              />

            </a>

          </Button>
        </div>

      </div>
    </section>
  )
}
