import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import QuoteCycling from './QuoteCycling'

export default function HeroClassy() {
  const containerRef = useRef(null)

  // Parallax for the entire section scroll
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })



  // Scroll Transforms
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 200])
  const textY = useTransform(scrollYProgress, [0, 1], [0, -100])
  const portraitScale = useTransform(scrollYProgress, [0, 1], [0.78, 0.88])
  const opacity = useTransform(scrollYProgress, [0, 0.4], [1, 0])

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative h-[110vh] bg-[#050505] overflow-hidden flex items-center snap-start"
    >
      {/* 3D Atmospheric Portrait */}
      <motion.div
        style={{
          y: portraitY,
          scale: portraitScale,
          translateX: "-16%", // Nano-calibrated asymmetric offset
          opacity
        }}
        className="absolute -top-[20%] -bottom-[20%] left-0 right-0 z-0 pointer-events-none origin-center transform-gpu"
      >
        <div className="relative w-full h-full">
          <img
            src="/6157BC04-0B5B-497E-91D0-B014BB9C44B3.JPG"
            alt="Namra Shah"
            className="w-full h-full object-cover object-[0%_39%] grayscale contrast-[1.1] brightness-[0.7] sepia-[0.1]"
          />
          {/* Atmospheric Blending Masks - Fading into Obsidian Depth */}
          <div className="absolute h-[20%] top-0 left-0 right-0 bg-gradient-to-b from-[#050505] to-transparent z-10" />
          {/* Vertical Barrier Fade (Right Side) */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent via-45% to-[#050505] to-75% z-20 pointer-events-none" />
          <div className="absolute h-[50%] bottom-0 left-0 right-0 bg-gradient-to-t from-[#050505] to-transparent z-10" />
          <div
            className="absolute inset-0 z-10 opacity-70"
            style={{
              background: 'radial-gradient(circle at center, transparent 30%, #050505 85%)'
            }}
          />
        </div>
      </motion.div>

      {/* Hero Content - Two-Column Vertical Typography */}
      <motion.div
        style={{ y: textY, opacity }}
        className="absolute inset-0 z-10 flex items-center justify-end pr-8 md:pr-14 pointer-events-none"
      >
        <div className="relative flex items-end -mt-20">
          {/* Two-column vertical name */}
          <motion.div
            initial={{ x: 120, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1.8, ease: [0.19, 1, 0.22, 1] }}
            className="flex gap-0"
          >
            {/* Left column: Shah. */}
            <h1
              className="font-league font-normal text-white/[0.85] leading-[0.85] tracking-[0.01em] mix-blend-difference"
              style={{ writingMode: 'vertical-rl', fontSize: 'clamp(85px, 16vw, 260px)' }}
            >
              Shah.
            </h1>
            {/* Right column: Namra */}
            <h1
              className="font-league font-normal text-white/[0.85] leading-[0.85] tracking-[0.01em] mix-blend-difference"
              style={{ writingMode: 'vertical-rl', fontSize: 'clamp(85px, 16vw, 260px)' }}
            >
              Namra
            </h1>
          </motion.div>

          {/* Role label - bottom left */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.8, ease: [0.19, 1, 0.22, 1] }}
            className="absolute -bottom-2 left-0 flex flex-col text-[clamp(10px,1.2vw,16px)] leading-snug font-display font-light tracking-[0.25em] text-white/70 uppercase"
          >
            <span className="ml-3">Software</span>
            <span className="relative inline-block pb-1 ml-14">
              <span className="bg-gradient-to-r from-gray-600 via-gray-300 to-gray-500 bg-clip-text text-transparent">Engineer</span>
              <div className="absolute left-0 bottom-0 w-full h-[1px] bg-gradient-to-r from-gray-600 via-gray-300 to-gray-500 opacity-80" />
            </span>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Integrated Narrative & Scroll Indicator - Centralized */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center gap-0 w-full max-w-lg z-20">
        <QuoteCycling />
        <div className="w-[1px] h-12 bg-gradient-to-b from-brand-gold/60 to-transparent relative overflow-hidden -translate-y-1">
          <motion.div
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-white/40"
          />
        </div>
      </div>

      {/* Peripheral Design Accents */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[1px] h-40 bg-white/5" />
      <div className="absolute top-12 right-12 w-24 h-[1px] bg-white/5" />
    </section >
  )
}
