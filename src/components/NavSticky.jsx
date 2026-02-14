import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'Story' },
  { id: 'services', label: 'Services' },
]

export default function NavSticky() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-700 pointer-events-none py-4 ${scrolled ? 'bg-brand-dark/70 backdrop-blur-xl' : ''
      }`}>
      <div className="flex items-center justify-between px-12">
        {/* Left Placeholder (To keep links centered) */}
        <div className="flex-1 lg:flex hidden" />

        <motion.nav
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
          className={`flex items-center pointer-events-auto transition-all duration-500 ${scrolled ? 'opacity-100' : 'opacity-70'
            }`}
        >
          <ul className="flex items-center gap-2 p-1">
            {LINKS.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => scrollTo(link.id)}
                  className="px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] text-white/70 hover:text-white transition-all duration-500"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </motion.nav>

        {/* Right Side: CTA */}
        <div className="flex-1 flex justify-end pointer-events-auto">
          <button
            onClick={() => scrollTo('contact')}
            className="border border-white/20 text-white px-6 py-2 rounded-[2px] text-[10px] font-extrabold uppercase tracking-[0.3em] hover:bg-white hover:text-black hover:border-white transition-all duration-500"
          >
            Connect
          </button>
        </div>
      </div>
    </div>
  )
}
