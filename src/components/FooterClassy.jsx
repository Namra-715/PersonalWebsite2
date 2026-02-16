import React from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'

const FOOTER_LINKS = [
  { label: 'Work', id: 'work' },
  { label: 'About Me', id: 'about' },
  { label: 'Connect', id: 'contact' },
]

const SOCIAL = [
  { label: 'X (Twitter)', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'Instagram', href: '#' },
  { label: 'Dribbble', href: '#' },
]

export default function FooterClassy() {
  const navigate = useNavigate()
  const location = useLocation()

  const handleNavClick = (id) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: id } })
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="py-24 px-6 lg:px-16 bg-brand-dark border-t border-white/5 snap-start">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid md:grid-cols-12 gap-16 md:gap-8 items-start">
          <div className="md:col-span-4">
            <span className="font-display font-bold text-xl text-white tracking-tight uppercase">NAMRA &nbsp; SHAH.</span>
            <p className="text-white/30 text-[9px] font-bold uppercase tracking-[0.3em] mt-8 max-w-xs leading-loose">
              Designing digital artifacts <br /> through structural clarity <br /> and precision.
            </p>
          </div>

          <div className="md:col-span-8 flex flex-wrap md:justify-start gap-x-32 gap-y-16 lg:pl-8">
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold mb-12">
                <span className="relative inline-block pb-1">
                  <span className="bg-gradient-to-br from-white via-gray-400 to-gray-600 bg-clip-text text-transparent">Structure</span>
                  <div className="absolute left-0 bottom-0 w-full h-[1px] bg-gradient-to-r from-white via-gray-400 to-gray-600 opacity-80" />
                </span>
              </h4>
              <ul className="space-y-6">
                {FOOTER_LINKS.map(link => (
                  <li key={link.id}>
                    <button
                      onClick={() => handleNavClick(link.id)}
                      className="text-white/40 text-[10px] font-bold uppercase tracking-[0.3em] hover:text-white transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold mb-12">
                <span className="relative inline-block pb-1">
                  <span className="bg-gradient-to-br from-white via-gray-400 to-gray-600 bg-clip-text text-transparent">Personal</span>
                  <div className="absolute left-0 bottom-0 w-full h-[1px] bg-gradient-to-r from-white via-gray-400 to-gray-600 opacity-80" />
                </span>
              </h4>
              <ul className="space-y-6">
                {['Photos', 'Reads', 'Music'].map(item => (
                  <li key={item}>
                    <Link
                      to="/personal"
                      className="text-white/40 text-[10px] font-bold uppercase tracking-[0.3em] hover:text-white transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold mb-12">
                <span className="relative inline-block pb-1">
                  <span className="bg-gradient-to-br from-white via-gray-400 to-gray-600 bg-clip-text text-transparent">Connect</span>
                  <div className="absolute left-0 bottom-0 w-full h-[1px] bg-gradient-to-r from-white via-gray-400 to-gray-600 opacity-80" />
                </span>
              </h4>
              <ul className="space-y-6">
                {SOCIAL.map(link => (
                  <li key={link.label}>
                    <a href={link.href} className="text-white/40 text-[10px] font-bold uppercase tracking-[0.3em] hover:text-white transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-32 pt-10 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-6">
          <p className="text-white/10 text-[8px] uppercase tracking-[0.4em] font-mono">
            &copy; 2026 Namra Shah.
          </p>
        </div>
      </div>
    </footer>
  )
}
