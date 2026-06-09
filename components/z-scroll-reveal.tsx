"use client"

import { motion } from "framer-motion"
import { ReactNode } from "react"

export function ZScrollReveal({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, z: -500 }}
      whileInView={{ opacity: 1, scale: 1, z: 0 }}
      viewport={{ once: false, margin: "-10%" }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformStyle: "preserve-3d" }}
      className="w-full relative z-10"
    >
      {children}
    </motion.div>
  )
}
