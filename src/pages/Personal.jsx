import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import FooterClassy from '../components/FooterClassy'

export default function Personal() {
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    return (
        <div className="min-h-screen bg-[#050505] text-white flex flex-col">
            <main className="flex-grow flex flex-col items-center justify-center p-12 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
                    className="max-w-2xl"
                >
                    <h1 className="font-league text-[clamp(60px,10vw,120px)] leading-none uppercase tracking-tighter mb-8">
                        Personal <span className="text-white/20">Archive.</span>
                    </h1>
                    <p className="font-display text-[clamp(14px,1.5vw,18px)] font-light tracking-[0.2em] text-white/50 uppercase leading-relaxed">
                        Curated memories, mechanical captures, and auditory flows.
                        <br />
                        <span className="text-white/20 mt-4 block italic">— Coming Soon</span>
                    </p>
                </motion.div>

                {/* Minimal Grid Placeholder */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 w-full max-w-5xl opacity-10 grayscale">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="aspect-[4/5] bg-white/5 border border-white/10 rounded-sm" />
                    ))}
                </div>
            </main>
            <FooterClassy />
        </div>
    )
}
