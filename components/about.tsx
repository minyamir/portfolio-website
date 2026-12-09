
import Image from "next/image"

import {
  Server,
  BrainCircuit,
  Smartphone,
  Monitor,
  Trophy,
  GraduationCap,
  MapPin,
  FolderGit2,
  ArrowUpRight,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

// ==========================================
// ENGINEERING SPECIALIZATIONS
// ==========================================

const specializations = [
  {
    icon: Server,
    title: "Backend Engineering",
    description:
      "Building scalable APIs, secure authentication, real-time systems, and optimized databases.",
    technologies: ["Node.js", "FastAPI", "MongoDB", "PostgreSQL"],
  },
  {
    icon: BrainCircuit,
    title: "Artificial Intelligence",
    description:
      "Developing intelligent solutions using machine learning, computer vision, and automation.",
    technologies: ["Python", "YOLO", "OpenCV", "Machine Learning"],
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description:
      "Creating responsive, intuitive cross-platform mobile applications with reliable backend integration.",
    technologies: ["Flutter", "Dart", "REST APIs"],
  },
  {
    icon: Monitor,
    title: "Full-Stack Development",
    description:
      "Developing modern, responsive web applications with maintainable frontend and backend architectures.",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
]

// ==========================================
// PERSONAL STATISTICS
// ==========================================

const stats = [
  {
    icon: FolderGit2,
    value: "15+",
    label: "Projects Built",
  },
  {
    icon: Trophy,
    value: "2×",
    label: "Hackathon Winner",
  },
  {
    icon: GraduationCap,
    value: "4th Year",
    label: "Software Engineering",
  },
]

// ==========================================
// ABOUT COMPONENT
// ==========================================

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden px-6 py-24 scroll-mt-24"
    >
      {/* BACKGROUND EFFECTS */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-gold/5 blur-3xl" />

        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* SECTION HEADER */}
        <div className="mb-14 space-y-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-medium tracking-widest text-gold">
              01
            </span>

            <div className="h-px w-10 bg-gold/50" />

            <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
              About Me
            </span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            The person behind{" "}
            <span className="bg-gradient-to-r from-gold to-primary bg-clip-text text-transparent">
              the code.
            </span>
          </h2>

          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
            Passionate about technology, continuous learning,
            and building software that solves meaningful
            real-world problems.
          </p>
        </div>

        {/* MAIN ABOUT GRID */}
        <div className="grid items-start gap-10 lg:grid-cols-[340px_1fr] lg:gap-16">

          {/* ========================================== */}
          {/* LEFT SIDE — PROFILE */}
          {/* ========================================== */}

          <div className="mx-auto w-full max-w-sm space-y-5 lg:mx-0">

            {/* PROFILE IMAGE */}
            <div className="group relative">

              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-gold/20 to-primary/20 blur-xl"
              />

              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-gold/30 bg-card shadow-xl">
                <Image
                  src="/mine.jpg"
                  alt="Portrait of Minyamir Kelemu"
                  fill
                  sizes="(max-width: 1024px) 384px, 340px"
                  className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"
                />

                {/* IMAGE OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                {/* NAME OVERLAY */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-bold text-white">
                    Minyamir Kelemu
                  </h3>

                  <p className="mt-1 text-sm text-gray-300">
                    Software Engineer
                  </p>
                </div>
              </div>
            </div>

            {/* ACHIEVEMENT CARD */}
            <div className="flex items-center gap-4 rounded-xl border border-gold/20 bg-gold/5 p-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold/10">
                <Trophy className="h-6 w-6 text-gold" />
              </div>

              <div>
                <h3 className="font-semibold text-foreground">
                  2× Hackathon Winner
                </h3>

                <p className="mt-1 text-xs text-muted-foreground">
                  OpenAI DevDay Exchange & Jimma Cursor Hackathon
                </p>
              </div>
            </div>

            {/* LOCATION AND EDUCATION */}
            <div className="space-y-4 rounded-xl border border-border bg-card/50 p-5">
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-gold" />

                <div>
                  <p className="text-xs text-muted-foreground">
                    Based in
                  </p>

                  <p className="text-sm font-medium">
                    Ethiopia
                  </p>
                </div>
              </div>

              <div className="h-px bg-border" />

              <div className="flex items-center gap-3">
                <GraduationCap className="h-5 w-5 shrink-0 text-gold" />

                <div>
                  <p className="text-xs text-muted-foreground">
                    Education
                  </p>

                  <p className="text-sm font-medium">
                    Bahir Dar University
                  </p>

                  <p className="text-xs text-muted-foreground">
                    Software Engineering — 4th Year
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ========================================== */}
          {/* RIGHT SIDE — BIOGRAPHY */}
          {/* ========================================== */}

          <div className="space-y-8">

            {/* INTRODUCTION */}
            <div className="space-y-5">
              <h3 className="text-2xl font-bold sm:text-3xl">
                Hi, I'm{" "}
                <span className="text-gold">
                  Minyamir Kelemu.
                </span>
              </h3>

              <div className="space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">

                <p>
                  I am a fourth-year{" "}
                  <strong className="font-semibold text-foreground">
                    Software Engineering student
                  </strong>{" "}
                  at Bahir Dar University, passionate about
                  building intelligent, scalable, and impactful
                  software solutions.
                </p>

                <p>
                  My expertise spans{" "}
                  <strong className="font-semibold text-foreground">
                    backend engineering, artificial intelligence,
                    mobile development, and full-stack development.
                  </strong>{" "}
                  I enjoy transforming complex problems into
                  reliable, efficient, and user-friendly digital
                  products.
                </p>

                <p>
                  Through projects such as{" "}
                  <strong className="font-semibold text-foreground">
                    VisionVoice-AI, SmartGuard AI, WholeBody AI,
                    HaHu Marketplace, and Ethio Kids,
                  </strong>{" "}
                  I explore how technology can address real-world
                  challenges in accessibility, healthcare,
                  security, education, and commerce.
                </p>

                <p>
                  Beyond developing features, I care about
                  software architecture, security, performance
                  optimization, scalability, and continuous
                  learning. My goal is to create technology
                  that makes a meaningful difference.
                </p>

              </div>
            </div>

            {/* ========================================== */}
            {/* SPECIALIZATIONS */}
            {/* ========================================== */}

            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <h3 className="shrink-0 text-lg font-semibold">
                  What I Do
                </h3>

                <div className="h-px flex-1 bg-border" />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">

                {specializations.map((item) => {
                  const Icon = item.icon

                  return (
                    <article
                      key={item.title}
                      className="group rounded-xl border border-border bg-card/50 p-5 transition-all duration-300 hover:border-gold/40 hover:bg-gold/5"
                    >
                      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-gold/10 transition-colors group-hover:bg-gold/20">
                        <Icon className="h-5 w-5 text-gold" />
                      </div>

                      <h4 className="mb-2 font-semibold text-foreground">
                        {item.title}
                      </h4>

                      <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {item.technologies.map((technology) => (
                          <Badge
                            key={technology}
                            variant="outline"
                            className="rounded-md border-border bg-background/50 px-2 py-1 text-[10px] font-normal"
                          >
                            {technology}
                          </Badge>
                        ))}
                      </div>
                    </article>
                  )
                })}

              </div>
            </div>

            {/* CALL TO ACTION */}
            <div className="flex flex-wrap items-center gap-4">
              <Button
                asChild
                className="group bg-gradient-to-r from-gold to-primary font-semibold text-black transition-all duration-300 hover:shadow-lg hover:shadow-gold/20"
              >
                <a href="#projects">
                  Explore My Projects

                  <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </Button>

              <Button asChild variant="outline">
                <a href="#contact">
                  Let's Connect
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* ========================================== */}
        {/* STATISTICS */}
        {/* ========================================== */}

        <div className="mt-16 grid divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card/50 sm:grid-cols-3 sm:divide-x sm:divide-y-0">

          {stats.map((stat) => {
            const Icon = stat.icon

            return (
              <div
                key={stat.label}
                className="group flex items-center gap-4 p-6 transition-colors duration-300 hover:bg-gold/5"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold/10">
                  <Icon className="h-6 w-6 text-gold" />
                </div>

                <div>
                  <p className="text-2xl font-bold text-foreground sm:text-3xl">
                    {stat.value}
                  </p>

                  <p className="mt-1 text-sm text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              </div>
            )
          })}

        </div>
      </div>
    </section>
  )
}
