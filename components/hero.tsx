// Test commit for CodeRabbit
"use client"

import { MagneticButton } from "./magnetic-button"
import Spline from '@splinetool/react-spline'
import { motion } from "framer-motion"

export function Hero() {
  return (
    <section className="relative w-full h-screen bg-[#020202] overflow-hidden bg-[radial-gradient(circle_at_center,_rgba(220,38,38,0.15)_0%,_#020202_60%)]">
      {/* 3D Canvas (Background) */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }} 
        transition={{ delay: 0.5, duration: 2 }} 
        className="absolute inset-0 z-0 w-full h-full pointer-events-auto"
      >
        <Spline scene="https://prod.spline.design/7zxRIsGS-UwoTlko/scene.splinecode" />
      </motion.div>

      {/* HTML Overlay */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none px-6 text-center">
        <motion.h1 
          initial={{ opacity: 0, scale: 1.1, filter: 'blur(20px)' }} 
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="font-heading text-7xl font-bold leading-[0.8] tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white/20 to-white/5 md:text-[10rem] drop-shadow-[0_0_30px_rgba(220,38,38,0.3)]"
        >
          HARSH
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1.5 }}
          className="mt-8 max-w-xl text-pretty text-base text-white/60 md:text-lg drop-shadow-md"
        >
          21-year-old Full-Stack Developer and 3rd Year CSE undergrad at MIET, Meerut. Crafting fast, immersive digital products.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 1, type: "spring", stiffness: 50 }}
          className="mt-12 pointer-events-auto"
        >
          <MagneticButton
            href="#contact"
            className="group relative flex size-28 items-center justify-center rounded-full border border-white/10 bg-white/[0.02] backdrop-blur-xl transition-all duration-500 hover:border-white/20"
          >
            <div className="absolute inset-1 -z-10 animate-[spin_8s_linear_infinite] rounded-full blur-md" style={{
              background: 'conic-gradient(from 0deg, rgba(0,0,0,0) 0%, rgba(220,38,38,0.4) 25%, rgba(0,0,0,0) 50%, rgba(220,38,38,0.4) 75%, rgba(0,0,0,0) 100%)'
            }} />
            <span className="text-center text-xs font-medium tracking-wide text-white/80 transition-colors group-hover:text-white">Let&apos;s<br/>Connect</span>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  )
}
