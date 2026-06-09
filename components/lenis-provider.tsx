"use client"

import { ReactLenis } from "@studio-freight/react-lenis"
import React from "react"

interface LenisProviderProps {
  children: React.ReactNode
}

export function LenisProvider({ children }: LenisProviderProps) {

  return (
    <ReactLenis root options={{ lerp: 0.05, duration: 1.5, smoothWheel: true, wheelMultiplier: 1, touchMultiplier: 2 }}>
      {children as any}
    </ReactLenis>
  )
}
