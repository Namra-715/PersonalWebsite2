import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function HeroClassy() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  // Enhanced scroll animations
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9])
  const letterSpacing = useTransform(scrollYProgress, [0, 1], ["-0.04em", "0.05em"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const y = useTransform(scrollYProgress, [0, 1], [0, 150])

  return (
    <section ref={ref} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#050505] px-6 pb-[10vh] snap-start">
      {/* Visual Subtlety (Mesh) */}
      <div className="absolute inset-0 z-0 opacity-[0.15]">
        <div className="absolute inset-0 bg-mesh scale-125 -rotate-6" />
      </div>

      <motion.div
        style={{ scale, opacity, y }}
        className="relative z-10 w-full max-w-[1400px] flex flex-col items-center"
      >

        {/* Dynamic Typography */}
        <div className="text-center">
          <h1 className="flex flex-col gap-y-4 text-7xl md:text-8xl lg:text-9xl font-display font-extralight tracking-tight text-gray-400 leading-[1.1]">
            <span className="block overflow-hidden py-1">
              <motion.span
                initial={{ y: "300%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 2.2, ease: [0.19, 1, 0.22, 1] }}
                className="block text-white font-light"
              >
                Namra Shah
              </motion.span>
            </span>
            <span className="block overflow-hidden pt-2 pb-14 -mb-14">
              <motion.span
                initial={{ y: "300%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 2.2, ease: [0.19, 1, 0.22, 1], delay: 0.5 }}
                className="block font-extralight text-5xl md:text-8xl text-white/85 tracking-normal"
              >
                Software <span className="text-brand-accent underline decoration-[3px] decoration-brand-accent/85 underline-offset-8">Engineer.</span>
              </motion.span>
            </span>
          </h1>
        </div>

      </motion.div>

      {/* Centered Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-6">
        <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/40">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-brand-gold/60 to-transparent relative overflow-hidden">
          <motion.div
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 left-0 w-full h-full bg-brand-gold opacity-40"
          />
        </div>
      </div>
    </section>
  )
}
