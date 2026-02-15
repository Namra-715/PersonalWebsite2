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
            src="/498FD881-9F40-4536-B0E9-0DD7061DCF97.JPG"
            alt="Namra Shah"
            className="w-full h-full object-cover object-[0%_35%] grayscale contrast-[1.1] brightness-[0.7] sepia-[0.1]"
          />
          {/* Atmospheric Blending Masks - Fading into Obsidian Depth */}
          <div className="absolute h-1/2 top-0 left-0 right-0 bg-gradient-to-b from-[#050505] via-[#050505]/20 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#050505] md:via-transparent/20 md:to-[#050505] z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent z-10" />
          <div
            className="absolute inset-0 z-10 opacity-70"
            style={{
              background: 'radial-gradient(circle at center, transparent 30%, #050505 85%)'
            }}
          />
        </div>
      </motion.div>

      {/* Hero Content - Asymmetric Magazine Alignment */}
      <div className="relative z-10 w-full max-w-[1500px] mx-auto px-8 md:px-20 grid grid-cols-1 md:grid-cols-12 pointer-events-none">
        <motion.div
          style={{ y: textY, opacity }}
          className="md:col-start-7 md:col-span-6 lg:col-start-8 lg:col-span-5 flex flex-col items-start"
        >
          <div className="overflow-hidden pt-2 pb-6">
            <motion.h1
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1.8, ease: [0.19, 1, 0.22, 1] }}
              className="text-display-2xl md:text-display-3xl font-display font-medium text-white tracking-tighter leading-[0.85] flex flex-col"
            >
              <span className="block text-white font-extralight italic">Namra</span>
              <span className="block text-white font-extralight -mt-2 md:-mt-4 ml-12 md:ml-20">Shah</span>
            </motion.h1>
          </div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.8, ease: [0.19, 1, 0.22, 1] }}
            className="flex flex-col gap-y-3 border-l border-white/10 pl-8 mt-4"
          >
            <span className="text-[11px] md:text-[13px] font-extrabold uppercase tracking-[0.4em] text-white/50">
              Software Engineer
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Integrated Narrative & Scroll Indicator - Centralized */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center gap-0 w-full max-w-lg z-20">
        <QuoteCycling />
        <div className="w-[1px] h-12 bg-gradient-to-b from-brand-gold/60 to-transparent relative overflow-hidden">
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
    </section>
  )
}
