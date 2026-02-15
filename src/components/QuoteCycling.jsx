import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function QuoteCycling() {
    const [quotes, setQuotes] = useState([])
    const [currentIndex, setCurrentIndex] = useState(0)

    useEffect(() => {
        // Fetch quotes from public/quotes.txt
        fetch('/quotes.txt')
            .then(res => res.text())
            .then(text => {
                const lines = text.split('\n').filter(line => line.trim() !== '')
                if (lines.length > 0) {
                    setQuotes(lines)
                }
            })
            .catch(err => console.error('Error fetching quotes:', err))
    }, [])

    useEffect(() => {
        if (quotes.length <= 1) return

        const timer = setInterval(() => {
            setCurrentIndex(prev => (prev + 1) % quotes.length)
        }, 30000) // 30 seconds

        return () => clearInterval(timer)
    }, [quotes])

    if (quotes.length === 0) return null

    return (
        <div className="relative h-20 flex items-center justify-center overflow-hidden px-6 text-center">
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
                    transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
                    className="flex flex-col items-center gap-3"
                >
                    <p className="text-white/55 font-extralight text-[clamp(0.65rem,2vw,0.9rem)] tracking-widest max-w-[95vw] md:max-w-5xl leading-relaxed italic whitespace-nowrap">
                        "{quotes[currentIndex].split('|')[0]?.trim()}"
                    </p>
                    {quotes[currentIndex].includes('|') && (
                        <p className="text-white/40 font-mono text-[9px] md:text-[10px] uppercase tracking-[0.3em] font-medium">
                            {quotes[currentIndex].split('|')[1]?.trim()}
                        </p>
                    )}
                </motion.div>
            </AnimatePresence>
        </div>
    )
}
