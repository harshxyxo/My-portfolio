"use client"

import { useRef, MouseEvent, useState } from "react"
import Image from "next/image"
import { motion, useMotionValue, useSpring, useTransform, useScroll, useMotionTemplate, useVelocity } from "framer-motion"
import { ArrowUpRight, BarChart3, Lock, Radio, Database, Zap, Brain } from "lucide-react"
import { CinematicTextReveal } from "./cinematic-text-reveal"

const projects = [
  {
    id: "paisatrack",
    title: "PaisaTrack",
    tagline: "Smart Expense Tracker",
    description: "Full-stack personal finance app targeting Indian college students. Features Proprietary Guilt Score Algorithm, 21-Day No-Spend Challenge, and UPI Deep-link Integration.",
    features: [{ icon: BarChart3, label: "Guilt Score Algorithm" }, { icon: Lock, label: "Secure Authentication" }, { icon: Zap, label: "Split Bills UPI" }],
    tech: ["React", "TypeScript", "Node.js", "MongoDB"],
    link: "https://paisa-track-zeta.vercel.app",
    image: "/paisatrack.png",
    status: "Live Project",
    spanClass: "col-span-1 md:col-span-8", // Large, left
    marginTop: "mt-0",
  },
  {
    id: "groovra",
    title: "Groovra",
    tagline: "Music Streaming Website",
    description: "Browser-based music player built with Native HTML5 Audio API (Zero Libraries). Features Dynamic DOM Rendering and pure CSS Flexbox UI.",
    features: [{ icon: Radio, label: "Native Audio API" }, { icon: BarChart3, label: "Dynamic Playlists" }],
    tech: ["HTML5", "CSS3", "Vanilla JS"],
    link: "https://music-app-web-fawn.vercel.app",
    image: "/groovra.png",
    status: "Live Project",
    spanClass: "col-span-1 md:col-span-5 md:col-start-8", // Medium, right overlapping
    marginTop: "md:-mt-48 -ml-0 md:-ml-12 z-20", 
  },
  {
    id: "cardiosense",
    title: "CardioSense AI",
    tagline: "Cardiac Toxicity Predictor",
    description: "B.Tech final-year ML system predicting drug-induced cardiac toxicity using Transformer-based Deep Learning. Features SMOTE for class imbalance and atom-level attention heatmaps.",
    features: [{ icon: Brain, label: "Transformer Model" }, { icon: Database, label: "SMOTE Balancing" }],
    tech: ["Python", "FastAPI", "React"],
    link: "#",
    image: "/cardiosense.png",
    status: "In Progress",
    spanClass: "col-span-1 md:col-span-10 md:col-start-2", // Wide, centered
    marginTop: "mt-12 md:mt-16 z-10", 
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

function ProjectCard({ project, scrollYProgress, index }: { project: typeof projects[0]; scrollYProgress: any, index: number }) {
  const ref = useRef<HTMLAnchorElement>(null)
  
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, (index + 1) * -40])

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  
  const mouseX = useMotionValue(50)
  const mouseY = useMotionValue(50)

  const mouseXSpring = useSpring(x, { stiffness: 400, damping: 30 })
  const mouseYSpring = useSpring(y, { stiffness: 400, damping: 30 })

  // Intense tilt mappings
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["25deg", "-25deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-25deg", "25deg"])
  
  const glareBackground = useMotionTemplate`radial-gradient(circle at ${mouseX}% ${mouseY}%, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 60%)`
  
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    
    const clientX = e.clientX - rect.left
    const clientY = e.clientY - rect.top
    
    x.set(clientX / width - 0.5)
    y.set(clientY / height - 0.5)
    
    mouseX.set((clientX / width) * 100)
    mouseY.set((clientY / height) * 100)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
    setIsHovered(false)
  }

  return (
    <motion.a
      ref={ref}
      href={project.link}
      target={project.link !== "#" ? "_blank" : undefined}
      rel={project.link !== "#" ? "noopener noreferrer" : undefined}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.03 }}
      variants={{
        hidden: { opacity: 0, y: 100, filter: 'blur(15px)' },
        visible: { opacity: 1, y: 0, filter: 'blur(0px)' }
      }}
      transition={{ type: "spring", stiffness: 45, damping: 12, mass: 1.2 }}
      style={{
        rotateX,
        rotateY,
        y: yParallax,
        transformStyle: "preserve-3d",
      }}
      className={`group relative flex flex-col overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.02] shadow-2xl backdrop-blur-3xl transition-colors duration-500 hover:border-white/20 hover:bg-white/[0.04] hover:shadow-[0_0_50px_rgba(220,38,38,0.15)] [perspective:1000px] cursor-none ${project.spanClass} ${project.marginTop}`}
    >
      {isHovered && (
        <motion.div 
          className="pointer-events-none absolute inset-0 z-50 rounded-[2.5rem] mix-blend-overlay transition-opacity duration-300"
          style={{ background: glareBackground }}
        />
      )}

      <div className="relative h-64 overflow-hidden md:h-80 lg:h-96" style={{ transform: "translateZ(30px)" }}>
        <motion.div className="absolute inset-0">
          <Image src={project.image} alt={project.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#020202] via-[#020202]/50 to-[rgba(0,0,0,0)]" />
      </div>

      <div className="flex flex-col flex-1 justify-between gap-6 p-8 md:p-10" style={{ transform: "translateZ(60px)" }}>
        <div className="flex items-start justify-between gap-4">
          <span className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white/90 backdrop-blur-md">
            {project.link === "#" ? "🔬 In Progress" : project.status}
          </span>
          {project.link !== "#" && (
            <span className="flex size-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-all duration-300 group-hover:bg-primary group-hover:border-primary">
              <ArrowUpRight className="size-4" />
            </span>
          )}
        </div>

        <div>
          <div className="mb-2">
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
              <RevealBlock>{project.tagline}</RevealBlock>
            </span>
          </div>
          <h3 className="font-heading text-3xl font-semibold tracking-tight md:text-5xl text-white">
            <RevealBlock delay={0.1}>{project.title}</RevealBlock>
          </h3>
          <p className="mt-4 max-w-sm text-pretty text-base leading-relaxed text-white/60">
            <RevealBlock delay={0.2}>{project.description}</RevealBlock>
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {project.tech.map((t, i) => (
              <span key={t} className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 text-xs text-white/50">
                <RevealBlock delay={0.3 + (i * 0.05)}>{t}</RevealBlock>
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.a>
  )
}

export function Projects() {
  const containerRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  // Deep scale out of void 0.8 to 1
  const scale = useTransform(scrollYProgress, [0, 0.4], [0.8, 1])
  const globalY = useTransform(scrollYProgress, [0, 0.4], [100, 0])
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1])

  // Scroll Velocity Skew (Dora/Framer Effect)
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 })
  const skew = useTransform(smoothVelocity, [-1000, 1000], [-5, 5])

  return (
    <section id="work" ref={containerRef} className="relative z-10 mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-40">
      <motion.div style={{ scale, y: globalY, opacity }} className="relative w-full">
        <motion.div
          initial={{ x: -150, opacity: 0, filter: 'blur(15px)' }}
          whileInView={{ x: 0, opacity: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ type: "spring", stiffness: 45, damping: 12, mass: 1.2 }}
        >
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.4em] text-primary">
            <RevealBlock>( 03 ) — Featured Missions</RevealBlock>
          </p>
          <h2 className="mb-24 font-heading text-4xl font-medium tracking-tight text-balance md:text-6xl lg:text-7xl">
            <CinematicTextReveal text="Live work, in the wild." />
          </h2>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          variants={{
            visible: { transition: { staggerChildren: 0.15 } }
          }}
          style={{ skewY: skew }}
          className="grid grid-cols-1 md:grid-cols-12 gap-8 w-full relative"
        >
          {projects.map((proj, idx) => (
            <ProjectCard key={proj.id} project={proj} scrollYProgress={scrollYProgress} index={idx} />
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
