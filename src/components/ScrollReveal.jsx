import React from 'react'
import { motion } from 'framer-motion'

export default function ScrollReveal({ children, delay = 0, width = "100%", className = "" }) {
    return (
        <div style={{ position: "relative", width, overflow: "hidden" }} className={className}>
            <motion.div
                initial={{ opacity: 0, y: 75 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay, ease: [0.21, 1.11, 0.81, 0.99] }}
            >
                {children}
            </motion.div>
        </div>
    )
}
