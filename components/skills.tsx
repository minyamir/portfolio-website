
import { Badge } from "@/components/ui/badge"

import {
  Smartphone,
  Server,
  BrainCircuit,
  Database,
  Wrench,
  Code2,
  ArrowUpRight,
  Layers,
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
// CORE TECHNOLOGIES
// ==========================================

const coreTechnologies = [
  {
    name: "Python",
    symbol: "PY",
    color: "#3776AB",
    description: "AI / ML & Backend",
  },
  {
    name: "JavaScript",
    symbol: "JS",
    color: "#F7DF1E",
    description: "Backend Development",
  },
  {
    name: "Dart",
    symbol: "DT",
    color: "#00B4D8",
    description: "Mobile Development",
  },
  {
    name: "Flutter",
    symbol: "FL",
    color: "#54C5F8",
    description: "Mobile Framework",
  },
  {
    name: "Node.js",
    symbol: "N",
    color: "#68A063",
    description: "Backend Runtime",
  },
  {
    name: "Express.js",
    symbol: "EX",
    color: "#94A3B8",
    description: "Backend Framework",
  },
  {
    name: "MongoDB",
    symbol: "DB",
    color: "#47A248",
    description: "NoSQL Database",
  },
  {
    name: "FastAPI",
    symbol: "FA",
    color: "#009688",
    description: "Python Framework",
  },
]

// ==========================================
// TECHNICAL SPECIALIZATIONS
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
      "Building intelligent solutions using machine learning, computer vision, speech recognition and generative AI.",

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
      "Designing efficient database architectures with reliable data management, indexing and transaction handling.",

    icon: Database,

    skills: [
      "MongoDB",
      "PostgreSQL",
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
// CORE TECHNOLOGY CARD
// ==========================================

function TechnologyCard({
  technology,
}: {
  technology: (typeof coreTechnologies)[number]
}) {
  return (
    <article
      className="
        group relative flex flex-col
        items-center justify-center
        gap-3 overflow-hidden
        rounded-xl border border-border
        bg-card/60 p-4 text-center
        sm:p-5

        transition-all duration-300

        hover:border-primary/50
        hover:bg-primary/5
        hover:shadow-lg
        hover:shadow-primary/10

        motion-safe:hover:-translate-y-1
      "
    >

      {/* HOVER GLOW */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -right-10 -top-10
          h-28 w-28 rounded-full
          bg-primary/10 blur-3xl

          opacity-0
          transition-opacity duration-500
          group-hover:opacity-100
        "
      />

      {/* TECHNOLOGY SYMBOL */}

      <div
        className="
          relative flex h-12 w-12
          items-center justify-center
          rounded-xl font-mono
          text-sm font-bold

          transition-transform duration-300
          motion-safe:group-hover:scale-110
        "
        style={{
          color: technology.color,

          backgroundColor:
            `${technology.color}15`,

          border:
            `1px solid ${technology.color}30`,
        }}
      >

        {technology.symbol}

      </div>

      {/* TECHNOLOGY INFORMATION */}

      <div className="relative space-y-1">

        <h4
          className="
            text-sm font-semibold
            text-foreground sm:text-base
          "
        >

          {technology.name}

        </h4>

        <p
          className="
            text-[11px]
            leading-relaxed
            text-muted-foreground
          "
        >

          {technology.description}

        </p>

      </div>

    </article>
  )
}

// ==========================================
// SKILL CATEGORY CARD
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
          h-40 w-40 rounded-full
          bg-primary/10 blur-3xl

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
            h-6 w-6 text-primary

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
          tracking-tight text-foreground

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
        relative overflow-hidden
        scroll-mt-24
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
              h-1 w-12 rounded-full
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
        {/* CORE TECHNOLOGIES */}
        {/* ========================================== */}

        <div className="mb-12">

          {/* SUBSECTION HEADER */}

          <div className="mb-5 flex items-center gap-3">

            <Code2
              aria-hidden="true"
              className="h-5 w-5 shrink-0 text-primary"
            />

            <h3 className="text-lg font-semibold">

              Core Technologies

            </h3>

            <div className="h-px flex-1 bg-border" />

          </div>

          {/* TECHNOLOGY GRID */}

          <div
            className="
              grid grid-cols-2 gap-3
              md:grid-cols-4
              lg:gap-4
            "
          >

            {coreTechnologies.map((technology) => (
              <TechnologyCard
                key={technology.name}
                technology={technology}
              />
            ))}

          </div>

        </div>

        {/* ========================================== */}
        {/* TECHNICAL SPECIALIZATIONS */}
        {/* ========================================== */}

        <div className="mb-8">

          {/* SUBSECTION HEADER */}

          <div className="mb-5 flex items-center gap-3">

            <Layers
              aria-hidden="true"
              className="h-5 w-5 shrink-0 text-primary"
            />

            <h3 className="text-lg font-semibold">

              Technical Specializations

            </h3>

            <div className="h-px flex-1 bg-border" />

          </div>

          {/* SKILL CATEGORY GRID */}

          <div
            className="
              grid grid-cols-1 gap-5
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

        </div>

        {/* ========================================== */}
        {/* DEVELOPMENT TOOLS */}
        {/* ========================================== */}

        <div
          className="
            relative overflow-hidden
            rounded-2xl
            border border-border
            bg-card/40
            p-5 sm:p-6

            transition-colors duration-300
            hover:border-primary/30
          "
        >

          {/* BACKGROUND GLOW */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute -right-20 -top-20
              h-48 w-48 rounded-full
              bg-primary/5 blur-3xl
            "
          />

          {/* TOOLS HEADER */}

          <div className="relative mb-5 flex items-center gap-3">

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

            <div className="space-y-1">

              <h3 className="font-semibold text-foreground">

                Development Tools

              </h3>

              <p className="text-xs text-muted-foreground">

                Development, testing and deployment.

              </p>

            </div>

          </div>

          {/* TOOL BADGES */}

          <div className="relative flex flex-wrap gap-2">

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
                  hover:bg-primary/10
                  hover:text-primary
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
