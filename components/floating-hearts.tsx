"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Image from "next/image"

interface Heart {
  id: number
  x: number
  size: number
  duration: number
  delay: number
  opacity: number
  driftX: number
  rotate: number
  hasPhoto: boolean
}

export function FloatingHearts() {
  const [hearts, setHearts] = useState<Heart[]>([])
  const [windowHeight, setWindowHeight] = useState(900)

  useEffect(() => {
    setWindowHeight(window.innerHeight)
    setHearts(
      Array.from({ length: 12 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        size: 8 + Math.random() * 14,
        duration: 8 + Math.random() * 8,
        delay: Math.random() * 6,
        opacity: 0.08 + Math.random() * 0.12,
        driftX: (Math.random() - 0.5) * 80,
        rotate: (Math.random() - 0.5) * 40,
        hasPhoto: i < 4, // First 4 hearts will have photos
      }))
    )

    const handleResize = () => setWindowHeight(window.innerHeight)
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  if (hearts.length === 0) return null

  // Photo paths - add your photos to public/photos/ folder
  const photos = [
    "/photos/photo1.jpg",
    "/photos/photo2.jpg",
    "/photos/photo3.jpg",
    "/photos/photo4.jpg",
  ]

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {hearts.map((heart, index) => (
        <motion.div
          key={heart.id}
          className="absolute"
          style={{
            left: `${heart.x}%`,
            bottom: -30,
            opacity: heart.hasPhoto ? 0.85 : heart.opacity,
          }}
          animate={{
            y: [0, -(windowHeight + 100)],
            x: [0, heart.driftX],
            rotate: [0, heart.rotate],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {heart.hasPhoto ? (
            // Heart with photo
            <div
              className="relative"
              style={{
                width: heart.size * 3,
                height: heart.size * 3,
              }}
            >
              {/* Heart-shaped mask container */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{
                  clipPath: "path('M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z')",
                  transform: "scale(1.5)",
                }}
              >
                <Image
                  src={photos[index]}
                  alt=""
                  fill
                  className="object-cover"
                  style={{
                    filter: "brightness(1.1) contrast(1.05)",
                  }}
                />
              </div>
              {/* Heart border */}
              <svg
                width={heart.size * 3}
                height={heart.size * 3}
                viewBox="0 0 24 24"
                fill="none"
                stroke="hsl(345, 60%, 70%)"
                strokeWidth="1.5"
                className="absolute inset-0"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
          ) : (
            // Regular heart without photo
            <svg
              width={heart.size}
              height={heart.size}
              viewBox="0 0 24 24"
              fill="hsl(345, 50%, 65%)"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          )}
        </motion.div>
      ))}
    </div>
  )
}
