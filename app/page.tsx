"use client"

import { useState, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Envelope } from "@/components/envelope"
import { ValentineCard } from "@/components/valentine-card"
import { BloomingFlower } from "@/components/blooming-flower"
import { Sparkles } from "@/components/sparkles"
import { FloatingHearts } from "@/components/floating-hearts"

type Stage = "envelope" | "card" | "flower"

export default function ValentinePage() {
  const [stage, setStage] = useState<Stage>("envelope")

  const handleEnvelopeOpened = useCallback(() => {
    setStage("card")
  }, [])

  const handleCardDone = useCallback(() => {
    setStage("flower")
  }, [])

  return (
    <main
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 50% 40%, #2a1018 0%, #1a0a10 50%, #0f060a 100%)",
      }}
    >
      {/* Warm ambient light */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 30%, hsl(345, 60%, 20%, 0.25) 0%, transparent 60%)",
        }}
        aria-hidden="true"
      />

      {/* Soft vignette */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(10, 4, 6, 0.6) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Floating hearts - always present */}
      <FloatingHearts />

      {/* Sparkles increase as stages progress */}
      <Sparkles
        intensity={
          stage === "envelope" ? 0.4 : stage === "card" ? 0.8 : 1.5
        }
      />

      {/* Stage container */}
      <div className="relative z-[5] flex items-center justify-center">
        <AnimatePresence mode="wait">
          {stage === "envelope" && (
            <motion.div
              key="envelope"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6 }}
            >
              <Envelope onOpened={handleEnvelopeOpened} />
            </motion.div>
          )}

          {stage === "card" && (
            <motion.div
              key="card"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6 }}
            >
              <ValentineCard
                message="Happy Valentine's Day, my love, Today, I just want to take a moment to tell you how grateful I am for you. Thank you for being by my side, for loving me, and for understanding me through everything. You mean so much to me, and I appreciate you more than words can ever fully express. You have given me comfort, support, and happiness, and I feel incredibly lucky to have you in my life. I also want to say I'm sorry if there are times when I can't give you everything you deserve, especially when it comes to money. I know I may not always be able to provide gifts or the things I wish I could, but please know that my love for you has always been genuine and constant. I promise that one day, when I find work and become more stable, I will make it up to you. I will do my best to fulfill everything I may have lacked in the past years and give you the kind of love and life you truly deserve. Thank you for being patient with me, for believing in me, and for staying with me. I will never take you for granted. You are one of the best things that has ever happened to me, and I will always choose you. Happy Valentine's Day, my love. I love you with all my heart. 
                                            Always yours, Lor gwapo"
                onDone={handleCardDone}
              />
            </motion.div>
          )}

          {stage === "flower" && (
            <motion.div
              key="flower"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            >
              <BloomingFlower />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom ambient strip */}
      <div
        className="fixed bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, hsl(345, 40%, 8%, 0.6), transparent)",
        }}
        aria-hidden="true"
      />
    </main>
  )
}
