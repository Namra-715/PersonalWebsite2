import React from 'react'
import ImagePlaceholder from './ImagePlaceholder'
import ScrollReveal from './ScrollReveal'



export default function AboutClassy() {
  return (
    <section id="about" className="min-h-screen flex flex-col justify-center px-6 lg:px-16 pt-10 lg:pt-12 bg-brand-surface border-y border-white/5 overflow-hidden snap-start">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-x-24 lg:gap-x-40 gap-y-2 lg:gap-y-4">
          <div id="services" className="lg:col-span-12 mb-6 scroll-mt-32">
            <ScrollReveal>
              <span className="text-brand-red text-[9px] tracking-[0.4em] uppercase mb-4 block font-bold">
                0 1 / get to know me
              </span>
              <h2 className="font-display font-medium text-display-xl tracking-tight text-white/50">
                <span className="text-metallic-red">About</span> <span className="text-white font-serif italic">Me.</span>
              </h2>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-5">
            <ScrollReveal delay={0.2}>
              <div className="space-y-12">
                <p className="text-white/60 text-lg md:text-[22px] leading-relaxed font-light border-l border-brand-red/35 pl-12">
                  Hello! I’m a CS master’s student at <span className="text-brand-red font-medium">Cornell University</span>, originally from Ahmedabad, India. Currently I am building my foundation in <span className="text-white font-medium italic">software development</span>, systems security, and AI through exciting coursework and <a href="#work" className="text-white font-medium italic underline decoration-white underline-offset-4 transition-colors">projects</a>.
                  <br /><br />
                  I'm also interested in <span className="text-brand-red font-serif italic text-3xl">finance</span>, startups, and <span className="text-white font-medium italic">business</span> and am curious to learn more.
                  <br /><br />
                  Outside of work, I love <span className="text-brand-red font-serif italic text-3xl">travelling</span> to new places and am an avid <span className="text-brand-red font-serif italic text-3xl">football</span> fan (Ohhh Kevin De Bruyne...!).
                </p>

              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-4 lg:col-start-6 lg:-mt-32 lg:max-w-[93%]">
            <ScrollReveal delay={0.4} x={50}>
              <div className="relative group w-full">
                <div className="h-[540px] overflow-hidden rounded-[2px] border border-white/10 bg-brand-surface">
                  <img
                    src="/profile-light.JPG"
                    alt="Namra"
                    className="w-full h-full group-hover:scale-105 transition-all duration-1000 object-cover"
                  />
                </div>
                <div className="absolute -bottom-8 -left-8 bg-brand-surface pl-9 pr-7 pt-6 pb-10 rounded-[2px] border border-brand-red/60 shadow-premium-lg">
                  <div className="flex items-center gap-6">
                    <svg width="0" height="0">
                      <defs>
                        <linearGradient id="metallic-red-gradient" x1="100%" y1="100%" x2="0%" y2="0%">
                          <stop offset="0%" stopColor="#2d0808" />
                          <stop offset="45%" stopColor="#b02a2a" />
                          <stop offset="50%" stopColor="#ff9f9f" />
                          <stop offset="55%" stopColor="#b02a2a" />
                          <stop offset="100%" stopColor="#2d0808" />
                        </linearGradient>
                      </defs>
                    </svg>

                    {/* Instagram */}
                    <a href="#" className="group/icon transition-transform hover:scale-110">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" fill="url(#metallic-red-gradient)" />
                      </svg>
                    </a>

                    {/* LinkedIn */}
                    <a href="#" className="group/icon transition-transform hover:scale-110">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="2" y="2" width="20" height="20" rx="4" stroke="url(#metallic-red-gradient)" strokeWidth="1.5" />
                        <path d="M8.5 10H6v7h2.5V10zM7.25 9.125A1.375 1.375 0 1 0 7.25 6.375a1.375 1.375 0 0 0 0 2.75zM18 17h-2.5v-3.75c0-1.125-.875-1.5-1.5-1.5-.75 0-1.25.5-1.25 1.5V17H10.25V10h2.5v1.125c.375-.625 1.125-1.125 2.25-1.125 1.625 0 3 1.25 3 3.5V17z" fill="url(#metallic-red-gradient)" />
                      </svg>
                    </a>

                    {/* Mail */}
                    <a href="#" className="group/icon transition-transform hover:scale-110">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" fill="url(#metallic-red-gradient)" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
