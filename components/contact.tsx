
import { Button } from "@/components/ui/button"

import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Globe,
  ArrowUpRight,
  ArrowUp,
  Code2,
  type LucideIcon,
} from "lucide-react"

// ==========================================
// PERSONAL CONTACT INFORMATION
// ==========================================

const personalInfo = {
  name: "Minyamir Kelemu",

  email: "minyamirkelemu12@gmail.com",

  phone: "+251 940 896 360",

  phoneHref: "+251940896360",

  github: "https://github.com/minyamir",

  linkedin:
    "https://www.linkedin.com/in/minyamir-kelemu-a888b4374/",

  location: "Ethiopia",
}

// ==========================================
// TYPES
// ==========================================

type ContactItem = {
  title: string
  value: string
  description: string
  href: string
  icon: LucideIcon
  external?: boolean
}

// ==========================================
// CONTACT METHODS
// ==========================================

const contactMethods: ContactItem[] = [
  {
    title: "Email",

    value: personalInfo.email,

    description: "Professional inquiries & opportunities",

    href: `mailto:${personalInfo.email}`,

    icon: Mail,
  },

  {
    title: "Phone",

    value: personalInfo.phone,

    description: "Direct communication",

    href: `tel:${personalInfo.phoneHref}`,

    icon: Phone,
  },

  {
    title: "GitHub",

    value: "@minyamir",

    description: "Source code and engineering projects",

    href: personalInfo.github,

    icon: Github,

    external: true,
  },

  {
    title: "LinkedIn",

    value: "Minyamir Kelemu",

    description: "Professional networking",

    href: personalInfo.linkedin,

    icon: Linkedin,

    external: true,
  },
]

// ==========================================
// FOOTER SOCIAL LINKS
// ==========================================

const socialLinks = [
  {
    name: "GitHub",

    href: personalInfo.github,

    icon: Github,

    external: true,
  },

  {
    name: "LinkedIn",

    href: personalInfo.linkedin,

    icon: Linkedin,

    external: true,
  },

  {
    name: "Email",

    href: `mailto:${personalInfo.email}`,

    icon: Mail,

    external: false,
  },
]

// ==========================================
// CONTACT CARD COMPONENT
// ==========================================

function ContactCard({
  contact,
}: {
  contact: ContactItem
}) {
  const Icon = contact.icon

  return (
    <a
      href={contact.href}

      target={
        contact.external
          ? "_blank"
          : undefined
      }

      rel={
        contact.external
          ? "noopener noreferrer"
          : undefined
      }

      className="
        group relative block
        min-w-0 overflow-hidden
        rounded-xl border border-border
        bg-card/60 p-4 sm:p-5

        transition-all duration-300

        hover:border-primary/50
        hover:bg-primary/[0.025]
        hover:shadow-lg
        hover:shadow-primary/5

        motion-safe:hover:-translate-y-1

        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-primary
      "
    >

      {/* CYAN HOVER GLOW */}

      <div
        aria-hidden="true"

        className="
          pointer-events-none
          absolute -right-12 -top-12
          h-32 w-32 rounded-full
          bg-primary/10 blur-3xl

          opacity-0
          transition-opacity duration-500
          group-hover:opacity-100
        "
      />

      {/* CARD HEADER */}

      <div className="relative mb-4 flex items-center justify-between gap-3">

        <div className="flex min-w-0 items-center gap-3">

          <div
            className="
              flex h-10 w-10
              shrink-0 items-center
              justify-center rounded-lg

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
                h-5 w-5 text-primary

                transition-transform duration-300
                motion-safe:group-hover:scale-110
              "
            />

          </div>

          <h3 className="font-semibold text-foreground">

            {contact.title}

          </h3>

        </div>

        <ArrowUpRight
          aria-hidden="true"

          className="
            h-4 w-4 shrink-0
            text-muted-foreground

            transition-all duration-300

            group-hover:text-primary
            motion-safe:group-hover:-translate-y-0.5
            motion-safe:group-hover:translate-x-0.5
          "
        />

      </div>

      {/* CONTACT VALUE */}

      <p
        className="
          relative break-all
          text-sm font-semibold
          text-foreground

          transition-colors duration-300
          group-hover:text-primary

          sm:text-base
        "
      >

        {contact.value}

      </p>

      {/* CONTACT DESCRIPTION */}

      <p
        className="
          relative mt-1.5
          text-xs leading-relaxed
          text-muted-foreground
        "
      >

        {contact.description}

      </p>

    </a>
  )
}

// ==========================================
// MAIN CONTACT COMPONENT
// ==========================================

export function Contact() {
  return (
    <>
      <section
        id="contact"

        aria-labelledby="contact-heading"

        className="
          relative overflow-hidden
          scroll-mt-24
          px-4 py-16
          sm:px-6 sm:py-20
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
              absolute -left-40 top-10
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

        <div className="relative z-10 mx-auto max-w-5xl">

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

              <span>07</span>

              <span className="h-px w-10 bg-primary/50" />

              Get In Touch

            </div>

            <h2
              id="contact-heading"

              className="
                text-3xl font-bold
                tracking-tight
                sm:text-4xl lg:text-5xl
              "
            >

              Let&apos;s build something{" "}

              <span
                className="
                  bg-gradient-to-r
                  from-primary to-accent
                  bg-clip-text
                  text-transparent
                "
              >

                meaningful.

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
                sm:text-lg
              "
            >

              Have a project, career opportunity, or
              an idea worth exploring? I&apos;m passionate
              about building mobile applications,
              scalable backend systems and intelligent
              AI solutions.

              Let&apos;s connect and create something
              that makes a difference.

            </p>

            {/* AVAILABILITY */}

            <div
              className="
                inline-flex items-center gap-2
                rounded-full border border-green-500/20
                bg-green-500/5 px-3 py-2

                text-xs font-medium
                text-green-700
                dark:text-green-400
              "
            >

              <span className="relative flex h-2 w-2">

                <span
                  className="
                    absolute inline-flex
                    h-full w-full
                    rounded-full bg-green-400
                    opacity-75
                    motion-safe:animate-ping
                  "
                />

                <span
                  className="
                    relative inline-flex
                    h-2 w-2 rounded-full
                    bg-green-500
                  "
                />

              </span>

              Open to opportunities and collaboration

            </div>

          </div>

          {/* ========================================== */}
          {/* CONTACT METHODS */}
          {/* ========================================== */}

          <div
            className="
              grid grid-cols-1
              gap-4 sm:grid-cols-2
            "
          >

            {contactMethods.map((contact) => (
              <ContactCard
                key={contact.title}
                contact={contact}
              />
            ))}

          </div>

          {/* ========================================== */}
          {/* LOCATION CARD */}
          {/* ========================================== */}

          <div
            className="
              mt-5 flex flex-wrap
              items-center justify-between
              gap-4 rounded-xl
              border border-border
              bg-card/40 p-4 sm:p-5

              transition-colors duration-300
              hover:border-primary/30
            "
          >

            <div className="flex items-center gap-4">

              <div
                className="
                  flex h-11 w-11
                  shrink-0 items-center
                  justify-center rounded-lg

                  border border-primary/20
                  bg-primary/10
                "
              >

                <MapPin
                  aria-hidden="true"
                  className="h-5 w-5 text-primary"
                />

              </div>

              <div className="space-y-1">

                <h3 className="font-semibold text-foreground">

                  Based in {personalInfo.location}

                </h3>

                <p className="text-xs text-muted-foreground sm:text-sm">

                  Open to local and remote opportunities worldwide.

                </p>

              </div>

            </div>

            <Globe
              aria-hidden="true"

              className="
                hidden h-7 w-7
                text-primary/60 sm:block
              "
            />

          </div>

          {/* ========================================== */}
          {/* MAIN CONTACT CALL TO ACTION */}
          {/* ========================================== */}

          <div
            className="
              relative mt-8 overflow-hidden
              rounded-2xl border border-primary/20
              bg-primary/[0.035]
              p-6 sm:p-8
            "
          >

            {/* SUBTLE GLOW */}

            <div
              aria-hidden="true"

              className="
                pointer-events-none
                absolute -right-20 -top-20
                h-64 w-64 rounded-full
                bg-primary/10 blur-3xl
              "
            />

            <div
              className="
                relative flex flex-col
                items-start justify-between
                gap-5

                sm:flex-row sm:items-center
              "
            >

              <div className="space-y-2">

                <h3 className="text-xl font-bold tracking-tight">

                  Ready to collaborate?

                </h3>

                <p
                  className="
                    max-w-lg text-sm
                    leading-relaxed
                    text-muted-foreground
                  "
                >

                  Let&apos;s discuss how we can turn
                  your ideas into reliable,
                  impactful software solutions.

                </p>

              </div>

              <Button
                asChild

                size="lg"

                className="
                  group w-full shrink-0
                  gap-2 rounded-lg
                  bg-primary font-semibold
                  text-primary-foreground

                  transition-all duration-300

                  hover:bg-primary/90
                  hover:shadow-lg
                  hover:shadow-primary/20

                  sm:w-auto
                "
              >

                <a href={`mailto:${personalInfo.email}`}>

                  <Mail className="h-4 w-4" />

                  Send me an email

                  <ArrowUpRight
                    className="
                      h-4 w-4
                      transition-transform duration-300

                      motion-safe:group-hover:-translate-y-0.5
                      motion-safe:group-hover:translate-x-0.5
                    "
                  />

                </a>

              </Button>

            </div>

          </div>

        </div>

      </section>

      {/* ========================================== */}
      {/* PROFESSIONAL FOOTER */}
      {/* ========================================== */}

      <footer
        className="
          relative border-t border-border
          bg-background/80
          px-4 py-8 sm:px-6
        "
      >

        <div className="mx-auto max-w-6xl">

          {/* ========================================== */}
          {/* FOOTER TOP */}
          {/* ========================================== */}

          <div
            className="
              flex flex-col
              items-center justify-between
              gap-6

              sm:flex-row
            "
          >

            {/* BRAND */}

            <a
              href="#home"

              aria-label="Minyamir Kelemu — Back to home"

              className="
                group flex items-center gap-3
                rounded-md

                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-primary
              "
            >

              <div
                className="
                  flex h-11 w-11
                  items-center justify-center
                  rounded-xl bg-primary

                  font-bold
                  text-primary-foreground

                  transition-transform duration-300
                  motion-safe:group-hover:scale-105
                "
              >

                MK

              </div>

              <div className="space-y-0.5">

                <p className="font-bold text-foreground">

                  {personalInfo.name}

                </p>

                <p className="text-xs text-muted-foreground">

                  Software Engineer

                </p>

              </div>

            </a>

            {/* SOCIAL LINKS */}

            <div className="flex items-center gap-2">

              {socialLinks.map((social) => {
                const Icon = social.icon

                return (
                  <a
                    key={social.name}

                    href={social.href}

                    target={
                      social.external
                        ? "_blank"
                        : undefined
                    }

                    rel={
                      social.external
                        ? "noopener noreferrer"
                        : undefined
                    }

                    aria-label={social.name}

                    className="
                      flex h-10 w-10
                      items-center justify-center
                      rounded-lg border border-border

                      text-muted-foreground

                      transition-all duration-300

                      hover:border-primary/40
                      hover:bg-primary/10
                      hover:text-primary

                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-primary
                    "
                  >

                    <Icon
                      aria-hidden="true"
                      className="h-4 w-4"
                    />

                  </a>
                )
              })}

              {/* BACK TO TOP */}

              <a
                href="#home"

                aria-label="Back to top"

                className="
                  ml-2 flex h-10 w-10
                  items-center justify-center
                  rounded-lg
                  border border-primary/20
                  bg-primary/5 text-primary

                  transition-all duration-300

                  hover:border-primary/50
                  hover:bg-primary/10

                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-primary
                "
              >

                <ArrowUp
                  aria-hidden="true"
                  className="h-4 w-4"
                />

              </a>

            </div>

          </div>

          {/* FOOTER DIVIDER */}

          <div className="my-6 h-px bg-border" />

          {/* ========================================== */}
          {/* FOOTER BOTTOM */}
          {/* ========================================== */}

          <div
            className="
              flex flex-col
              items-center justify-between
              gap-3 text-center

              sm:flex-row sm:text-left
            "
          >

            <p className="text-xs text-muted-foreground">

              © {new Date().getFullYear()}{" "}
              {personalInfo.name}. All rights reserved.

            </p>

            <div
              className="
                flex items-center gap-2
                text-xs text-muted-foreground
              "
            >

              <Code2 className="h-4 w-4 text-primary" />

              Designed & built by Minyamir.

            </div>

          </div>

        </div>

      </footer>
    </>
  )
}
