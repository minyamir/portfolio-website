
import { Badge } from "@/components/ui/badge"

import {
  Server,
  BrainCircuit,
  Smartphone,
  Monitor,
  Database,
  ShieldCheck,
  RadioTower,
  Cloud,
  Code2,
  Gauge,
  FlaskConical,
  Network,
  GitBranch,
  Terminal,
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

type EngineeringPractice = {
  title: string
  description: string
  icon: LucideIcon
}

// ==========================================
// PROGRAMMING LANGUAGES
// ==========================================

const languages = [
  {
    name: "Python",
    abbreviation: "PY",
    description: "AI & Backend",
    color: "#3776AB",
  },
  {
    name: "JavaScript",
    abbreviation: "JS",
    description: "Full-Stack",
    color: "#F7DF1E",
  },
  {
    name: "TypeScript",
    abbreviation: "TS",
    description: "Type-Safe Development",
    color: "#3178C6",
  },
  {
    name: "Dart",
    abbreviation: "DT",
    description: "Mobile Development",
    color: "#00B4AB",
  },
  {
    name: "Java",
    abbreviation: "JV",
    description: "Object-Oriented Programming",
    color: "#F89820",
  },
  {
    name: "SQL",
    abbreviation: "SQL",
    description: "Database Queries",
    color: "#336791",
  },
]

// ==========================================
// TECHNICAL SKILL CATEGORIES
// ==========================================

const skillCategories: SkillCategory[] = [
  {
    id: "backend",

    title: "Backend Engineering",

    description:
      "Building maintainable backend services, REST APIs, authentication systems and modular application architectures.",

    icon: Server,

    skills: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "REST APIs",
      "Mongoose",
      "Middleware",
      "API Integration",
      "MVC Architecture",
    ],
  },

  {
    id: "artificial-intelligence",

    title: "AI & Machine Learning",

    description:
      "Developing intelligent applications using computer vision, machine learning, speech processing and generative AI integration.",

    icon: BrainCircuit,

    skills: [
      "Python",
      "Machine Learning",
      "Computer Vision",
      "YOLO",
      "OpenCV",
      "Whisper",
      "DenseNet121",
      "Google Gemini AI",
      "Object Detection",
      "Speech Recognition",
    ],
  },

  {
    id: "mobile",

    title: "Mobile Development",

    description:
      "Developing cross-platform mobile applications with responsive interfaces, state management and backend integration.",

    icon: Smartphone,

    skills: [
      "Flutter",
      "Dart",
      "Riverpod",
      "REST API Integration",
      "Responsive UI",
      "Android Development",
      "Real-Time Integration",
    ],
  },

  {
    id: "frontend",

    title: "Frontend Engineering",

    description:
      "Creating modern, accessible and responsive web applications with reusable components and interactive interfaces.",

    icon: Monitor,

    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "Vite",
      "Framer Motion",
      "shadcn/ui",
    ],
  },

  {
    id: "realtime",

    title: "Real-Time Systems",

    description:
      "Building event-driven applications with live communication, synchronized state and real-time collaboration.",

    icon: RadioTower,

    skills: [
      "Socket.IO",
      "WebSockets",
      "WebRTC",
      "Full-Mesh WebRTC",
      "Event-Driven Architecture",
      "Real-Time Messaging",
      "Session Management",
      "Telegram Bot API",
    ],
  },

  {
    id: "database",

    title: "Database Engineering",

    description:
      "Designing structured data models and managing efficient database operations, consistency and query performance.",

    icon: Database,

    skills: [
      "MongoDB",
      "PostgreSQL",
      "MySQL",
      "Mongoose",
      "SQL",
      "Database Indexing",
      "Schema Design",
      "Transactions",
      "Aggregation",
      "Database Backup",
    ],
  },

  {
    id: "security",

    title: "Security & Authentication",

    description:
      "Implementing authentication, authorization and input validation to protect users, APIs and application data.",

    icon: ShieldCheck,

    skills: [
      "JWT Authentication",
      "Bcrypt",
      "Role-Based Access Control",
      "Input Validation",
      "Authorization",
      "API Security",
      "Secure Middleware",
      "CORS",
    ],
  },

  {
    id: "devops",

    title: "Cloud & Development Tools",

    description:
      "Managing development environments, version control, API testing, application deployment and cloud media services.",

    icon: Cloud,

    skills: [
      "Git",
      "GitHub",
      "Docker",
      "Postman",
      "Vercel",
      "Render",
      "Cloudinary",
      "Multer",
      "MongoDB Compass",
      "VS Code",
    ],
  },
]

// ==========================================
// ENGINEERING PRACTICES
// ==========================================

const engineeringPractices: EngineeringPractice[] = [
  {
    icon: Gauge,

    title: "Performance Optimization",

    description:
      "Efficient API design, database indexing, query optimization and reducing unnecessary resource usage.",
  },

  {
    icon: Network,

    title: "System Architecture",

    description:
      "Modular software design, separation of concerns, reusable components and maintainable application structures.",
  },

  {
    icon: FlaskConical,

    title: "Software Testing",

    description:
      "Applying functional, integration and regression testing principles to improve software reliability.",
  },

  {
    icon: ShieldCheck,

    title: "Secure Development",

    description:
      "Authentication, authorization, input validation and responsible handling of sensitive application data.",
  },

  {
    icon: GitBranch,

    title: "Version Control",

    description:
      "Managing source code, development branches, commits and collaborative software development workflows.",
  },

  {
    icon: Terminal,

    title: "Debugging & Problem Solving",

    description:
      "Investigating application errors, identifying bottlenecks and implementing maintainable technical solutions.",
  },
]

// ==========================================
// CURRENT LEARNING AREAS
// ==========================================

const learningAreas = [
  "Advanced System Design",
  "Distributed Systems",
  "Redis & Caching",
  "Message Queues",
  "Load & Stress Testing",
  "CI/CD",
  "Application Monitoring",
  "Advanced Machine Learning",
]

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
        group relative flex h-full flex-col
        overflow-hidden rounded-2xl
        border border-border
        bg-card/60 p-5 sm:p-6

        transition-all duration-300

        hover:border-primary/50
        hover:bg-primary/[0.025]
        hover:shadow-xl
        hover:shadow-primary/5
        motion-safe:hover:-translate-y-1
      "
    >
      {/* HOVER BACKGROUND GLOW */}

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

      {/* CARD HEADER */}

      <div className="relative mb-4 flex items-start justify-between">

        <div
          className="
            flex h-12 w-12
            items-center justify-center
            rounded-xl border border-primary/20
            bg-primary/10
            transition-all duration-300
            group-hover:border-primary/40
            group-hover:bg-primary/15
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

        <span
          className="
            font-mono text-xs
            text-muted-foreground
          "
        >
          {String(category.skills.length).padStart(2, "0")}
        </span>

      </div>

      {/* CATEGORY TITLE */}

      <h3
        className="
          relative mb-2
          text-lg font-bold tracking-tight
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

      {/* TECHNICAL SKILLS */}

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
              px-2.5 py-1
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
        px-4 py-24 sm:px-6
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
            h-96 w-96 rounded-full
            bg-primary/5 blur-3xl
          "
        />

        <div
          className="
            absolute -right-40 bottom-20
            h-96 w-96 rounded-full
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
              sm:text-4xl lg:text-5xl
            "
          >

            Engineering with{" "}

            <span
              className="
                bg-gradient-to-r
                from-primary to-accent
                bg-clip-text text-transparent
              "
            >

              the right tools.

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

            A multidisciplinary technology stack focused
            on building intelligent, secure, scalable
            and reliable software solutions across
            backend, artificial intelligence, mobile
            and web development.

          </p>

        </div>

        {/* ========================================== */}
        {/* PROGRAMMING LANGUAGES */}
        {/* ========================================== */}

        <div className="mb-14">

          <div className="mb-6 flex items-center gap-3">

            <Code2 className="h-5 w-5 text-primary" />

            <h3 className="shrink-0 text-lg font-semibold">

              Programming Languages

            </h3>

            <div className="h-px flex-1 bg-border" />

          </div>

          <div
            className="
              grid grid-cols-2 gap-3
              sm:grid-cols-3
              lg:grid-cols-6
            "
          >

            {languages.map((language) => (
              <article
                key={language.name}

                className="
                  group flex flex-col
                  items-center justify-center
                  gap-3 rounded-xl
                  border border-border
                  bg-card/60 p-4
                  text-center

                  transition-all duration-300

                  hover:border-primary/40
                  hover:bg-primary/5
                  motion-safe:hover:-translate-y-1
                "
              >

                {/* LANGUAGE SYMBOL */}

                <div
                  className="
                    flex h-11 w-11
                    items-center justify-center
                    rounded-lg font-mono
                    text-sm font-bold
                    transition-transform duration-300
                    motion-safe:group-hover:scale-110
                  "

                  style={{
                    color: language.color,

                    backgroundColor:
                      `${language.color}15`,

                    border:
                      `1px solid ${language.color}30`,
                  }}
                >

                  {language.abbreviation}

                </div>

                <div className="space-y-1">

                  <h4 className="text-sm font-semibold">

                    {language.name}

                  </h4>

                  <p
                    className="
                      text-[11px]
                      leading-relaxed
                      text-muted-foreground
                    "
                  >

                    {language.description}

                  </p>

                </div>

              </article>
            ))}

          </div>

        </div>

        {/* ========================================== */}
        {/* TECHNICAL SPECIALIZATIONS */}
        {/* ========================================== */}

        <div className="mb-16">

          <div className="mb-6 flex items-center gap-3">

            <Layers className="h-5 w-5 text-primary" />

            <h3 className="shrink-0 text-lg font-semibold">

              Technical Specializations

            </h3>

            <div className="h-px flex-1 bg-border" />

          </div>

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

        </div>

        {/* ========================================== */}
        {/* ENGINEERING PRACTICES */}
        {/* ========================================== */}

        <div
          className="
            relative overflow-hidden
            rounded-2xl
            border border-border
            bg-card/40
            p-6 sm:p-8
          "
        >

          {/* BACKGROUND GLOW */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute -right-20 -top-20
              h-72 w-72 rounded-full
              bg-primary/5 blur-3xl
            "
          />

          {/* HEADER */}

          <div className="relative mb-8 space-y-3">

            <div className="flex items-center gap-3">

              <div
                className="
                  flex h-10 w-10
                  items-center justify-center
                  rounded-lg
                  border border-primary/20
                  bg-primary/10
                "
              >

                <Gauge className="h-5 w-5 text-primary" />

              </div>

              <h3
                className="
                  text-xl font-bold
                  tracking-tight sm:text-2xl
                "
              >

                Engineering Practices

              </h3>

            </div>

            <p
              className="
                max-w-2xl text-sm
                leading-relaxed
                text-muted-foreground
              "
            >

              Beyond programming languages and frameworks,
              I focus on the engineering principles that
              make software reliable, maintainable,
              secure and efficient.

            </p>

          </div>

          {/* PRACTICES GRID */}

          <div
            className="
              relative grid
              grid-cols-1
              gap-4 md:grid-cols-2
            "
          >

            {engineeringPractices.map((practice) => {
              const Icon = practice.icon

              return (
                <article
                  key={practice.title}

                  className="
                    group flex items-start gap-4
                    rounded-xl border border-border
                    bg-background/50 p-4

                    transition-colors duration-300

                    hover:border-primary/30
                    hover:bg-primary/[0.025]
                  "
                >

                  <div
                    className="
                      flex h-10 w-10 shrink-0
                      items-center justify-center
                      rounded-lg bg-primary/10
                    "
                  >

                    <Icon className="h-5 w-5 text-primary" />

                  </div>

                  <div className="space-y-1.5">

                    <h4
                      className="
                        text-sm font-semibold
                        text-foreground
                        transition-colors
                        group-hover:text-primary
                      "
                    >

                      {practice.title}

                    </h4>

                    <p
                      className="
                        text-sm leading-relaxed
                        text-muted-foreground
                      "
                    >

                      {practice.description}

                    </p>

                  </div>

                </article>
              )
            })}

          </div>

        </div>

        {/* ========================================== */}
        {/* CONTINUOUS LEARNING */}
        {/* ========================================== */}

        <div
          className="
            mt-8 rounded-2xl
            border border-primary/15
            bg-primary/[0.025]
            p-6 sm:p-8
          "
        >

          <div className="mb-5 flex items-start gap-4">

            <div
              className="
                flex h-11 w-11 shrink-0
                items-center justify-center
                rounded-xl
                border border-primary/20
                bg-primary/10
              "
            >

              <BrainCircuit className="h-6 w-6 text-primary" />

            </div>

            <div className="space-y-2">

              <div className="flex flex-wrap items-center gap-2">

                <h3 className="text-lg font-bold">

                  Currently Exploring

                </h3>

                <span
                  className="
                    flex items-center gap-1.5
                    rounded-full
                    border border-primary/20
                    bg-primary/5
                    px-2.5 py-1
                    text-[10px] font-medium
                    text-primary
                  "
                >

                  <span
                    className="
                      h-1.5 w-1.5
                      rounded-full bg-primary
                      motion-safe:animate-pulse
                    "
                  />

                  Continuous Learning

                </span>

              </div>

              <p
                className="
                  text-sm leading-relaxed
                  text-muted-foreground
                "
              >

                Expanding my knowledge in advanced
                software architecture, high-performance
                backend systems and artificial intelligence.

              </p>

            </div>

          </div>

          <div className="flex flex-wrap gap-2">

            {learningAreas.map((skill) => (
              <Badge
                key={skill}

                variant="outline"

                className="
                  rounded-md
                  border-primary/20
                  bg-background/40
                  px-3 py-1.5
                  text-xs font-normal
                  text-muted-foreground
                  transition-colors
                  hover:border-primary/50
                  hover:text-primary
                "
              >

                {skill}

              </Badge>
            ))}

          </div>

        </div>

        {/* ========================================== */}
        {/* PROJECTS CALL TO ACTION */}
        {/* ========================================== */}

        <div className="mt-10 flex justify-center">

          <a
            href="#projects"

            className="
              group inline-flex
              items-center gap-2
              rounded-lg
              border border-primary/20
              bg-primary/5
              px-5 py-3
              text-sm font-medium
              text-primary
              transition-all duration-300

              hover:border-primary/50
              hover:bg-primary/10

              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-primary
            "
          >

            See these technologies in action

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
