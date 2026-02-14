"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Image from "next/image"

/* ------------------------------------------------------------------ */
/*  A single cupped tulip petal                                       */
/* ------------------------------------------------------------------ */
function TulipPetal({
  rotation,
  delay,
  index,
  isInner,
  hueBase,
  uid,
}: {
  rotation: number
  delay: number
  index: number
  isInner: boolean
  hueBase: number
  uid: string
}) {
  const hue = isInner ? hueBase + 6 : hueBase
  const sat = isInner ? 65 : 58
  const light = isInner ? 58 : 50

  return (
    <motion.div
      className="absolute"
      style={{
        left: "50%",
        bottom: 0,
        width: isInner ? 56 : 68,
        height: isInner ? 90 : 110,
        marginLeft: isInner ? -28 : -34,
        transformOrigin: "50% 100%",
        zIndex: isInner ? 5 : 3,
      }}
      initial={{ rotate: rotation, scaleX: 0.15, scaleY: 0.6, opacity: 0 }}
      animate={{ rotate: rotation, scaleX: 1, scaleY: 1, opacity: 1 }}
      transition={{ delay, duration: 1.8, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <svg
        viewBox="0 0 68 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        style={{ filter: `drop-shadow(0 2px 10px hsl(${hue}, 50%, 40%, 0.3))` }}
      >
        <defs>
          <linearGradient id={`tg-${uid}-${index}-${isInner ? "i" : "o"}`} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor={`hsl(${hue}, ${sat + 10}%, ${light + 20}%)`} />
            <stop offset="30%" stopColor={`hsl(${hue}, ${sat}%, ${light + 8}%)`} />
            <stop offset="65%" stopColor={`hsl(${hue}, ${sat}%, ${light}%)`} />
            <stop offset="100%" stopColor={`hsl(${hue - 5}, ${sat - 8}%, ${light - 10}%)`} />
          </linearGradient>
          <radialGradient id={`th-${uid}-${index}-${isInner ? "i" : "o"}`} cx="55%" cy="30%" r="50%">
            <stop offset="0%" stopColor={`hsl(${hue}, 70%, ${light + 28}%)`} stopOpacity="0.55" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>
        <path
          d="M34 0 C42 12, 64 32, 66 56 C68 76, 56 100, 34 110 C12 100, 0 76, 2 56 C4 32, 26 12, 34 0Z"
          fill={`url(#tg-${uid}-${index}-${isInner ? "i" : "o"})`}
        />
        <path
          d="M34 0 C42 12, 64 32, 66 56 C68 76, 56 100, 34 110 C12 100, 0 76, 2 56 C4 32, 26 12, 34 0Z"
          fill={`url(#th-${uid}-${index}-${isInner ? "i" : "o"})`}
        />
        <path
          d="M34 8 C34 8, 35 50, 34 100"
          stroke={`hsl(${hue}, 40%, ${light - 10}%)`}
          strokeWidth="0.6"
          opacity="0.2"
          fill="none"
        />
      </svg>
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/*  A single complete tulip with wind sway                            */
/* ------------------------------------------------------------------ */
function SingleTulip({
  scale,
  baseDelay,
  hueBase,
  stemHeight,
  uid,
  swayOffset,
}: {
  scale: number
  baseDelay: number
  hueBase: number
  stemHeight: number
  uid: string
  swayOffset: number
}) {
  const outerPetals = [
    { rotation: -42, delay: baseDelay + 0.6 },
    { rotation: -14, delay: baseDelay + 0.75 },
    { rotation: 14, delay: baseDelay + 0.9 },
    { rotation: 42, delay: baseDelay + 1.05 },
    { rotation: -58, delay: baseDelay + 1.15 },
  ]
  const innerPetals = [
    { rotation: -28, delay: baseDelay + 1.5 },
    { rotation: 0, delay: baseDelay + 1.65 },
    { rotation: 28, delay: baseDelay + 1.8 },
    { rotation: -50, delay: baseDelay + 1.9 },
  ]

  return (
    <motion.div
      className="flex flex-col items-center"
      style={{ transform: `scale(${scale})`, transformOrigin: "bottom center" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: baseDelay }}
    >
      {/* Wind sway wrapper */}
      <motion.div
        className="flex flex-col items-center"
        style={{ transformOrigin: "bottom center" }}
        animate={{
          rotate: [0, 2.5, -1.8, 3, -2.2, 0.5, 0],
          x: [0, 4, -3, 5, -2, 1, 0],
        }}
        transition={{
          duration: 6 + swayOffset,
          repeat: Infinity,
          ease: "easeInOut",
          delay: swayOffset,
        }}
      >
        {/* BLOOM HEAD */}
        <div className="relative" style={{ width: 180, height: 130, zIndex: 2 }}>
          {outerPetals.map((p, i) => (
            <TulipPetal key={`outer-${i}`} rotation={p.rotation} delay={p.delay} index={i} isInner={false} hueBase={hueBase} uid={uid} />
          ))}
          {innerPetals.map((p, i) => (
            <TulipPetal key={`inner-${i}`} rotation={p.rotation} delay={p.delay} index={i} isInner={true} hueBase={hueBase} uid={uid} />
          ))}

          {/* Bloom glow */}
          <motion.div
            className="absolute pointer-events-none"
            style={{
              width: 200, height: 200, top: -35, left: "50%", marginLeft: -100,
              borderRadius: "50%",
              background: `radial-gradient(circle, hsl(${hueBase}, 60%, 55%, 0.15) 0%, transparent 70%)`,
              filter: "blur(20px)", zIndex: 0,
            }}
            animate={{ opacity: [0.3, 0.6, 0.3], scale: [0.96, 1.06, 0.96] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: baseDelay + 2 }}
          />

          {/* Inner center glow */}
          <motion.div
            className="absolute pointer-events-none"
            style={{
              width: 20, height: 20, left: "50%", bottom: 16, marginLeft: -10,
              borderRadius: "50%",
              background: `radial-gradient(circle, hsl(${hueBase}, 60%, 75%, 0.6) 0%, transparent 70%)`,
              filter: "blur(5px)", zIndex: 10,
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: baseDelay + 2.2, duration: 1 }}
          />
        </div>

        {/* STEM */}
        <motion.div
          className="relative flex flex-col items-center"
          style={{ width: 60, marginTop: -4, zIndex: 1 }}
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ delay: baseDelay + 0.1, duration: 1.4, ease: "easeOut" }}
        >
          <div
            style={{
              width: 7, height: stemHeight, borderRadius: 4,
              background: "linear-gradient(90deg, #2d5a30 0%, #4a7c4e 40%, #5d9060 60%, #3a6b3e 100%)",
              transformOrigin: "top center",
            }}
          />
          {/* Left leaf */}
          <motion.svg
            viewBox="0 0 60 28"
            className="absolute"
            style={{ right: -14, top: stemHeight * 0.25, width: 48 }}
            initial={{ scale: 0, rotate: 15 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: baseDelay + 0.7, duration: 1, ease: "easeOut" }}
          >
            <defs>
              <linearGradient id={`leaf-l-${uid}`} x1="0%" y1="0%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="#5d9060" />
                <stop offset="50%" stopColor="#4a7c4e" />
                <stop offset="100%" stopColor="#3a6b3e" />
              </linearGradient>
            </defs>
            <path d="M60 14 C48 2, 18 -2, 0 8 C2 18, 12 26, 28 26 C42 26, 54 20, 60 14Z" fill={`url(#leaf-l-${uid})`} />
            <path d="M58 14 C40 12, 20 10, 2 9" stroke="#3a6b3e" strokeWidth="0.8" fill="none" opacity="0.5" />
          </motion.svg>
          {/* Right leaf */}
          <motion.svg
            viewBox="0 0 60 28"
            className="absolute"
            style={{ left: -10, top: stemHeight * 0.5, width: 44 }}
            initial={{ scale: 0, rotate: -15 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: baseDelay + 0.9, duration: 1, ease: "easeOut" }}
          >
            <defs>
              <linearGradient id={`leaf-r-${uid}`} x1="100%" y1="0%" x2="0%" y2="50%">
                <stop offset="0%" stopColor="#5d9060" />
                <stop offset="50%" stopColor="#4a7c4e" />
                <stop offset="100%" stopColor="#3a6b3e" />
              </linearGradient>
            </defs>
            <path d="M0 14 C12 2, 42 -2, 60 8 C58 18, 48 26, 32 26 C18 26, 6 20, 0 14Z" fill={`url(#leaf-r-${uid})`} />
            <path d="M2 14 C20 12, 40 10, 58 9" stroke="#3a6b3e" strokeWidth="0.8" fill="none" opacity="0.5" />
          </motion.svg>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/*  3D floating heart-shaped photo frame                              */
/* ------------------------------------------------------------------ */
function FloatingPhotoHeart({
  delay,
  size,
  rotateY,
  imageSrc,
  side,
  topPercent,
}: {
  delay: number
  size: number
  rotateY: number
  imageSrc: string
  side: "left" | "right"
  topPercent: number
}) {
  return (
    <motion.div
      className="fixed"
      style={{
        [side]: side === "left" ? 8 : 8,
        top: `${topPercent}%`,
        width: size,
        height: size,
        perspective: 600,
        zIndex: 10,
      }}
      initial={{ opacity: 0, scale: 0, x: side === "left" ? -40 : 40 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      transition={{ delay, duration: 1.2, ease: "easeOut" }}
    >
      {/* 3D rotating container */}
      <motion.div
        className="relative w-full h-full"
        style={{ transformStyle: "preserve-3d" }}
        animate={{
          rotateY: [rotateY - 10, rotateY + 10, rotateY - 10],
          rotateX: [-4, 4, -4],
          y: [-6, 8, -6],
        }}
        transition={{
          duration: 5.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: delay * 0.5,
        }}
      >
        {/* Heart clip container */}
        <div
          className="relative w-full h-full overflow-hidden"
          style={{
            clipPath:
              "path('M50 88 C50 88,2 62,2 32 C2 14,18 2,34 2 C42 2,48 8,50 16 C52 8,58 2,66 2 C82 2,98 14,98 32 C98 62,50 88,50 88Z')",
            filter: "drop-shadow(0 4px 20px hsl(345, 60%, 40%, 0.5))",
          }}
        >
          <Image
            src={imageSrc}
            alt="Our memory together"
            fill
            className="object-cover"
            sizes={`${size}px`}
          />

          {/* Glossy overlay for 3D depth */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.25) 0%, transparent 50%, rgba(0,0,0,0.15) 100%)",
            }}
          />
        </div>

        {/* Heart border glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            clipPath:
              "path('M50 88 C50 88,2 62,2 32 C2 14,18 2,34 2 C42 2,48 8,50 16 C52 8,58 2,66 2 C82 2,98 14,98 32 C98 62,50 88,50 88Z')",
            boxShadow: "inset 0 0 20px hsl(345, 60%, 70%, 0.4)",
          }}
        />

        {/* Sparkle highlight */}
        <motion.div
          className="absolute rounded-full pointer-events-none"
          style={{
            width: size * 0.12,
            height: size * 0.12,
            top: "18%",
            left: "28%",
            background: "radial-gradient(circle, rgba(255,255,255,0.7) 0%, transparent 70%)",
            filter: "blur(2px)",
          }}
          animate={{ opacity: [0.4, 0.9, 0.4], scale: [0.8, 1.2, 0.8] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/*  Main component - garden of tulips + floating photo hearts on sides*/
/* ------------------------------------------------------------------ */
export function BloomingFlower() {
  const [show, setShow] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 100)
    const checkMobile = () => setIsMobile(window.innerWidth < 640)
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => {
      clearTimeout(t)
      window.removeEventListener('resize', checkMobile)
    }
  }, [])

  if (!show) return null

  const scale = isMobile ? 0.6 : 1

  const flowers = [
    { uid: "c", scale: 1 * scale, baseDelay: 0, hueBase: 342, stemHeight: 180, x: 0, swayOffset: 0 },
    { uid: "l1", scale: 0.78 * scale, baseDelay: 0.5, hueBase: 330, stemHeight: 140, x: -110, swayOffset: 1.2 },
    { uid: "r1", scale: 0.82 * scale, baseDelay: 0.7, hueBase: 350, stemHeight: 150, x: 110, swayOffset: 0.8 },
    { uid: "l2", scale: 0.58 * scale, baseDelay: 1.0, hueBase: 355, stemHeight: 110, x: -200, swayOffset: 2.0 },
    { uid: "r2", scale: 0.62 * scale, baseDelay: 1.2, hueBase: 335, stemHeight: 115, x: 200, swayOffset: 1.5 },
  ]

  const photoHearts: {
    imageSrc: string
    side: "left" | "right"
    topPercent: number
    size: number
    delay: number
    rotateY: number
  }[] = [
    { imageSrc: "/photos/photo1.jpg", side: "left", topPercent: 12, size: isMobile ? 70 : 100, delay: 3.0, rotateY: -12 },
    { imageSrc: "/photos/photo2.jpg", side: "right", topPercent: 18, size: isMobile ? 65 : 90, delay: 3.4, rotateY: 10 },
    { imageSrc: "/photos/photo3.jpg", side: "left", topPercent: 52, size: isMobile ? 60 : 85, delay: 3.8, rotateY: -8 },
    { imageSrc: "/photos/photo4.jpg", side: "right", topPercent: 58, size: isMobile ? 68 : 95, delay: 4.2, rotateY: 14 },
  ]

  return (
    <motion.div
      className="relative flex flex-col items-center px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Ground glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          bottom: 20, left: "50%", width: isMobile ? 300 : 500, height: 80, marginLeft: isMobile ? -150 : -250,
          background: "radial-gradient(ellipse at center, hsl(345, 30%, 25%, 0.25) 0%, transparent 70%)",
          filter: "blur(20px)", zIndex: 0,
        }}
      />

      {/* Flowers container */}
      <div className="relative flex items-end justify-center" style={{ height: isMobile ? 250 : 420, width: isMobile ? 300 : 500 }}>
        {flowers.map((f) => (
          <div
            key={f.uid}
            className="absolute flex"
            style={{
              left: "50%", bottom: 0,
              transform: `translateX(calc(-50% + ${f.x * (isMobile ? 0.6 : 1)}px))`,
              alignItems: "flex-end",
              zIndex: f.uid === "c" ? 3 : f.uid.includes("1") ? 2 : 1,
            }}
          >
            <SingleTulip
              scale={f.scale}
              baseDelay={f.baseDelay}
              hueBase={f.hueBase}
              stemHeight={f.stemHeight}
              uid={f.uid}
              swayOffset={f.swayOffset}
            />
          </div>
        ))}
      </div>

      {/* Final message */}
      <motion.p
        className="mt-3 sm:mt-4 font-serif text-base sm:text-xl whitespace-nowrap tracking-wide"
        style={{ color: "hsl(340, 50%, 75%)", zIndex: 2 }}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3.8, duration: 1 }}
      >
        Forever yours
      </motion.p>

      {/* Floating 3D heart photo frames - pinned to screen sides */}
      {photoHearts.map((ph, i) => (
        <FloatingPhotoHeart
          key={`photo-heart-${i}`}
          imageSrc={ph.imageSrc}
          side={ph.side}
          topPercent={ph.topPercent}
          size={ph.size}
          delay={ph.delay}
          rotateY={ph.rotateY}
        />
      ))}
    </motion.div>
  )
}
