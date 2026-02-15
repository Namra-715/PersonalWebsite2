import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'Story' },
  { id: 'services', label: 'Services' },
]

export default function NavSticky() {
  const [isScrolling, setIsScrolling] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    let scrollTimeout

    const onScroll = () => {
      setIsScrolling(true)
      clearTimeout(scrollTimeout)
      scrollTimeout = setTimeout(() => {
        setIsScrolling(false)
      }, 150)
    }

    window.addEventListener('scroll', onScroll)

    // Intersection Observer for active sections
    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px', // Center-screen triggers
      threshold: 0
    }

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)
    const elements = ['hero', 'work', 'about', 'services'].map(id => document.getElementById(id)).filter(el => el)
    elements.forEach(el => observer.observe(el))

    return () => {
      window.removeEventListener('scroll', onScroll)
      elements.forEach(el => observer.unobserve(el))
    }
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-700 pointer-events-none pb-4 pt-6 ${isScrolling
      ? 'bg-[#050505]/60 backdrop-blur-xl border-b border-white/5 py-4'
      : 'bg-transparent backdrop-blur-none border-transparent py-8'
      }`}>
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.8, ease: [0.19, 1, 0.22, 1] }}
        className="flex items-center justify-between px-12"
      >
        {/* Left Placeholder (To keep links centered) */}
        <div className="flex-1 lg:flex hidden" />

        <nav className="flex items-center pointer-events-auto transition-all duration-500 opacity-100">
          <ul className="flex items-center gap-2 p-1">
            {LINKS.map((link) => (
              <li key={link.id} className="relative">
                <button
                  onClick={() => scrollTo(link.id)}
                  className={`px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] transition-all duration-500 ${activeSection === link.id ? 'text-white' : 'text-white/70 hover:text-white'
                    }`}
                >
                  {link.label}
                </button>
                {activeSection === link.id && (
                  <motion.div
                    layoutId="navbar-active-link"
                    className="absolute bottom-0 left-6 right-6 h-[1px] bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)] z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Side: CTA */}
        <div className="flex-1 flex justify-end pointer-events-auto">
          <button
            onClick={() => scrollTo('contact')}
            className="border border-white/20 text-white px-6 py-2 rounded-[2px] text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-white hover:text-black hover:border-white transition-all duration-500"
          >
            Connect
          </button>
        </div>
      </motion.div>
    </div>
  )
}
