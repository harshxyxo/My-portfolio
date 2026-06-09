"use client"

import { motion } from "framer-motion"
import { useHoverable } from "./cursor-provider"

const links = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Arsenal", href: "#skills" },
  { label: "Contact", href: "#contact" },
]

export function Navbar() {
  const hover = useHoverable()
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", damping: 22, stiffness: 120, delay: 0.2 }}
      className="fixed inset-x-0 top-0 z-50 mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10"
    >
      <a
        href="#"
        {...hover}
        className="font-heading text-xl font-bold tracking-tight text-foreground"
      >
        HARSH<span className="text-primary">.</span>
      </a>

      <nav className="glass hidden items-center gap-1 rounded-full border border-border px-2 py-1.5 md:flex">
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            {...hover}
            className="rounded-full px-4 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            {l.label}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-4">
        <a href="/resume.pdf" download className="hidden text-xs text-muted-foreground transition-colors hover:text-foreground md:block">
          CV ↓
        </a>
        <a
          href="#contact"
          {...hover}
          className="rounded-full border border-primary/40 bg-primary/10 px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          Let&apos;s talk
        </a>
      </div>
    </motion.header>
  )
}
