"use client"

import { useEffect, useRef } from "react"
import { motion, useAnimate } from "framer-motion"

export function BackgroundAnimationV2() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [scope, animate] = useAnimate()

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const createParticle = () => {
      const particle = document.createElement("div")
      particle.className = "absolute rounded-full"

      const size = Math.random() * 4 + 2 // Increased size range
      particle.style.width = `${size}px`
      particle.style.height = `${size}px`

      const startX = Math.random() * window.innerWidth
      const startY = Math.random() * window.innerHeight
      particle.style.left = `${startX}px`
      particle.style.top = `${startY}px`

      // Random color between purple and orange
      const hue = Math.random() * 60 + 270 // 270-330 for purple to orange
      const saturation = Math.random() * 20 + 80 // 80-100%
      const lightness = Math.random() * 20 + 60 // 60-80%
      particle.style.backgroundColor = `hsl(${hue}, ${saturation}%, ${lightness}%)`
      particle.style.boxShadow = `0 0 ${size * 2}px hsl(${hue}, ${saturation}%, ${lightness}%)`

      container.appendChild(particle)

      const duration = Math.random() * 5 + 3 // Increased duration
      const endX = startX + (Math.random() - 0.5) * 300 // Increased movement range
      const endY = startY + (Math.random() - 0.5) * 300

      animate(
        particle,
        { x: endX - startX, y: endY - startY, opacity: [1, 0] },
        { duration: duration, ease: "easeOut" },
      ).then(() => {
        container.removeChild(particle)
        createParticle()
      })
    }

    for (let i = 0; i < 75; i++) {
      // Increased number of particles
      createParticle()
    }
  }, [animate])

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none z-0">
      <motion.div ref={scope} />
    </div>
  )
}

