"use client"

import { useState, useMemo, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

/* ------------------------------------------------------------------ */
/*  Config                                                            */
/* ------------------------------------------------------------------ */
// Responsive book dimensions
const getBookDimensions = () => {
  if (typeof window === 'undefined') return { width: 300, height: 420 }
  const isMobile = window.innerWidth < 640
  return {
    width: isMobile ? Math.min(window.innerWidth * 0.42, 200) : 300,
    height: isMobile ? Math.min(window.innerWidth * 0.59, 280) : 420
  }
}

const getWordsPerPage = () => {
  if (typeof window === 'undefined') return 32
  const isMobile = window.innerWidth < 640
  return isMobile ? 18 : 32 // Fewer words on mobile
}

/* ------------------------------------------------------------------ */
/*  Helper: split text into pages by word count                       */
/* ------------------------------------------------------------------ */
function paginateText(text: string, wordsPerPage: number): string[] {
  const words = text.split(/\s+/).filter(Boolean)
  const pages: string[] = []
  for (let i = 0; i < words.length; i += wordsPerPage) {
    pages.push(words.slice(i, i + wordsPerPage).join(" "))
  }
  if (pages.length === 0) pages.push("")
  return pages
}

/* ------------------------------------------------------------------ */
/*  Single book page (right side that flips)                          */
/* ------------------------------------------------------------------ */
function BookPage({
  content,
  pageNumber,
  totalPages,
  isFlipping,
  flipDirection,
}: {
  content: string
  pageNumber: number
  totalPages: number
  isFlipping: boolean
  flipDirection: "forward" | "backward"
}) {
  return (
    <motion.div
      className="absolute inset-0"
      style={{
        transformOrigin: "left center",
        transformStyle: "preserve-3d",
        zIndex: isFlipping ? 20 : 5,
        backfaceVisibility: "hidden",
      }}
      initial={
        flipDirection === "forward"
          ? { rotateY: 0 }
          : { rotateY: -180 }
      }
      animate={
        isFlipping
          ? flipDirection === "forward"
            ? { rotateY: -180 }
            : { rotateY: 0 }
          : flipDirection === "forward"
            ? { rotateY: 0 }
            : { rotateY: -180 }
      }
      transition={{ duration: 0.8, ease: [0.4, 0.0, 0.2, 1] }}
    >
      {/* Front of page */}
      <div
        className="absolute inset-0 rounded-r-lg"
        style={{
          background: "linear-gradient(135deg, #fdf6f0 0%, #f8ece4 40%, #f4e4da 100%)",
          backfaceVisibility: "hidden",
          boxShadow: "inset -4px 0 12px rgba(120, 70, 50, 0.08), 2px 0 8px rgba(0,0,0,0.1)",
        }}
      >
        {/* Page texture lines */}
        <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
          {Array.from({ length: 18 }).map((_, i) => (
            <div
              key={i}
              className="w-full"
              style={{
                height: 1,
                marginTop: 20 + i * 20,
                background: "#8b6b50",
              }}
            />
          ))}
        </div>

        {/* Left margin line */}
        <div
          className="absolute top-0 bottom-0"
          style={{
            left: 36,
            width: 1,
            background: "hsl(345, 30%, 75%, 0.3)",
          }}
        />

        {/* Content */}
        <div className="relative flex flex-col h-full px-11 py-8">
          <p
            className="font-sans text-base leading-relaxed flex-1"
            style={{ color: "#5a3a2e", lineHeight: 1.8 }}
          >
            {content}
          </p>

          {/* Page number */}
          <p
            className="text-xs font-sans text-center mt-4"
            style={{ color: "#b8a090" }}
          >
            {pageNumber} / {totalPages}
          </p>
        </div>

        {/* Page curl shadow */}
        <div
          className="absolute top-0 right-0 bottom-0 pointer-events-none"
          style={{
            width: 20,
            background: "linear-gradient(to left, rgba(0,0,0,0.04), transparent)",
          }}
        />
      </div>

      {/* Back of page (visible when flipped) */}
      <div
        className="absolute inset-0 rounded-l-lg"
        style={{
          background: "linear-gradient(225deg, #f8ece4 0%, #f4e4da 40%, #efe0d4 100%)",
          backfaceVisibility: "hidden",
          transform: "rotateY(180deg)",
          boxShadow: "inset 4px 0 12px rgba(120, 70, 50, 0.08)",
        }}
      />
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/*  Main Valentine Book Component                                     */
/* ------------------------------------------------------------------ */
interface ValentineCardProps {
  message?: string
  onDone: () => void
}

export function ValentineCard({
  message = "Your message here...",
  onDone,
}: ValentineCardProps) {
  const [bookDims, setBookDims] = useState({ width: 300, height: 420 })
  const [wordsPerPage, setWordsPerPage] = useState(32)
  
  useEffect(() => {
    const updateDims = () => {
      setBookDims(getBookDimensions())
      setWordsPerPage(getWordsPerPage())
    }
    updateDims()
    window.addEventListener('resize', updateDims)
    return () => window.removeEventListener('resize', updateDims)
  }, [])

  const pages = useMemo(() => paginateText(message, wordsPerPage), [message, wordsPerPage])
  const totalPages = pages.length
  const [currentPage, setCurrentPage] = useState(0)
  const [flippingPage, setFlippingPage] = useState<number | null>(null)
  const [flipDir, setFlipDir] = useState<"forward" | "backward">("forward")

  const BOOK_WIDTH = bookDims.width
  const BOOK_HEIGHT = bookDims.height

  const isLastPage = currentPage === totalPages - 1
  const isFirstPage = currentPage === 0

  const flipForward = () => {
    if (flippingPage !== null || isLastPage) return
    setCurrentPage((p) => p + 1) // Update text immediately
    setFlipDir("forward")
    setFlippingPage(currentPage)
    setTimeout(() => {
      setFlippingPage(null)
    }, 800)
  }

  const flipBackward = () => {
    if (flippingPage !== null || isFirstPage) return
    setCurrentPage((p) => p - 1) // Update text immediately
    setFlipDir("backward")
    setFlippingPage(currentPage - 1)
    setTimeout(() => {
      setFlippingPage(null)
    }, 800)
  }

  return (
    <motion.div
      className="flex flex-col items-center gap-4 sm:gap-6 px-4"
      initial={{ opacity: 0, scale: 0.6, rotateY: -40 }}
      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ type: "spring", stiffness: 60, damping: 14 }}
      style={{ perspective: 1200 }}
    >
      {/* Book glow */}
      <motion.div
        className="absolute -inset-8 rounded-3xl pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, hsl(345, 50%, 45%, 0.2) 0%, transparent 70%)",
          filter: "blur(30px)",
        }}
        animate={{ opacity: [0.3, 0.55, 0.3] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Book structure */}
      <div
        className="relative"
        style={{
          width: BOOK_WIDTH * 2 + 12,
          height: BOOK_HEIGHT,
          perspective: 1400,
        }}
      >
        {/* Book spine */}
        <div
          className="absolute top-0 bottom-0"
          style={{
            left: "50%",
            width: 12,
            marginLeft: -6,
            background: "linear-gradient(90deg, #8b5e4b, #a07060, #8b5e4b)",
            borderRadius: 2,
            zIndex: 30,
            boxShadow: "0 0 15px rgba(100, 60, 40, 0.4)",
          }}
        />

        {/* Left page (static - always shows Happy Valentine's Day) */}
        <div
          className="absolute top-0 left-0 rounded-l-lg"
          style={{
            width: BOOK_WIDTH,
            height: BOOK_HEIGHT,
            background: "linear-gradient(225deg, #fdf6f0 0%, #f8ece4 50%, #f2dfcf 100%)",
            boxShadow: "inset 4px 0 12px rgba(120, 70, 50, 0.08), -4px 0 16px rgba(0,0,0,0.15)",
            zIndex: 2,
          }}
        >
          {/* Page texture */}
          <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
            {Array.from({ length: 18 }).map((_, i) => (
              <div
                key={i}
                className="w-full"
                style={{
                  height: 1,
                  marginTop: 20 + i * 20,
                  background: "#8b6b50",
                }}
              />
            ))}
          </div>

          {/* Right margin line on left page */}
          <div
            className="absolute top-0 bottom-0"
            style={{
              right: 12,
              width: 1,
              background: "hsl(345, 30%, 75%, 0.2)",
            }}
          />

          <div className="flex flex-col items-center justify-center h-full px-8 py-8">
            {/* Cover / title page left side - always visible */}
            <>
              <motion.svg
                viewBox="0 0 80 72"
                className="w-12 sm:w-16 mb-4 sm:mb-5"
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <path
                  d="M40 66 C40 66 4 40 4 22 C4 10 14 2 26 8 C32 11 36 16 40 22 C44 16 48 11 54 8 C66 2 76 10 76 22 C76 40 40 66 40 66Z"
                  fill="#c2546b"
                  opacity="0.8"
                />
              </motion.svg>
              <h2
                className="font-serif text-lg sm:text-2xl font-bold tracking-wide text-center text-balance px-2"
                style={{ color: "#8b2e4a" }}
              >
                Happy Valentine&apos;s Day
              </h2>
              <div
                className="w-12 sm:w-16 h-px mt-3 sm:mt-4"
                style={{ background: "linear-gradient(90deg, transparent, #c2546b, transparent)" }}
              />
              <p
                className="text-[10px] sm:text-xs font-sans mt-3 sm:mt-4 italic"
                style={{ color: "#b8a090" }}
              >
                A letter for you
              </p>
            </>
          </div>
        </div>

        {/* Right page area (with flipping pages) */}
        <div
          className="absolute top-0 right-0 rounded-r-lg overflow-visible"
          style={{
            width: BOOK_WIDTH,
            height: BOOK_HEIGHT,
            zIndex: 3,
            transformStyle: "preserve-3d",
          }}
        >
          {/* Base right page (current) */}
          <div
            className="absolute inset-0 rounded-r-lg"
            style={{
              background: "linear-gradient(135deg, #fdf6f0 0%, #f8ece4 40%, #f4e4da 100%)",
              boxShadow: "inset -4px 0 12px rgba(120, 70, 50, 0.08), 4px 0 16px rgba(0,0,0,0.15)",
            }}
          >
            {/* Page texture */}
            <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
              {Array.from({ length: 18 }).map((_, i) => (
                <div
                  key={i}
                  className="w-full"
                  style={{
                    height: 1,
                    marginTop: 20 + i * 20,
                    background: "#8b6b50",
                  }}
                />
              ))}
            </div>

            {/* Left margin line */}
            <div
              className="absolute top-0 bottom-0"
              style={{
                left: 12,
                width: 1,
                background: "hsl(345, 30%, 75%, 0.2)",
              }}
            />

            {/* Content */}
            <div className="relative flex flex-col h-full px-6 sm:px-8 py-6 sm:py-8">
              <p
                key={currentPage}
                className="font-sans text-xs sm:text-base leading-relaxed flex-1"
                style={{ color: "#5a3a2e", lineHeight: 1.8 }}
              >
                {pages[currentPage]}
              </p>

              {/* Page number */}
              <p
                className="text-[10px] sm:text-xs font-sans text-center mt-3 sm:mt-4"
                style={{ color: "#b8a090" }}
              >
                {currentPage + 1} / {totalPages}
              </p>
            </div>

            {/* Page curl shadow */}
            <div
              className="absolute top-0 right-0 bottom-0 pointer-events-none"
              style={{
                width: 20,
                background: "linear-gradient(to left, rgba(0,0,0,0.04), transparent)",
              }}
            />
          </div>

          {/* Animated flipping page overlay */}
          <AnimatePresence>
            {flippingPage !== null && (
              <BookPage
                content={pages[flippingPage]}
                pageNumber={flippingPage + 1}
                totalPages={totalPages}
                isFlipping={true}
                flipDirection={flipDir}
              />
            )}
          </AnimatePresence>
        </div>

        {/* Stacked page edges on the right for depth */}
        {[1, 2, 3].map((offset) => (
          <div
            key={offset}
            className="absolute rounded-r-lg pointer-events-none"
            style={{
              top: offset,
              right: -offset,
              width: BOOK_WIDTH,
              height: BOOK_HEIGHT - offset * 2,
              background: `hsl(30, 30%, ${90 - offset * 2}%)`,
              zIndex: 1 - offset,
              boxShadow: offset === 3 ? "4px 4px 20px rgba(0,0,0,0.2)" : undefined,
            }}
          />
        ))}

        {/* Stacked page edges on the left for depth */}
        {[1, 2, 3].map((offset) => (
          <div
            key={offset}
            className="absolute rounded-l-lg pointer-events-none"
            style={{
              top: offset,
              left: -offset,
              width: BOOK_WIDTH,
              height: BOOK_HEIGHT - offset * 2,
              background: `hsl(30, 30%, ${90 - offset * 2}%)`,
              zIndex: 1 - offset,
              boxShadow: offset === 3 ? "-4px 4px 20px rgba(0,0,0,0.2)" : undefined,
            }}
          />
        ))}
      </div>

      {/* Navigation controls */}
      <div className="flex items-center gap-3 sm:gap-4 mt-2">
        {/* Back button */}
        <motion.button
          onClick={flipBackward}
          disabled={isFirstPage || flippingPage !== null}
          className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-full font-sans text-xs sm:text-sm cursor-pointer border-none outline-none disabled:opacity-30 disabled:cursor-not-allowed"
          style={{
            background: "linear-gradient(135deg, rgba(194, 84, 107, 0.15), rgba(194, 84, 107, 0.08))",
            color: "hsl(340, 50%, 75%)",
            border: "1px solid hsl(345, 40%, 45%, 0.3)",
          }}
          whileHover={!isFirstPage ? { scale: 1.05, background: "rgba(194, 84, 107, 0.2)" } : {}}
          whileTap={!isFirstPage ? { scale: 0.95 } : {}}
        >
          {"< Back"}
        </motion.button>

        {/* Next / Continue button */}
        {isLastPage ? (
          <motion.button
            onClick={onDone}
            className="px-6 sm:px-8 py-2 sm:py-2.5 rounded-full font-sans text-xs sm:text-sm cursor-pointer border-none outline-none"
            style={{
              background: "linear-gradient(135deg, #c2546b 0%, #d4728a 50%, #c2546b 100%)",
              color: "#fff",
              boxShadow: "0 4px 20px rgba(194, 84, 107, 0.4), inset 0 1px 0 rgba(255,255,255,0.2)",
            }}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 6px 28px rgba(194, 84, 107, 0.55), inset 0 1px 0 rgba(255,255,255,0.25)",
            }}
            whileTap={{ scale: 0.95 }}
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            {"Continue..."}
          </motion.button>
        ) : (
          <motion.button
            onClick={flipForward}
            disabled={flippingPage !== null}
            className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-full font-sans text-xs sm:text-sm cursor-pointer border-none outline-none disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              background: "linear-gradient(135deg, #c2546b 0%, #d4728a 50%, #c2546b 100%)",
              color: "#fff",
              boxShadow: "0 4px 16px rgba(194, 84, 107, 0.35), inset 0 1px 0 rgba(255,255,255,0.2)",
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {"Next >"}
          </motion.button>
        )}
      </div>
    </motion.div>
  )
}
