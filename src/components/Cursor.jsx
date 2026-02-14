import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function Cursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)
  const [hasMoved, setHasMoved] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
      if (!hasMoved) setHasMoved(true)
    }

    const handlePointerOver = (e) => {
      const target = e.target
      if (target.closest('a, button, [role="button"], input, textarea')) {
        setHovered(true)
      } else {
        setHovered(false)
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseover', handlePointerOver)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseover', handlePointerOver)
    }
  }, [hasMoved])

  return (
    <motion.div
      className="fixed top-0 left-0 w-8 h-8 rounded-full border border-white z-[9999] pointer-events-none mix-blend-difference"
      animate={{
        x: mousePosition.x - 16,
        y: mousePosition.y - 16,
        scale: hovered ? 2.5 : 1,
        borderWidth: hovered ? '1px' : '1px',
        backgroundColor: 'rgba(255, 255, 255, 0)',
        opacity: hasMoved ? 1 : 0,
      }}
      transition={{ type: 'spring', stiffness: 350, damping: 28, mass: 0.5 }}
    />
  )
}
