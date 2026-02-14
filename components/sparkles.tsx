"use client"

import { useEffect, useRef, useCallback } from "react"

interface Particle {
  x: number
  y: number
  size: number
  speedX: number
  speedY: number
  opacity: number
  fadeSpeed: number
  hue: number
}

export function Sparkles({ intensity = 1 }: { intensity?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const animationRef = useRef<number>(0)

  const createParticle = useCallback(
    (canvas: HTMLCanvasElement): Particle => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 3 + 0.5,
      speedX: (Math.random() - 0.5) * 0.5,
      speedY: (Math.random() - 0.5) * 0.5 - 0.3,
      opacity: Math.random() * 0.8 + 0.2,
      fadeSpeed: Math.random() * 0.008 + 0.003,
      hue: Math.random() > 0.5 ? 345 + Math.random() * 20 : 30 + Math.random() * 15,
    }),
    []
  )

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener("resize", resize)

    const count = Math.floor(60 * intensity)
    particlesRef.current = Array.from({ length: count }, () =>
      createParticle(canvas)
    )

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particlesRef.current.forEach((p) => {
        p.x += p.speedX
        p.y += p.speedY
        p.opacity -= p.fadeSpeed

        if (p.opacity <= 0) {
          Object.assign(p, createParticle(canvas))
          p.opacity = Math.random() * 0.5 + 0.5
        }

        ctx.save()
        ctx.globalAlpha = p.opacity
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        const saturation = p.hue > 100 ? "60%" : "70%"
        const lightness = p.hue > 100 ? "75%" : "70%"
        ctx.fillStyle = `hsl(${p.hue}, ${saturation}, ${lightness})`
        ctx.shadowBlur = 12
        ctx.shadowColor = `hsl(${p.hue}, 80%, 70%)`
        ctx.fill()
        ctx.restore()
      })

      animationRef.current = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener("resize", resize)
      cancelAnimationFrame(animationRef.current)
    }
  }, [intensity, createParticle])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 10 }}
      aria-hidden="true"
    />
  )
}
