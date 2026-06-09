"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

type CursorContextType = {
  hovered: boolean
  setHovered: (v: boolean) => void
}

const CursorContext = createContext<CursorContextType>({
  hovered: false,
  setHovered: () => {},
})

export function useCursor() {
  return useContext(CursorContext)
}

export function CursorProvider({ children }: { children: ReactNode }) {
  const [hovered, setHovered] = useState(false)
  const set = useCallback((v: boolean) => setHovered(v), [])
  return <CursorContext.Provider value={{ hovered, setHovered: set }}>{children}</CursorContext.Provider>
}

/** Spread onto any element to make the custom cursor expand on hover. */
export function useHoverable() {
  const { setHovered } = useCursor()
  return {
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
  }
}
