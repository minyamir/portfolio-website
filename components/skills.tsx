
import { Badge } from "@/components/ui/badge"

import {
  Smartphone,
  Server,
  BrainCircuit,
  Database,
  Wrench,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react"

// ==========================================
// TYPES
// ==========================================

type SkillCategory = {
  id: string
  title: string
  description: string
  icon: LucideIcon
  skills: string[]
}

// ==========================================
// TECHNICAL SKILLS
// ==========================================

const skillCategories: SkillCategory[] = [
  {
    id: "mobile",

    title: "Mobile App Development",

    description:
      "Building modern, responsive and cross-platform mobile applications with seamless backend integration.",

    icon: Smartphone,

    skills: [
      "Flutter",
      "Dart",
      "Riverpod",
      "REST API Integration",
    ],
  },

  {
    id: "backend",

    title: "Backend Engineering",

    description:
      "Developing scalable APIs, secure authentication and high-performance real-time backend systems.",

    icon: Server,

    skills: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "REST APIs",
      "Socket.IO",
      "WebRTC",
      "JWT Authentication",
    ],
  },

  {
    id: "ai",

    title: "AI & Machine Learning",

    description:
      "Building intelligent applications using machine learning, computer vision and generative AI.",

    icon: BrainCircuit,

    skills: [
      "Python",
      "Machine Learning",
      "Computer Vision",
      "YOLO",
      "OpenCV",
      "Whisper",
      "Google Gemini AI",
    ],
  },

  {
    id: "database",

    title: "Database Engineering",

    description:
      "Designing efficient databases with reliable data management, indexing and transaction handling.",

    icon: Database,

    skills: [
      "MongoDB",
      "PostgreSQL",
      "MySQL",
      "Mongoose",
      "Database Indexing",
      "Transactions",
    ],
  },
]

// ==========================================
// DEVELOPMENT TOOLS
// ==========================================

const developmentTools = [
  "Git",
  "GitHub",
  "Docker",
  "Postman",
  "MongoDB Compass",
  "Render",
  "Cloudinary",
]

// ==========================================
// SKILL CARD
// ==========================================

function SkillCard({
  category,
}: {
  category: SkillCategory
}) {
  const Icon = category.icon

  return (
    <article
      className="
        group relative
        flex h-full flex-col
        overflow-hidden
        rounded-2xl
        border border-border
        bg-card/60
        p-5 sm:p-6

        transition-all duration-300

        hover:border-primary/50
        hover:bg-primary/[0.025]
        hover:shadow-xl
        hover:shadow-primary/5

        motion-safe:hover:-translate-y-1
      "
    >

      {/* CYAN HOVER GLOW */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -right-16 -top-16
          h-40 w-40
          rounded-full
          bg-primary/10
          blur-3xl

          opacity-0
          transition-opacity duration-500
          group-hover:opacity-100
        "
      />

      {/* CATEGORY ICON */}

      <div
        className="
          relative mb-4
          flex h-12 w-12
          items-center justify-center
          rounded-xl
          border border-primary/20
          bg-primary/10

          transition-colors duration-300

          group-hover:border-primary/40
          group-hover:bg-primary/20
        "
      >

        <Icon
          aria-hidden="true"
          className="
            h-6 w-6
            text-primary

            transition-transform duration-300
            motion-safe:group-hover:scale-110
          "
        />

      </div>

      {/* CATEGORY TITLE */}

      <h3
        className="
          relative mb-2
          text-xl font-bold
          tracking-tight
          text-foreground

          transition-colors duration-300
          group-hover:text-primary
        "
      >

        {category.title}

      </h3>

      {/* CATEGORY DESCRIPTION */}

      <p
        className="
          relative mb-5
          text-sm leading-relaxed
          text-muted-foreground
        "
      >

        {category.description}

      </p>

      {/* DIVIDER */}

      <div className="relative mb-4 mt-auto h-px bg-border" />

      {/* SKILL BADGES */}

      <div className="relative flex flex-wrap gap-2">

        {category.skills.map((skill) => (
          <Badge
            key={skill}

            variant="secondary"

            className="
              cursor-default
              rounded-md
              border border-transparent
              bg-secondary

              px-3 py-1
              text-xs font-medium
              text-secondary-foreground

              transition-colors duration-200

              hover:border-primary/30
              hover:bg-primary/10
              hover:text-primary
            "
          >

            {skill}

          </Badge>
        ))}

      </div>

    </article>
  )
}

// ==========================================
// MAIN SKILLS COMPONENT
// ==========================================

export function Skills() {
  return (
    <section
      id="skills"

      aria-labelledby="skills-heading"

      className="
        relative
        scroll-mt-24
        overflow-hidden
        px-4 py-20
        sm:px-6
      "
    >

      {/* ========================================== */}
      {/* BACKGROUND EFFECTS */}
      {/* ========================================== */}

      <div
        aria-hidden="true"

        className="
          pointer-events-none
          absolute inset-0
          overflow-hidden
        "
      >

        <div
          className="
            absolute -left-40 top-20
            h-80 w-80
            rounded-full
            bg-primary/5
            blur-3xl
          "
        />

        <div
          className="
            absolute -right-40 bottom-10
            h-80 w-80
            rounded-full
            bg-accent/5
            blur-3xl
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
              text-xs font-medium
              uppercase tracking-widest
              text-primary
            "
          >

            <span>04</span>

            <span className="h-px w-10 bg-primary/50" />

            Technical Expertise

          </div>

          <h2
            id="skills-heading"

            className="
              text-3xl font-bold
              tracking-tight
              sm:text-4xl
            "
          >

            Skills & Technologies

            <span className="text-primary">
              .
            </span>

          </h2>

          <div
            className="
              h-1 w-12
              rounded-full
              bg-gradient-to-r
              from-primary to-accent
            "
          />

          <p
            className="
              max-w-2xl
              text-base leading-relaxed
              text-muted-foreground
              sm:text-lg
            "
          >

            Focused on building scalable backend systems,
            modern mobile applications and intelligent
            solutions powered by artificial intelligence
            and machine learning.

          </p>

        </div>

        {/* ========================================== */}
        {/* TECHNICAL SKILLS GRID */}
        {/* ========================================== */}

        <div
          className="
            grid grid-cols-1
            gap-5
            md:grid-cols-2
            lg:gap-6
          "
        >

          {skillCategories.map((category) => (
            <SkillCard
              key={category.id}
              category={category}
            />
          ))}

        </div>

        {/* ========================================== */}
        {/* DEVELOPMENT TOOLS */}
        {/* ========================================== */}

        <div
          className="
            mt-8
            rounded-2xl
            border border-border
            bg-card/40
            p-5 sm:p-6

            transition-colors duration-300
            hover:border-primary/30
          "
        >

          <div className="mb-5 flex items-center gap-3">

            <div
              className="
                flex h-10 w-10
                shrink-0
                items-center justify-center
                rounded-lg
                border border-primary/20
                bg-primary/10
              "
            >

              <Wrench
                aria-hidden="true"
                className="h-5 w-5 text-primary"
              />

            </div>

            <div>

              <h3 className="font-semibold text-foreground">

                Development Tools

              </h3>

              <p className="mt-1 text-xs text-muted-foreground">

                Development, testing and deployment.

              </p>

            </div>

          </div>

          <div className="flex flex-wrap gap-2">

            {developmentTools.map((tool) => (
              <Badge
                key={tool}

                variant="outline"

                className="
                  cursor-default
                  rounded-md
                  border-border
                  bg-secondary/40

                  px-3 py-1.5
                  text-xs font-medium
                  text-muted-foreground

                  transition-colors duration-200

                  hover:border-primary/40
                  hover:text-primary
                  hover:bg-primary/10
                "
              >

                {tool}

              </Badge>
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
              group inline-flex
              items-center gap-2
              rounded-lg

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
