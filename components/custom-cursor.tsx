"use client"

import { useEffect, useState } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"
import { useCursor } from "./cursor-provider"

export function CustomCursor() {
  const { hovered } = useCursor()
  const [visible, setVisible] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)

  const springConfig = { damping: 28, stiffness: 350, mass: 0.5 }
  const sx = useSpring(x, springConfig)
  const sy = useSpring(y, springConfig)

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
    }
    window.addEventListener("mousemove", move)
    return () => window.removeEventListener("mousemove", move)
  }, [x, y])

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden md:block"
      style={{ x: sx, y: sy }}
      animate={{ opacity: visible ? 1 : 0 }}
    >
      <motion.div
        className="-translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/70 bg-primary/10 backdrop-invert-0"
        animate={{
          width: hovered ? 56 : 18,
          height: hovered ? 56 : 18,
          backgroundColor: hovered ? "color-mix(in oklch, var(--primary) 18%, rgba(0, 0, 0, 0))" : "rgba(0, 0, 0, 0)",
        }}
        transition={{ type: "spring", damping: 20, stiffness: 300 }}
      />
      <motion.div
        className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary"
        animate={{ width: hovered ? 6 : 4, height: hovered ? 6 : 4 }}
      />
    </motion.div>
  )
}
