"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface EnvelopeProps {
  onOpened: () => void
}

export function Envelope({ onOpened }: EnvelopeProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isGone, setIsGone] = useState(false)

  const handleClick = () => {
    if (isOpen) return
    setIsOpen(true)
    setTimeout(() => {
      setIsGone(true)
      onOpened()
    }, 1600)
  }

  return (
    <AnimatePresence>
      {!isGone && (
        <motion.div
          className="flex items-center justify-center cursor-pointer px-4"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0, y: -40 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          onClick={handleClick}
          role="button"
          tabIndex={0}
          aria-label="Click to open the Valentine envelope"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") handleClick()
          }}
        >
          <div className="relative w-full max-w-[280px] aspect-[1.4/1]">
            {/* Envelope glow */}
            <motion.div
              className="absolute inset-0 rounded-lg"
              style={{
                background:
                  "radial-gradient(ellipse at center, hsl(345, 60%, 55%, 0.3) 0%, transparent 70%)",
                filter: "blur(20px)",
              }}
              animate={{
                opacity: [0.4, 0.7, 0.4],
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Envelope SVG */}
            <svg
              viewBox="0 0 280 200"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="relative z-[1] drop-shadow-lg w-full h-full"
              style={{
                filter: "drop-shadow(0 8px 24px rgba(180, 80, 100, 0.35))",
              }}
            >
              <defs>
                <linearGradient
                  id="envBody"
                  x1="0"
                  y1="0"
                  x2="280"
                  y2="200"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#f5e1e6" />
                  <stop offset="100%" stopColor="#e8c4cc" />
                </linearGradient>
                <linearGradient
                  id="envFlap"
                  x1="140"
                  y1="0"
                  x2="140"
                  y2="110"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#f0d0d8" />
                  <stop offset="100%" stopColor="#e4b0bc" />
                </linearGradient>
                <linearGradient
                  id="envInner"
                  x1="140"
                  y1="80"
                  x2="140"
                  y2="200"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#fbeaed" />
                  <stop offset="100%" stopColor="#f5dde2" />
                </linearGradient>
              </defs>

              {/* Body */}
              <rect
                x="4"
                y="50"
                width="272"
                height="146"
                rx="8"
                fill="url(#envBody)"
                stroke="#d4a0ab"
                strokeWidth="1.5"
              />

              {/* Inner flap shading */}
              <path
                d="M4 60 L140 140 L276 60"
                fill="url(#envInner)"
                opacity="0.6"
              />

              {/* Flap */}
              <motion.g
                style={{ transformOrigin: "140px 50px" }}
                animate={
                  isOpen
                    ? { rotateX: 180, opacity: 0.4 }
                    : { rotateX: 0, opacity: 1 }
                }
                transition={{ duration: 1, ease: "easeInOut" }}
              >
                <path
                  d="M4 50 L140 0 L276 50 L276 56 L140 110 L4 56 Z"
                  fill="url(#envFlap)"
                  stroke="#d4a0ab"
                  strokeWidth="1.5"
                />
                {/* Heart seal */}
                <motion.g
                  animate={
                    isOpen
                      ? { scale: 0.8, opacity: 0 }
                      : {
                          scale: [1, 1.08, 1],
                          opacity: 1,
                        }
                  }
                  transition={
                    isOpen
                      ? { duration: 0.5 }
                      : { duration: 1.5, repeat: Infinity, ease: "easeInOut" }
                  }
                  style={{ transformOrigin: "140px 54px" }}
                >
                  <circle
                    cx="140"
                    cy="54"
                    r="16"
                    fill="#c2546b"
                    opacity="0.9"
                  />
                  <path
                    d="M140 63 C140 63 128 53 128 47 C128 43 132 40 136 42 C138 43 139 44 140 46 C141 44 142 43 144 42 C148 40 152 43 152 47 C152 53 140 63 140 63Z"
                    fill="#f5e1e6"
                  />
                </motion.g>
              </motion.g>

              {/* Edge highlights */}
              <line
                x1="8"
                y1="195"
                x2="136"
                y2="130"
                stroke="#d4a0ab"
                strokeWidth="0.8"
                opacity="0.5"
              />
              <line
                x1="272"
                y1="195"
                x2="144"
                y2="130"
                stroke="#d4a0ab"
                strokeWidth="0.8"
                opacity="0.5"
              />
            </svg>

            {/* Hover hint */}
            {!isOpen && (
              <motion.p
                className="absolute -bottom-8 sm:-bottom-10 left-1/2 -translate-x-1/2 text-xs sm:text-sm font-sans whitespace-nowrap"
                style={{ color: "hsl(340, 50%, 75%)" }}
                animate={{ opacity: [0.4, 0.8, 0.4] }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                Click to open
              </motion.p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
