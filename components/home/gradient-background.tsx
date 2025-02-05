"use client"

import { useEffect, useState, useCallback } from "react"

export default function GradientBackground() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [touches, setTouches] = useState<{ x: number; y: number; id: number }[]>([])

  const handleInteraction = useCallback((clientX: number, clientY: number, id: number) => {
    const x = (clientX / window.innerWidth) * 20
    const y = (clientY / window.innerHeight) * 20
    setMousePosition({ x, y })
    setTouches((prev) => [...prev, { x: clientX, y: clientY, id }])
    setTimeout(() => {
      setTouches((prev) => prev.filter((touch) => touch.id !== id))
    }, 2000)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      handleInteraction(e.clientX, e.clientY, Date.now())
    }

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0]
      if (touch) {
        handleInteraction(touch.clientX, touch.clientY, touch.identifier)
      }
    }

    window.addEventListener("mousemove", handleMouseMove)
    window.addEventListener("touchmove", handleTouchMove)
    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("touchmove", handleTouchMove)
    }
  }, [handleInteraction])

  return (
    <div className="fixed inset-0 -z-10 bg-[#0A0B0D] overflow-hidden">
      {/* Main gradient background */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-violet-950/50 via-slate-900 to-purple-950/50"
        style={{
          transform: `translate(${mousePosition.x}px, ${mousePosition.y}px) scale(1.1)`,
          transition: "transform 0.2s ease-out",
        }}
      />

      {/* Animated gradient overlays */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-950/30 via-transparent to-purple-950/30 animate-gradient-slow" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-900/10 to-transparent animate-gradient-medium" />
      </div>

      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-orb-1" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl animate-orb-2" />

      {/* Dot pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgb(167, 139, 250) 1px, transparent 0)`,
          backgroundSize: "24px 24px",
        }}
      />

      {/* Wave animations */}
      {touches.map((touch) => (
        <div
          key={touch.id}
          className="absolute w-[300px] h-[300px] -ml-[150px] -mt-[150px] rounded-full bg-violet-500/10 animate-wave"
          style={{
            left: touch.x,
            top: touch.y,
          }}
        />
      ))}
    </div>
  )
}

