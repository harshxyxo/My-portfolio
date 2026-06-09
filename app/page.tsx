import { CursorProvider } from "@/components/cursor-provider"
import { CustomCursor } from "@/components/custom-cursor"
import { CursorGlow } from "@/components/cursor-glow"
import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Skills } from "@/components/skills"
import { Projects } from "@/components/projects"
import { Footer } from "@/components/footer"
import { ZScrollReveal } from "@/components/z-scroll-reveal"

export default function Page() {
  return (
    <CursorProvider>
      <div className="grain-overlay" aria-hidden />
      <CursorGlow />
      <CustomCursor />
      <Navbar />
      <main className="relative perspective-[2000px] [transform-style:preserve-3d]">
        <Hero />
        <ZScrollReveal><About /></ZScrollReveal>
        <ZScrollReveal><Skills /></ZScrollReveal>
        <ZScrollReveal><Projects /></ZScrollReveal>
        <ZScrollReveal><Footer /></ZScrollReveal>
      </main>
    </CursorProvider>
  )
}
