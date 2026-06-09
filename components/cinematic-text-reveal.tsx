"use client"

import { motion } from "framer-motion"

export function CinematicTextReveal({
  text,
  className = "",
  delay = 0,
}: {
  text: string
  className?: string
  delay?: number
}) {
  const words = text.split(" ")

  return (
    <motion.span
      className={`inline-block ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10%" }}
      variants={{
        visible: {
          transition: { staggerChildren: 0.05, delayChildren: delay },
        },
        hidden: {},
      }}
      aria-label={text}
    >
      {words.map((word, wi) => (
        <span key={wi} className="inline-flex overflow-hidden pb-1" aria-hidden>
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "110%", rotateZ: 5 },
              visible: {
                y: 0,
                rotateZ: 0,
                transition: { type: "spring", stiffness: 200, damping: 20 },
              },
            }}
          >
            {word}
          </motion.span>
          {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </motion.span>
  )
}
