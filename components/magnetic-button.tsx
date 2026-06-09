"use client"

import { useRef, useState, type ReactNode } from "react"
import { motion } from "framer-motion"
import { useHoverable } from "./cursor-provider"

export function MagneticButton({
  children,
  href,
  className = "",
  strength = 0.4,
}: {
  children: ReactNode
  href: string
  className?: string
  strength?: number
}) {
  const ref = useRef<HTMLAnchorElement>(null)
  const hover = useHoverable()
  const [pos, setPos] = useState({ x: 0, y: 0 })

  function handleMove(e: React.MouseEvent<HTMLDivElement, MouseEvent>) {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - (rect.left + rect.width / 2)
    const y = e.clientY - (rect.top + rect.height / 2)
    setPos({ x: x * strength, y: y * strength })
  }

  function handleLeave(e: React.MouseEvent<HTMLDivElement, MouseEvent>) {
    setPos({ x: 0, y: 0 })
    hover.onMouseLeave()
  }

  return (
    <div
      onMouseMove={handleMove}
      onMouseEnter={hover.onMouseEnter}
      onMouseLeave={handleLeave}
      className="p-8 -m-8" // Invisible wrapper for larger detection area
    >
      <motion.a
        ref={ref}
        href={href}
        animate={{ x: pos.x, y: pos.y }}
        transition={{ type: "spring", damping: 15, stiffness: 150, mass: 0.1 }}
        className={className}
      >
        {children}
      </motion.a>
    </div>
  )
}
