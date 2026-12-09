
"use client"

import { useEffect, useMemo, useRef, useState } from "react"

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
  frontendGithub?: string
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

    image: "/visionvoice-ai..jpg",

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
  },

  {
    id: "smartguard-ai",

    image: "/smartguard-ai..jpg",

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

    image: "/Wholebody-ai.png",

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

    image: "/hahu-marketplace..jpg",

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

    image: "/telegram-bingo.png",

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

    image: "/ai-traffic.png",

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

    image: "/ethio-kids..png",

    title: "ETHIO-Kids",

    subtitle: "AI-Powered Educational Social Media",

    description:
      "An educational social media platform for children and teenagers that aims to turn screen time into growth time. It promotes learning, Ethiopian heritage, entrepreneurship and talent sharing through AI-assisted video moderation and interactive multi-user learning with full-mesh WebRTC.",

    categories: ["AI", "Backend", "Full-Stack"],

    technologies: [
      "React",
      "Vite",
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

    frontendGithub:
      "https://github.com/minyamir/Kids_Scoial_Media-Frontend",

    demo:
      "https://kids-scoial-media.vercel.app/",

    demoLabel: "Live Demo",
  },

  {
    id: "farmer-rent-tool",

    image: "/farmer-rent-tool..png",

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

// ==========================================
// ANIMATION CONFIGURATION
// ==========================================

const SCROLL_PER_PROJECT = 165

const STICKY_TOP = 88

const PANEL_ANGLE = Math.PI / 3

const SLICES = 32

const TEXTURE_W = 720
const TEXTURE_H = 540

const clamp = (
  value: number,
  min: number,
  max: number
) => Math.max(min, Math.min(max, value))

const wrap = (value: number, length: number) =>
  ((value % length) + length) % length

// ==========================================
// CONTINUOUS 3D PROJECT RIBBON
// ==========================================

function ProjectRibbon({
  items,
  progress,
}: {
  items: Project[]
  progress: number
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const target = useRef(progress)

  const wake = useRef<(() => void) | null>(null)

  // Update animation target

  useEffect(() => {
    target.current = progress

    wake.current?.()
  }, [progress])

  useEffect(() => {
    const canvas = canvasRef.current

    if (!canvas) return

    const ctx = canvas.getContext("2d")

    if (!ctx) return

    let disposed = false

    let raf = 0

    let current = target.current

    let lastTime = 0

    let width = 0

    let height = 0

    let dpr = 1

    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    )

    const loaded = new Map<
      string,
      HTMLImageElement
    >()

    const textures = new Map<
      string,
      HTMLCanvasElement
    >()

    // ==========================================
    // CREATE PROJECT IMAGE TEXTURE
    // ==========================================

    function makeTexture(project: Project) {
      const texture = document.createElement("canvas")

      texture.width = TEXTURE_W

      texture.height = TEXTURE_H

      const g = texture.getContext("2d")

      if (!g) return

      const style = getComputedStyle(
        document.documentElement
      )

      const primary =
        style.getPropertyValue("--primary").trim() ||
        "#00B9C3"

      const card =
        style.getPropertyValue("--card").trim() ||
        "#02080E"

      const foreground =
        style.getPropertyValue("--foreground").trim() ||
        "#E2E8F0"

      const muted =
        style
          .getPropertyValue("--muted-foreground")
          .trim() || "#89959F"

      // Background

      g.fillStyle = card

      g.fillRect(
        0,
        0,
        TEXTURE_W,
        TEXTURE_H
      )

      const photo = loaded.get(project.id)

      // ==========================================
      // RENDER PROJECT PHOTO
      // ==========================================

      if (photo) {
        const portrait =
          photo.naturalHeight > photo.naturalWidth

        const scale = portrait
          ? Math.min(
              TEXTURE_W / photo.naturalWidth,
              TEXTURE_H / photo.naturalHeight
            )
          : Math.max(
              TEXTURE_W / photo.naturalWidth,
              TEXTURE_H / photo.naturalHeight
            )

        const imageWidth =
          photo.naturalWidth * scale

        const imageHeight =
          photo.naturalHeight * scale

        const imageX =
          (TEXTURE_W - imageWidth) / 2

        const imageY =
          (TEXTURE_H - imageHeight) / 2

        g.imageSmoothingEnabled = true

        g.imageSmoothingQuality = "high"

        g.drawImage(
          photo,
          imageX,
          imageY,
          imageWidth,
          imageHeight
        )

      } else {

        // ==========================================
        // FALLBACK PLACEHOLDER
        // ==========================================

        const glow = g.createRadialGradient(
          TEXTURE_W / 2,
          TEXTURE_H / 2,
          10,
          TEXTURE_W / 2,
          TEXTURE_H / 2,
          470
        )

        glow.addColorStop(
          0,
          "rgba(0,185,195,0.18)"
        )

        glow.addColorStop(
          1,
          "rgba(0,185,195,0)"
        )

        g.fillStyle = glow

        g.fillRect(
          0,
          0,
          TEXTURE_W,
          TEXTURE_H
        )

        // Cyan border

        g.strokeStyle = primary

        g.lineWidth = 3

        g.globalAlpha = 0.28

        g.strokeRect(
          1.5,
          1.5,
          TEXTURE_W - 3,
          TEXTURE_H - 3
        )

        g.globalAlpha = 1

        // Code icon

        g.textAlign = "center"

        g.fillStyle = primary

        g.font = "600 65px monospace"

        g.fillText(
          "< / >",
          TEXTURE_W / 2,
          200
        )

        // Project title

        g.fillStyle = foreground

        g.font =
          "bold 36px system-ui, sans-serif"

        g.fillText(
          project.title,
          TEXTURE_W / 2,
          280,
          TEXTURE_W - 60
        )

        // Project subtitle

        g.fillStyle = muted

        g.font =
          "24px system-ui, sans-serif"

        g.fillText(
          project.subtitle,
          TEXTURE_W / 2,
          325,
          TEXTURE_W - 60
        )
      }

      textures.set(
        project.id,
        texture
      )
    }

    // ==========================================
    // DRAW CONTINUOUS 3D HELIX
    // ==========================================

    function draw() {
      if (
        !ctx ||
        !width ||
        !height ||
        items.length === 0
      ) {
        return
      }

      ctx.setTransform(
        dpr,
        0,
        0,
        dpr,
        0,
        0
      )

      ctx.clearRect(
        0,
        0,
        width,
        height
      )

      // ==========================================
      // SPIRAL SIZE AND CENTERING
      // ==========================================

      const radius = Math.min(
        width * 0.46,
        height * 0.47
      )

      const bandHeight =
        radius * 0.96

      const rise =
        radius * 0.245

      const centerX =
        width * 0.52

      const centerY =
        height / 2

      const base =
        Math.floor(current)

      const pieces: {
        tex: HTMLCanvasElement
        strip: number
        a: number
        b: number
        depth: number
      }[] = []

      // ==========================================
      // CREATE CONTINUOUS IMAGE STRIPS
      // ==========================================

      for (
        let slot = base - 8;
        slot <= base + 8;
        slot++
      ) {
        const project =
          items[wrap(slot, items.length)]

        const texture =
          textures.get(project.id)

        if (!texture) continue

        for (
          let strip = 0;
          strip < SLICES;
          strip++
        ) {
          const a =
            (
              slot -
              current -
              0.5 +
              strip / SLICES
            ) * PANEL_ANGLE

          const b =
            a +
            PANEL_ANGLE / SLICES

          const mid =
            (a + b) / 2

          const y =
            centerY +
            rise * mid

          if (
            y + bandHeight / 2 < -12 ||
            y - bandHeight / 2 > height + 12
          ) {
            continue
          }

          pieces.push({
            tex: texture,
            strip,
            a,
            b,
            depth: Math.cos(mid),
          })
        }
      }

      // Draw rear surfaces first

      pieces.sort(
        (a, b) =>
          a.depth - b.depth
      )

      const sourceWidth =
        TEXTURE_W / SLICES

      // ==========================================
      // RENDER CURVED PROJECT IMAGES
      // ==========================================

      for (const piece of pieces) {
        const x0 =
          centerX +
          radius * Math.sin(piece.a)

        const x1 =
          centerX +
          radius * Math.sin(piece.b)

        const y0 =
          centerY +
          rise * piece.a -
          bandHeight / 2

        const y1 =
          centerY +
          rise * piece.b -
          bandHeight / 2

        const dx =
          x1 - x0

        const dy =
          y1 - y0

        if (
          Math.abs(dx) < 0.12
        ) {
          continue
        }

        ctx.save()

        ctx.transform(
          dx,
          dy,
          0,
          bandHeight,
          x0,
          y0
        )

        // ==========================================
        // IMPROVED REAR IMAGE VISIBILITY
        // ==========================================

        ctx.globalAlpha =
          piece.depth >= 0
            ? 1
            : 0.42 +
              0.18 * (1 + piece.depth)

        // Prevent gaps between image strips

        const overlap =
          Math.min(
            0.20,
            0.5 / Math.abs(dx)
          )

        ctx.drawImage(
          piece.tex,

          piece.strip * sourceWidth,

          0,

          sourceWidth,

          TEXTURE_H,

          -overlap / 2,

          0,

          1 + overlap,

          1
        )

        // Light depth shading

        if (piece.depth >= 0) {
          ctx.globalAlpha =
            0.08 * (1 - piece.depth)

          ctx.fillStyle =
            "#000000"

          ctx.fillRect(
            0,
            0,
            1,
            1
          )
        }

        ctx.restore()
      }

      // ==========================================
      // SUBTLE TOP AND BOTTOM FADE
      // ==========================================

      ctx.globalCompositeOperation =
        "destination-in"

      const fade =
        ctx.createLinearGradient(
          0,
          0,
          0,
          height
        )

      fade.addColorStop(
        0,
        "rgba(0,0,0,0)"
      )

      fade.addColorStop(
        0.08,
        "rgba(0,0,0,1)"
      )

      fade.addColorStop(
        0.92,
        "rgba(0,0,0,1)"
      )

      fade.addColorStop(
        1,
        "rgba(0,0,0,0)"
      )

      ctx.fillStyle = fade

      ctx.fillRect(
        0,
        0,
        width,
        height
      )

      ctx.globalCompositeOperation =
        "source-over"
    }

    // ==========================================
    // SMOOTH ANIMATION ENGINE
    // ==========================================

    function tick(now: number) {
      raf = 0

      if (disposed) return

      const deltaTime =
        lastTime
          ? Math.min(
              now - lastTime,
              50
            )
          : 16

      lastTime = now

      const delta =
        target.current - current

      current =
        media.matches ||
        Math.abs(delta) < 0.001

          ? target.current

          : current +
            delta *
              (
                1 -
                Math.exp(
                  -deltaTime / 65
                )
              )

      draw()

      if (
        Math.abs(
          target.current - current
        ) > 0.001
      ) {
        raf =
          requestAnimationFrame(tick)

      } else {

        lastTime = 0
      }
    }

    function schedule() {
      if (
        !disposed &&
        !raf
      ) {
        raf =
          requestAnimationFrame(tick)
      }
    }

    wake.current = schedule

    // ==========================================
    // RESPONSIVE CANVAS
    // ==========================================

    function resize() {
      if (!canvas) return

      const rect =
        canvas.getBoundingClientRect()

      width = rect.width

      height = rect.height

      dpr = Math.min(
        window.devicePixelRatio || 1,
        2
      )

      canvas.width =
        Math.max(
          1,
          Math.round(width * dpr)
        )

      canvas.height =
        Math.max(
          1,
          Math.round(height * dpr)
        )

      schedule()
    }

    // ==========================================
    // AUTOMATIC IMAGE LOADING
    // ==========================================

    items.forEach((project) => {
      makeTexture(project)

      if (!project.image) return

      // Remove the extension and extra dots.
      // Example:
      // /visionvoice-ai..jpg
      // becomes /visionvoice-ai

      const stem =
        project.image.replace(
          /\.+[^./]+$/,
          ""
        )

      const names = [
        ...new Set([
          stem,
          stem.toLowerCase(),
        ]),
      ]

      // Automatically try:
      // JPG, PNG, JPEG and WebP
      // Single-dot and double-dot filenames

      const candidates = [
        ...new Set([
          project.image,

          ...names.flatMap((name) =>
            [
              "jpg",
              "png",
              "jpeg",
              "webp",
            ].flatMap((ext) => [
              `${name}.${ext}`,
              `${name}..${ext}`,
            ])
          ),
        ]),
      ]

      let index = 0

      function tryNext() {
        if (disposed) return

        if (
          index >= candidates.length
        ) {
          console.warn(
            `Project image not found: ${project.title}`,
            candidates
          )

          return
        }

        const photo =
          new window.Image()

        photo.onload = () => {
          if (disposed) return

          if (
            !photo.naturalWidth ||
            !photo.naturalHeight
          ) {
            tryNext()

            return
          }

          loaded.set(
            project.id,
            photo
          )

          makeTexture(project)

          schedule()
        }

        photo.onerror = tryNext

        photo.src =
          candidates[index++]
      }

      tryNext()
    })

    // ==========================================
    // RESIZE OBSERVER
    // ==========================================

    const observer =
      new ResizeObserver(resize)

    observer.observe(canvas)

    // ==========================================
    // DARK / LIGHT THEME SUPPORT
    // ==========================================

    const themeObserver =
      new MutationObserver(() => {
        items.forEach(makeTexture)

        schedule()
      })

    themeObserver.observe(
      document.documentElement,
      {
        attributes: true,

        attributeFilter: [
          "class",
          "data-theme",
        ],
      }
    )

    media.addEventListener(
      "change",
      schedule
    )

    resize()

    // ==========================================
    // CLEANUP
    // ==========================================

    return () => {
      disposed = true

      wake.current = null

      if (raf) {
        cancelAnimationFrame(raf)
      }

      observer.disconnect()

      themeObserver.disconnect()

      media.removeEventListener(
        "change",
        schedule
      )
    }
  }, [items])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="
        pointer-events-none
        block
        h-full
        w-full
      "
    />
  )
}

// ==========================================
// MAIN PROJECTS COMPONENT
// ==========================================

export function Projects() {
  const [filter, setFilter] =
    useState<Filter>("All")

  const [progress, setProgress] =
    useState(0)

  const [scrollMode, setScrollMode] =
    useState(false)

  const track =
    useRef<HTMLDivElement>(null)

  const touch = useRef<{
    x: number
    y: number
  } | null>(null)

  // ==========================================
  // FILTER PROJECTS
  // ==========================================

  const filtered = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((project) =>
            project.categories.includes(filter)
          ),
    [filter]
  )

  const count =
    filtered.length

  const selectedIndex =
    clamp(
      Math.round(progress),
      0,
      count - 1
    )

  const selected =
    filtered[selectedIndex]

  // ==========================================
  // DESKTOP / MOBILE DETECTION
  // ==========================================

  useEffect(() => {
    const mq = window.matchMedia(
      "(min-width: 1024px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)"
    )

    const update = () => {
      setScrollMode(
        mq.matches
      )
    }

    update()

    mq.addEventListener(
      "change",
      update
    )

    return () => {
      mq.removeEventListener(
        "change",
        update
      )
    }
  }, [])

  // ==========================================
  // SCROLL-DRIVEN ANIMATION
  // ==========================================

  useEffect(() => {
    if (!scrollMode) return

    let frame = 0

    function update() {
      frame = 0

      if (!track.current) return

      const distance =
        STICKY_TOP -
        track.current
          .getBoundingClientRect()
          .top

      setProgress(
        clamp(
          distance /
            SCROLL_PER_PROJECT,

          0,

          count - 1
        )
      )
    }

    function onScroll() {
      if (!frame) {
        frame =
          requestAnimationFrame(
            update
          )
      }
    }

    update()

    window.addEventListener(
      "scroll",
      onScroll,
      {
        passive: true,
      }
    )

    window.addEventListener(
      "resize",
      onScroll
    )

    return () => {
      window.removeEventListener(
        "scroll",
        onScroll
      )

      window.removeEventListener(
        "resize",
        onScroll
      )

      if (frame) {
        cancelAnimationFrame(frame)
      }
    }
  }, [
    scrollMode,
    count,
    filter,
  ])

  // ==========================================
  // PROJECT NAVIGATION
  // ==========================================

  function goTo(index: number) {
    const next =
      clamp(
        index,
        0,
        count - 1
      )

    if (
      scrollMode &&
      track.current
    ) {
      const top =
        window.scrollY +
        track.current
          .getBoundingClientRect()
          .top -
        STICKY_TOP

      window.scrollTo({
        top:
          top +
          next *
            SCROLL_PER_PROJECT,

        behavior: "smooth",
      })

    } else {

      setProgress(next)
    }
  }

  // ==========================================
  // CHANGE CATEGORY
  // ==========================================

  function changeFilter(next: Filter) {
    if (next === filter) return

    if (
      scrollMode &&
      track.current &&
      track.current
        .getBoundingClientRect()
        .top < STICKY_TOP
    ) {
      const top =
        window.scrollY +
        track.current
          .getBoundingClientRect()
          .top -
        STICKY_TOP

      window.scrollTo({
        top,
        behavior: "instant",
      })
    }

    setProgress(0)

    setFilter(next)
  }

  // ==========================================
  // PROJECTS SECTION
  // ==========================================

  return (
    <section
      id="projects"
      className="
        relative
        scroll-mt-24
        px-4
        py-20
        sm:px-6
      "
    >

      <div className="mx-auto max-w-7xl">

        {/* ========================================== */}
        {/* SECTION HEADER */}
        {/* ========================================== */}

        <div className="mb-8 space-y-4">

          <div
            className="
              flex items-center gap-3
              text-xs font-medium uppercase
              tracking-widest text-primary
            "
          >

            <span>03</span>

            <span className="h-px w-10 bg-primary/50" />

            Selected Work

          </div>

          <h2
            className="
              text-3xl font-bold
              tracking-tight sm:text-4xl
            "
          >

            Projects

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
              max-w-2xl text-base
              leading-relaxed
              text-muted-foreground
            "
          >

            Explore my work across artificial
            intelligence, backend engineering,
            mobile development and full-stack
            applications.

          </p>

        </div>

        {/* ========================================== */}
        {/* SCROLL TRACK */}
        {/* ========================================== */}

        <div ref={track}>

          <div
            className={
              scrollMode
                ? "sticky top-[88px]"
                : "relative"
            }
          >

            {/* ========================================== */}
            {/* CATEGORY FILTERS */}
            {/* ========================================== */}

            <div
              role="group"
              aria-label="Filter projects"

              className="
                mb-2 flex flex-wrap gap-2
              "
            >

              {filters.map((item) => (
                <button
                  key={item}

                  type="button"

                  aria-pressed={
                    filter === item
                  }

                  onClick={() =>
                    changeFilter(item)
                  }

                  className={`
                    rounded-lg border
                    px-3.5 py-2
                    text-sm font-medium
                    transition-colors

                    focus-visible:outline-none
                    focus-visible:ring-2
                    focus-visible:ring-primary

                    ${
                      filter === item

                        ? "border-primary bg-primary text-primary-foreground"

                        : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-primary"
                    }
                  `}
                >

                  {item}

                </button>
              ))}

            </div>

            {/* ========================================== */}
            {/* MAIN CENTERED PROJECT LAYOUT */}
            {/* ========================================== */}

            <div
              className="
                grid items-center
                gap-6
                lg:grid-cols-[1.4fr_0.8fr]
                lg:gap-8
              "
            >

              {/* ========================================== */}
              {/* LEFT SIDE — LARGE SPIRAL */}
              {/* ========================================== */}

              <div
                tabIndex={0}

                role="group"

                aria-label="Project ribbon. Use arrow keys to browse projects."

                onKeyDown={(event) => {
                  if (
                    [
                      "ArrowRight",
                      "ArrowDown",
                      "ArrowLeft",
                      "ArrowUp",
                    ].includes(event.key)
                  ) {
                    event.preventDefault()

                    goTo(
                      selectedIndex +
                        (
                          [
                            "ArrowRight",
                            "ArrowDown",
                          ].includes(event.key)

                            ? 1

                            : -1
                        )
                    )
                  }
                }}

                onTouchStart={(event) => {
                  const point =
                    event.touches[0]

                  touch.current = {
                    x: point.clientX,
                    y: point.clientY,
                  }
                }}

                onTouchCancel={() => {
                  touch.current = null
                }}

                onTouchEnd={(event) => {
                  const start =
                    touch.current

                  touch.current = null

                  if (!start) return

                  const point =
                    event.changedTouches[0]

                  const dx =
                    point.clientX -
                    start.x

                  const dy =
                    point.clientY -
                    start.y

                  if (
                    Math.abs(dx) > 45 &&
                    Math.abs(dx) >
                      Math.abs(dy)
                  ) {
                    goTo(
                      selectedIndex +
                        (dx < 0 ? 1 : -1)
                    )
                  }
                }}

                className="
                  relative isolate
                  flex items-center justify-center
                  min-w-0
                  h-[420px]

                  touch-pan-y
                  outline-none

                  focus-visible:ring-2
                  focus-visible:ring-primary

                  sm:h-[560px]

                  lg:h-[clamp(400px,calc(100dvh-165px),680px)]
                "
              >

                {/* ========================================== */}
                {/* CYAN BACKGROUND GLOW */}
                {/* ========================================== */}

                <div
                  aria-hidden="true"

                  className="
                    pointer-events-none
                    absolute inset-0

                    bg-[radial-gradient(ellipse_at_center,rgba(0,185,195,0.08),transparent_65%)]
                  "
                />

                {/* ========================================== */}
                {/* CONTINUOUS 3D RIBBON */}
                {/* ========================================== */}

                <div className="absolute inset-0">

                  <ProjectRibbon
                    key={filter}
                    items={filtered}
                    progress={progress}
                  />

                </div>

                {/* ========================================== */}
                {/* SCROLL INSTRUCTIONS */}
                {/* ========================================== */}

                <span
                  className="
                    pointer-events-none
                    absolute inset-x-0 bottom-1
                    text-center text-xs
                    text-muted-foreground
                  "
                >

                  {scrollMode

                    ? "Scroll down to explore projects"

                    : "Swipe or use the arrows to explore"}

                </span>

              </div>

              {/* ========================================== */}
              {/* RIGHT SIDE — PROJECT INFORMATION */}
              {/* ========================================== */}

              <div
                className="
                  flex min-w-0 flex-col
                  justify-center gap-6
                  pb-4 lg:pb-0
                "
              >

                {/* ACCESSIBILITY */}

                <p
                  className="sr-only"

                  role="status"

                  aria-atomic="true"
                >

                  Project {selectedIndex + 1}

                  {" "}of {count}:

                  {" "}{selected.title}

                </p>

                {/* ========================================== */}
                {/* ANIMATED PROJECT DETAILS */}
                {/* ========================================== */}

                <div
                  key={`${filter}-${selected.id}`}

                  className="
                    space-y-4

                    motion-safe:animate-in
                    motion-safe:fade-in
                    motion-safe:slide-in-from-bottom-2
                    motion-safe:duration-300
                  "
                >

                  {/* PROJECT NUMBER AND STATUS */}

                  <div className="flex flex-wrap items-center gap-2">

                    <span
                      className="
                        font-mono text-xs
                        tracking-widest
                        text-primary
                      "
                    >

                      {String(
                        selectedIndex + 1
                      ).padStart(2, "0")}

                      {" / "}

                      {String(count).padStart(
                        2,
                        "0"
                      )}

                    </span>

                    {selected.status && (
                      <Badge
                        variant="outline"

                        className="
                          border-border
                          text-muted-foreground
                        "
                      >

                        {selected.status}

                      </Badge>
                    )}

                  </div>

                  {/* ========================================== */}
                  {/* PROJECT TITLE */}
                  {/* ========================================== */}

                  <div className="space-y-2">

                    <p
                      className="
                        text-xs font-medium
                        uppercase tracking-wider
                        text-primary
                      "
                    >

                      {selected.subtitle}

                    </p>

                    <h3
                      className="
                        text-2xl font-bold
                        tracking-tight
                        text-foreground
                        sm:text-3xl
                      "
                    >

                      {selected.title}

                    </h3>

                  </div>

                  {/* ========================================== */}
                  {/* PROJECT DESCRIPTION */}
                  {/* ========================================== */}

                  <p
                    className="
                      text-sm leading-relaxed
                      text-muted-foreground
                      sm:text-base
                    "
                  >

                    {selected.description}

                  </p>

                  {/* ========================================== */}
                  {/* TECHNOLOGY STACK */}
                  {/* ========================================== */}

                  <div className="flex flex-wrap gap-1.5">

                    {selected.technologies.map(
                      (tech) => (
                        <Badge
                          key={tech}

                          variant="secondary"

                          className="
                            rounded-md
                            bg-secondary
                            px-2.5 py-1
                            text-xs
                            text-secondary-foreground
                            transition-colors
                            hover:bg-primary/10
                            hover:text-primary
                          "
                        >

                          {tech}

                        </Badge>
                      )
                    )}

                  </div>

                  {/* ========================================== */}
                  {/* PROJECT LINKS */}
                  {/* ========================================== */}

                  <div className="flex flex-wrap items-center gap-2 pt-1">

                    {/* SOURCE CODE / BACKEND */}

                    {selected.github && (
                      <Button
                        asChild

                        variant="outline"

                        size="sm"

                        className="
                          gap-2
                          hover:border-primary/50
                          hover:text-primary
                        "
                      >

                        <a
                          href={selected.github}

                          target="_blank"

                          rel="noopener noreferrer"
                        >

                          <Github className="h-4 w-4" />

                          {selected.frontendGithub

                            ? "Backend"

                            : "Code"}

                        </a>

                      </Button>
                    )}

                    {/* FRONTEND REPOSITORY */}

                    {selected.frontendGithub && (
                      <Button
                        asChild

                        variant="outline"

                        size="sm"

                        className="
                          gap-2
                          hover:border-primary/50
                          hover:text-primary
                        "
                      >

                        <a
                          href={
                            selected.frontendGithub
                          }

                          target="_blank"

                          rel="noopener noreferrer"
                        >

                          <Github className="h-4 w-4" />

                          Frontend

                        </a>

                      </Button>
                    )}

                    {/* LIVE DEMO */}

                    {selected.demo && (
                      <Button
                        asChild

                        size="sm"

                        className="
                          gap-2
                          bg-primary
                          text-primary-foreground
                          hover:bg-primary/90
                          hover:shadow-lg
                          hover:shadow-primary/20
                        "
                      >

                        <a
                          href={selected.demo}

                          target="_blank"

                          rel="noopener noreferrer"
                        >

                          <ExternalLink className="h-4 w-4" />

                          {selected.demoLabel ||
                            "Live Demo"}

                        </a>

                      </Button>
                    )}

                    {/* PRIVATE PROJECT */}

                    {selected.privateRepo && (
                      <span
                        className="
                          flex items-center gap-2
                          text-xs
                          text-muted-foreground
                        "
                      >

                        <Lock className="h-4 w-4 text-primary" />

                        Private repository

                      </span>
                    )}

                    {/* NO PUBLIC PROJECT LINKS */}

                    {!selected.github &&
                      !selected.frontendGithub &&
                      !selected.demo &&
                      !selected.privateRepo && (

                        <span className="text-xs text-muted-foreground">

                          Public project links
                          not yet available

                        </span>
                      )}

                  </div>

                </div>

                {/* ========================================== */}
                {/* CAROUSEL NAVIGATION */}
                {/* ========================================== */}

                <div
                  className="
                    flex flex-wrap items-center
                    justify-between gap-3
                    border-t border-border
                    pt-4
                  "
                >

                  {/* PREVIOUS AND NEXT BUTTONS */}

                  <div className="flex gap-2">

                    <Button
                      type="button"

                      variant="outline"

                      size="icon"

                      disabled={
                        selectedIndex === 0
                      }

                      aria-label="Previous project"

                      onClick={() =>
                        goTo(
                          selectedIndex - 1
                        )
                      }

                      className="
                        h-10 w-10 rounded-full
                        hover:border-primary
                        hover:text-primary
                        hover:bg-primary/10
                      "
                    >

                      <ArrowLeft className="h-4 w-4" />

                    </Button>

                    <Button
                      type="button"

                      variant="outline"

                      size="icon"

                      disabled={
                        selectedIndex === count - 1
                      }

                      aria-label="Next project"

                      onClick={() =>
                        goTo(
                          selectedIndex + 1
                        )
                      }

                      className="
                        h-10 w-10 rounded-full
                        hover:border-primary
                        hover:text-primary
                        hover:bg-primary/10
                      "
                    >

                      <ArrowRight className="h-4 w-4" />

                    </Button>

                  </div>

                  {/* ========================================== */}
                  {/* PROJECT INDICATORS */}
                  {/* ========================================== */}

                  <div
                    role="group"

                    aria-label="Choose project"

                    className="
                      flex flex-wrap
                      justify-end gap-1
                    "
                  >

                    {filtered.map(
                      (project, index) => (

                        <button
                          key={project.id}

                          type="button"

                          aria-label={
                            `Show ${project.title}`
                          }

                          aria-pressed={
                            selectedIndex === index
                          }

                          onClick={() =>
                            goTo(index)
                          }

                          className="
                            group flex
                            h-7 w-5
                            items-center
                            justify-center
                            rounded

                            focus-visible:outline-none
                            focus-visible:ring-2
                            focus-visible:ring-primary
                          "
                        >

                          <span
                            className={`
                              h-1.5 rounded-full
                              transition-all

                              ${
                                selectedIndex === index

                                  ? "w-4 bg-primary"

                                  : "w-1.5 bg-muted-foreground/50 group-hover:bg-primary/60"
                              }
                            `}
                          />

                        </button>
                      )
                    )}

                  </div>

                </div>

              </div>

            </div>

          </div>

          {/* ========================================== */}
          {/* DESKTOP SCROLL DISTANCE */}
          {/* ========================================== */}

          {scrollMode && (
            <div
              aria-hidden="true"

              style={{
                height:
                  (count - 1) *
                  SCROLL_PER_PROJECT,
              }}
            />
          )}

        </div>

        {/* ========================================== */}
        {/* GITHUB PROFILE */}
        {/* ========================================== */}

        <div className="mt-6 flex justify-end">

          <Button
            asChild

            variant="ghost"

            className="
              gap-2
              text-muted-foreground
              hover:text-primary
            "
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
