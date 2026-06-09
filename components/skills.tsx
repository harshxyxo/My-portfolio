"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, useVelocity, useSpring } from "framer-motion"
import { Server, Code2, Globe } from "lucide-react"
import { CinematicTextReveal } from "./cinematic-text-reveal"

const categories = [
  {
    title: "Languages",
    icon: Code2,
    items: ["Java", "JavaScript", "TypeScript", "Python"],
    accent: "from-primary/15",
    speed: 150,
    position: "md:left-10 md:top-10",
    initial: { opacity: 0, x: -150, filter: 'blur(15px)' },
    animate: { opacity: 1, x: 0, filter: 'blur(0px)' }
  },
  {
    title: "Frontend",
    icon: Globe,
    items: ["React.js", "HTML5", "CSS3", "Tailwind CSS"],
    accent: "from-neon-red/15",
    speed: -50,
    position: "md:right-10 md:top-24",
    initial: { opacity: 0, x: 150, filter: 'blur(15px)' },
    animate: { opacity: 1, x: 0, filter: 'blur(0px)' }
  },
  {
    title: "Backend & DB",
    icon: Server,
    items: ["Node.js", "Express.js", "FastAPI", "MongoDB Atlas"],
    accent: "from-neon-orange/15",
    speed: 100,
    position: "md:left-1/2 md:-translate-x-1/2 md:top-[380px]",
    initial: { opacity: 0, y: 150, filter: 'blur(15px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)' }
  },
]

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

function FloatingCard({ category, scrollYProgress }: { category: typeof categories[0], scrollYProgress: any }) {
  const yOffset = useTransform(scrollYProgress, [0, 1], [category.speed, -category.speed])

  return (
    <motion.div
      initial={category.initial}
      whileInView={category.animate}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: "spring", stiffness: 45, damping: 12, mass: 1.2 }}
      className={`w-full max-w-sm mb-10 md:mb-0 md:absolute ${category.position}`}
    >
      <motion.div
        style={{ y: yOffset }}
        className="relative flex flex-col rounded-3xl border border-white/5 bg-white/[0.02] p-8 shadow-2xl backdrop-blur-3xl transition-colors duration-500 hover:border-white/20 hover:bg-white/[0.04]"
      >
        <div className={`pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br ${category.accent} to-[rgba(0,0,0,0)] opacity-20`} />
        
        <div className="relative flex items-center gap-3 mb-8">
          <category.icon className="size-8 text-primary" />
          <h3 className="font-heading text-2xl font-semibold tracking-tight text-white">{category.title}</h3>
        </div>
        
        <div className="relative flex flex-wrap gap-3">
          {category.items.map((item) => (
            <div key={item} className="rounded-xl border border-white/10 bg-white/[0.02] px-5 py-2.5 backdrop-blur-md shadow-lg transition-colors hover:bg-white/[0.05]">
              <span className="text-sm font-medium text-white/90">{item}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}

export function Skills() {
  const containerRef = useRef<HTMLElement>(null)
  const { scrollYProgress, scrollY } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  // Global Z-Axis Parallax - Deep 0.8 scale
  const scale = useTransform(scrollYProgress, [0, 0.4], [0.8, 1])
  const globalY = useTransform(scrollYProgress, [0, 0.4], [100, 0])
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1])

  // Scroll Velocity Skew
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 })
  const skew = useTransform(smoothVelocity, [-1000, 1000], [-5, 5])

  return (
    <section id="skills" ref={containerRef} className="relative z-10 mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-40 bg-[#020202]">
      <motion.div style={{ scale, y: globalY, opacity }} className="relative flex flex-col w-full">
        
        {/* Fixed Header Container (not overlapped by absolute cards) */}
        <div className="text-center mb-16 w-full z-20">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.4em] text-primary">
            <RevealBlock>( 02 ) — The Arsenal</RevealBlock>
          </p>
          <h2 className="font-heading text-4xl font-medium tracking-tight text-balance md:text-5xl lg:text-7xl text-white">
            <CinematicTextReveal text="Tools of the trade." />
          </h2>
        </div>

        {/* Dedicated relative container for floating absolute cards */}
        <motion.div style={{ skewY: skew }} className="relative z-10 flex flex-col items-center md:block md:h-[700px] w-full">
          {categories.map((cat) => (
            <FloatingCard key={cat.title} category={cat} scrollYProgress={scrollYProgress} />
          ))}
        </motion.div>
        
      </motion.div>
    </section>
  )
}
