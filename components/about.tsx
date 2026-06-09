"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { CinematicTextReveal } from "./cinematic-text-reveal"

function RevealBlock({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) {
  return (
    <span className="block overflow-hidden w-full">
      <motion.span
        className="block w-full"
        initial={{ y: "100%" }}
        whileInView={{ y: "0%" }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ type: "spring", stiffness: 200, damping: 20, delay }}
      >
        {children}
      </motion.span>
    </span>
  )
}

const highlights = [
  {
    title: "Production Ready",
    desc: "Shipped 2 full-stack apps to live production (Vercel/Render) with end-to-end software delivery.",
    delay: 0.1,
  },
  {
    title: "UI to Code",
    desc: "Designed 10+ application screens using AI-assisted tools and replicated them in React/TypeScript with high visual fidelity.",
    delay: 0.2,
  },
  {
    title: "Core CS & DSA",
    desc: "Active DSA learner building a systematic foundation in Java and practicing on LeetCode for technical interviews.",
    delay: 0.3,
  },
  {
    title: "Technical Philosophy",
    desc: "Focus on clean engineering, zero-dependency logic, and high-fidelity spatial design.",
    delay: 0.4,
  },
]

export function About() {
  const containerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  // Global Z-Axis Parallax - Increased depth to 0.8
  const scale = useTransform(scrollYProgress, [0, 0.4], [0.8, 1])
  const y = useTransform(scrollYProgress, [0, 0.4], [100, 0])
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1])

  return (
    <section ref={containerRef} id="about" className="relative z-10 mx-auto max-w-7xl px-6 py-32 md:px-10 md:py-48">
      <motion.div style={{ scale, y, opacity }} className="flex flex-col gap-16 md:gap-24">
        
        <motion.div 
          initial={{ x: -150, opacity: 0, filter: 'blur(15px)' }}
          whileInView={{ x: 0, opacity: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ type: "spring", stiffness: 45, damping: 12, mass: 1.2 }}
          className="flex flex-col md:flex-row gap-8 justify-between md:items-end"
        >
          <div className="flex flex-col gap-6 md:w-[80%] lg:w-[70%]">
            <p className="font-mono text-xs uppercase tracking-[0.4em] text-primary">
              <RevealBlock>( 01 ) — Ethos</RevealBlock>
            </p>
            <div className="overflow-hidden w-full">
              <motion.h2 
                initial={{ y: "100%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 45, damping: 12, mass: 1.2 }}
                className="font-heading text-3xl font-medium leading-[1.2] tracking-tight md:text-5xl lg:text-6xl text-white"
              >
                B.Tech CSE @ MIET Meerut (Batch of 2027).
                <br className="hidden md:block" />
                <span className="text-white/50">
                  Production-ready Full-Stack Engineer.
                </span>
              </motion.h2>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={{
            visible: { transition: { staggerChildren: 0.15 } }
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {highlights.map((h) => (
            <motion.div 
              key={h.title}
              variants={{
                hidden: { opacity: 0, y: 100, filter: 'blur(15px)' },
                visible: { opacity: 1, y: 0, filter: 'blur(0px)' }
              }}
              transition={{ type: "spring", stiffness: 45, damping: 12, mass: 1.2 }}
              className="flex flex-col rounded-[2rem] border border-white/5 bg-white/[0.02] p-8 shadow-2xl backdrop-blur-3xl transition-colors duration-500 hover:border-white/10 hover:bg-white/[0.04]"
            >
              <h3 className="mb-4 font-heading text-xl font-semibold text-white">
                <RevealBlock delay={h.delay + 0.2}>{h.title}</RevealBlock>
              </h3>
              <p className="text-sm leading-relaxed text-white/60">
                <RevealBlock delay={h.delay + 0.3}>{h.desc}</RevealBlock>
              </p>
            </motion.div>
          ))}
        </motion.div>

      </motion.div>
    </section>
  )
}
