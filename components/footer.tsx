"use client"

import { useRef, MouseEvent } from "react"
import { motion, useMotionValue, useSpring, useTransform, useScroll } from "framer-motion"
import { Mail, Terminal, FileText } from "lucide-react"

const GithubIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"></path>
    <path d="M11 21c-3.14 0-5.14-2-6-3"></path>
  </svg>
)

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
)

const links = [
  { label: "GitHub", href: "https://github.com/harshxyxo", icon: GithubIcon },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/harsh-sharma-3428a430b", icon: LinkedinIcon },
  { label: "Email", href: "mailto:harshsharmarohta@gmail.com", icon: Mail },
  { label: "Resume", href: "/resume.pdf", icon: FileText, download: "Harsh_Sharma_Resume.pdf" },
]

export function Footer() {
  const containerRef = useRef<HTMLDivElement>(null)
  const terminalRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  // Global Z-Axis Parallax
  const globalScale = useTransform(scrollYProgress, [0, 0.4], [0.85, 1])
  const globalY = useTransform(scrollYProgress, [0, 0.4], [100, 0])
  const globalOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1])

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 })
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 })

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"])

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!terminalRef.current) return
    const rect = terminalRef.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <section id="contact" ref={containerRef} className="relative z-10 w-full overflow-hidden bg-[#020202]">
      <motion.div style={{ scale: globalScale, y: globalY, opacity: globalOpacity }} className="mx-auto max-w-6xl px-6 py-28 md:px-10 md:py-40 flex flex-col items-center">
        
        <div className="[perspective:2000px] w-full">
          <motion.div
            ref={terminalRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }}
            className="group relative w-full overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.02] shadow-2xl backdrop-blur-3xl"
          >
            {/* Terminal Header */}
            <div className="flex items-center gap-2 border-b border-white/5 bg-white/[0.01] px-6 py-4" style={{ transform: "translateZ(20px)" }}>
              <div className="flex gap-2">
                <div className="size-3 rounded-full bg-red-500/80" />
                <div className="size-3 rounded-full bg-yellow-500/80" />
                <div className="size-3 rounded-full bg-green-500/80" />
              </div>
              <div className="ml-4 flex items-center gap-2 text-xs font-mono text-white/40">
                <Terminal className="size-3" />
                <span>harsh-sharma-contact.exe</span>
              </div>
            </div>

            {/* Terminal Body */}
            <div className="flex flex-col items-center justify-center p-12 md:p-24 text-center" style={{ transform: "translateZ(60px)" }}>
              {/* Sliding Heading */}
              <div className="overflow-hidden mb-6">
                <motion.h2 
                  initial={{ y: "100%" }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 60, damping: 15 }}
                  className="font-heading text-4xl md:text-6xl lg:text-8xl font-semibold tracking-tighter text-white"
                >
                  Let&apos;s build something <span className="text-primary italic">great.</span>
                </motion.h2>
              </div>

              <p className="text-white/50 text-lg md:text-2xl max-w-2xl mb-16">
                Open for internships, freelance & collaborative coding missions.
              </p>

              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={{
                  visible: { transition: { staggerChildren: 0.15 } }
                }}
                className="flex flex-wrap gap-6 w-full justify-center"
              >
                {links.map((s) => (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target={s.label !== "Email" && !s.download ? "_blank" : undefined}
                    rel={s.label !== "Email" && !s.download ? "noreferrer" : undefined}
                    download={s.download}
                    whileHover={{ scale: 1.03 }}
                    variants={{
                      hidden: { y: 60, opacity: 0, rotateX: -20, filter: 'blur(15px)' },
                      visible: { y: 0, opacity: 1, rotateX: 0, filter: 'blur(0px)' }
                    }}
                    transition={{ type: "spring", stiffness: 45, damping: 12, mass: 1.2 }}
                    className="group/btn relative flex items-center gap-4 rounded-full border border-white/10 bg-white/5 px-8 py-4 backdrop-blur-md transition-all duration-300 hover:border-primary/50 hover:bg-white/10 hover:shadow-[0_0_30px_rgba(220,38,38,0.2)] cursor-none overflow-hidden"
                    style={{ z: 40, transformStyle: "preserve-3d" }}
                  >
                    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 opacity-0 transition-opacity duration-300 group-hover/btn:opacity-100" />
                    <s.icon className="size-5 text-primary" />
                    <span className="text-white/90 font-mono tracking-wide text-sm md:text-base">{s.label}</span>
                  </motion.a>
                ))}
              </motion.div>
            </div>
            
            {/* Ambient Glow */}
            <div className="pointer-events-none absolute inset-0 rounded-[2.5rem] bg-primary/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 blur-[100px]" />
          </motion.div>
        </div>

      </motion.div>

      <footer className="relative z-10 w-full border-t border-white/10 bg-transparent mt-20">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-8 py-10 md:flex-row md:px-12">
          <div className="flex flex-col items-center md:items-start">
            <h2 className="font-heading text-xl font-semibold tracking-tight text-white">
              Harsh Sharma
            </h2>
            <p className="mt-1 text-xs text-white/40">
              © {new Date().getFullYear()} All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </section>
  )
}
