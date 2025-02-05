"use client"

import { useEffect, useRef, useState, useCallback } from "react"

interface Particle {
  x: number
  y: number
  size: number
  speedX: number
  speedY: number
}

interface FloatingElement {
  x: number
  y: number
  size: number
  speedX: number
  speedY: number
  rotation: number
  rotationSpeed: number
}

export default function EnhancedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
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
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return

    let animationFrameId: number
    let particles: Particle[] = []
    let floatingElements: FloatingElement[] = []

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const createParticles = () => {
      particles = []
      const particleCount = Math.floor((canvas.width * canvas.height) / 10000)
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2 + 1,
          speedX: Math.random() * 0.5 - 0.25,
          speedY: Math.random() * 0.5 - 0.25,
        })
      }
    }

    const createFloatingElements = () => {
      floatingElements = []
      const elementCount = Math.floor((canvas.width * canvas.height) / 50000)
      for (let i = 0; i < elementCount; i++) {
        floatingElements.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 20 + 10,
          speedX: Math.random() * 0.5 - 0.25,
          speedY: Math.random() * 0.5 - 0.25,
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.02,
        })
      }
    }

    const drawParticles = () => {
      ctx.fillStyle = "rgba(147, 51, 234, 0.5)"
      particles.forEach((particle) => {
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fill()

        particle.x += particle.speedX
        particle.y += particle.speedY

        if (particle.x < 0 || particle.x > canvas.width) particle.speedX *= -1
        if (particle.y < 0 || particle.y > canvas.height) particle.speedY *= -1
      })
    }

    const drawFloatingElements = () => {
      ctx.fillStyle = "rgba(139, 92, 246, 0.3)"
      floatingElements.forEach((element) => {
        ctx.save()
        ctx.translate(element.x, element.y)
        ctx.rotate(element.rotation)
        ctx.fillRect(-element.size / 2, -element.size / 2, element.size, element.size)
        ctx.restore()

        element.x += element.speedX
        element.y += element.speedY
        element.rotation += element.rotationSpeed

        if (element.x < 0 || element.x > canvas.width) element.speedX *= -1
        if (element.y < 0 || element.y > canvas.height) element.speedY *= -1
      })
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      drawParticles()
      drawFloatingElements()
      animationFrameId = requestAnimationFrame(animate)
    }

    resizeCanvas()
    createParticles()
    createFloatingElements()
    animate()

    window.addEventListener("resize", () => {
      resizeCanvas()
      createParticles()
      createFloatingElements()
    })

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener("resize", resizeCanvas)
    }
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
      <canvas ref={canvasRef} className="absolute inset-0" />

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

