
"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Github,
  Linkedin,
  Mail,
  Download,
  ArrowUpRight,
  Trophy,
  GraduationCap,
  Code2,
  CircleCheck,
} from "lucide-react"

const technologies = [
  "Python",
  "Node.js",
  "Flutter",
  "React",
  "FastAPI",
  "MongoDB",
  "PostgreSQL",
  "YOLO",
]

const stats = [
  {
    icon: Trophy,
    value: "1×",
    label: "Hackathon Winner",
  },
  {
    icon: GraduationCap,
    value: "4th Year",
    label: "Software Engineering",
  },
  {
    icon: Code2,
    value: "3",
    label: "Core Specializations",
  },
]

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden px-6 pt-32 pb-20 scroll-mt-24"
    >
      {/* Background Effects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />

        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />

        <div className="absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* LEFT SIDE */}
          <div className="space-y-7">

            {/* Availability */}
            <Badge
              variant="outline"
              className="w-fit gap-2 rounded-full border-green-500/20 bg-green-500/10 px-4 py-2 text-green-700 dark:text-green-400"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 motion-safe:animate-ping" />

                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>

              Available for opportunities
            </Badge>

            {/* Introduction */}
            <div className="space-y-4">
              <p className="font-mono text-sm tracking-widest text-muted-foreground">
                HELLO, I'M
              </p>

              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                <span className="bg-gradient-to-r from-gold via-primary to-gold bg-clip-text text-transparent">
                  Minyamir Kelemu
                </span>
              </h1>

              <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">
                Software Engineer
                <span className="text-gold">.</span>
              </h2>

              <p className="text-sm font-medium text-primary sm:text-base">
                Backend Engineering • Mobile Development • AI
              </p>

              <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                I build scalable backend systems, intelligent AI
                solutions, and modern mobile and web applications.
                Passionate about solving real-world problems through
                clean architecture, reliable software, and innovative
                technology.
              </p>
            </div>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3">
              <Button
                asChild
                size="lg"
                className="group bg-gradient-to-r from-gold to-primary font-semibold text-black transition-all duration-300 hover:shadow-lg hover:shadow-gold/20"
              >
                <a href="#projects">
                  Explore My Work

                  <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </Button>

              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-gold/30 bg-transparent transition-colors hover:border-gold hover:bg-gold/10"
              >
                <a
                  href="/resume.pdf"
                  download="Minyamir_Kelemu_Resume.pdf"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download CV
                </a>
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-3">

              <Button
                asChild
                variant="outline"
                size="icon"
                className="h-11 w-11 rounded-xl hover:border-gold hover:text-gold"
              >
                <a
                  href="https://github.com/minyamir"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit my GitHub profile"
                >
                  <Github className="h-5 w-5" />
                </a>
              </Button>

              <Button
                asChild
                variant="outline"
                size="icon"
                className="h-11 w-11 rounded-xl hover:border-gold hover:text-gold"
              >
                <a
                  href="https://www.linkedin.com/in/minyamir-kelemu-a888b4374/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit my LinkedIn profile"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              </Button>

              <Button
                asChild
                variant="outline"
                size="icon"
                className="h-11 w-11 rounded-xl hover:border-gold hover:text-gold"
              >
                <a href="#contact" aria-label="Contact me">
                  <Mail className="h-5 w-5" />
                </a>
              </Button>

              <span className="ml-1 text-sm text-muted-foreground">
                Let's connect
              </span>
            </div>

          </div>

          {/* RIGHT SIDE — Developer Terminal */}
          <div className="relative">

            {/* Terminal Glow */}
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-gold/10 to-primary/10 blur-2xl"
            />

            <div className="relative overflow-hidden rounded-2xl border border-gold/20 bg-[#0d1117] shadow-2xl">

              {/* Terminal Header */}
              <div className="flex items-center justify-between border-b border-white/10 bg-white/5 px-5 py-4">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-500" />
                  <span className="h-3 w-3 rounded-full bg-yellow-500" />
                  <span className="h-3 w-3 rounded-full bg-green-500" />
                </div>

                <span className="font-mono text-xs text-gray-400">
                  developer.ts
                </span>

                <Code2 className="h-4 w-4 text-gray-500" />
              </div>

              {/* Terminal Code */}
              <div className="overflow-x-auto p-5 font-mono text-xs leading-8 sm:p-8 sm:text-sm">
                <div className="whitespace-nowrap">

                  <p className="mb-3 text-gray-500">
                    {"// A little about me"}
                  </p>

                  <p>
                    <span className="text-purple-400">const </span>
                    <span className="text-blue-400">developer </span>
                    <span className="text-gray-300">= {"{"}</span>
                  </p>

                  <p className="pl-4">
                    <span className="text-blue-300">name: </span>
                    <span className="text-green-400">
                      "Minyamir Kelemu"
                    </span>
                    <span className="text-gray-300">,</span>
                  </p>

                  <p className="pl-4">
                    <span className="text-blue-300">role: </span>
                    <span className="text-green-400">
                      "Software Engineer"
                    </span>
                    <span className="text-gray-300">,</span>
                  </p>

                  <p className="pl-4">
                    <span className="text-blue-300">focus: </span>
                    <span className="text-gray-300">[</span>
                  </p>

                  <p className="pl-8 text-green-400">
                    "Backend Engineering",
                  </p>

                  <p className="pl-8 text-green-400">
                    "Mobile Development",
                  </p>

                  <p className="pl-8 text-green-400">
                    "Artificial Intelligence"
                  </p>

                  <p className="pl-4 text-gray-300">],</p>

                  <p className="pl-4">
                    <span className="text-blue-300">
                      hackathonWins:{" "}
                    </span>
                    <span className="text-yellow-400">2</span>
                    <span className="text-gray-300">,</span>
                  </p>

                  <p className="pl-4">
                    <span className="text-blue-300">
                      passion:{" "}
                    </span>
                    <span className="text-green-400">
                      "Solving real problems"
                    </span>
                  </p>

                  <p className="text-gray-300">{"};"}</p>
                </div>
              </div>

              {/* Terminal Status */}
              <div className="flex items-center gap-2 border-t border-white/10 bg-green-500/5 px-5 py-4">
                <CircleCheck className="h-4 w-4 shrink-0 text-green-400" />

                <p className="font-mono text-xs text-green-400">
                  Ready to build something meaningful.
                </p>
              </div>
            </div>

            {/* Technology Stack */}
            <div className="mt-6 space-y-3">
              <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                Technologies I work with
              </p>

              <div className="flex flex-wrap gap-2">
                {technologies.map((tech) => (
                  <Badge
                    key={tech}
                    variant="outline"
                    className="rounded-md border-border bg-card px-3 py-1.5 font-normal transition-colors hover:border-gold hover:text-gold"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* ACHIEVEMENT STATS */}
        <div className="mt-16 grid grid-cols-1 divide-y divide-border rounded-2xl border border-border bg-card/50 backdrop-blur-sm sm:grid-cols-3 sm:divide-x sm:divide-y-0">

          {stats.map((stat) => {
            const Icon = stat.icon

            return (
              <div
                key={stat.label}
                className="group flex items-center gap-4 p-6 transition-colors hover:bg-gold/5"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold/10">
                  <Icon className="h-6 w-6 text-gold" />
                </div>

                <div>
                  <p className="text-2xl font-bold text-foreground">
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
