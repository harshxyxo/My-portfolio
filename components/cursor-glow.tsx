"use client"

import { useEffect } from "react"
import { motion, useMotionValue, useSpring, useMotionTemplate } from "framer-motion"

export function CursorGlow() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { damping: 50, stiffness: 90, mass: 1.2 })
  const sy = useSpring(y, { damping: 50, stiffness: 90, mass: 1.2 })

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    window.addEventListener("mousemove", move)
    return () => window.removeEventListener("mousemove", move)
  }, [x, y])

  const background = useMotionTemplate`radial-gradient(550px circle at ${sx}px ${sy}px, color-mix(in oklch, var(--neon-red) 22%, transparent), transparent 60%)`

  return <motion.div aria-hidden className="pointer-events-none fixed inset-0 z-0 hidden md:block" style={{ background }} />
}
