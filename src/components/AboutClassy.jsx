import React from 'react'
import ImagePlaceholder from './ImagePlaceholder'
import ScrollReveal from './ScrollReveal'

const SERVICES = [
  'Interface Design', 'Brand Systems', 'Web Architecture', 'Visual Direction'
]

export default function AboutClassy() {
  return (
    <section id="about" className="section-spacing bg-brand-surface border-y border-white/5 overflow-hidden snap-start">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-24 lg:gap-40">
          <div id="services" className="lg:col-span-12 mb-24 scroll-mt-32">
            <ScrollReveal>
              <span className="text-brand-red text-[9px] tracking-[0.4em] uppercase mb-8 block font-bold">
                02 / Philosophy & Services
              </span>
              <h2 className="font-display font-medium text-display-xl tracking-tight text-white/50">
                Functional <span className="text-white font-serif italic">Aesthetics.</span>
              </h2>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-5">
            <ScrollReveal delay={0.2}>
              <div className="space-y-12">
                <p className="text-white/60 text-xl md:text-2xl leading-relaxed font-light border-l border-brand-red/35 pl-12">
                  Studying the intersection of <span className="text-white font-medium italic">form</span>, function, and absolute <span className="text-brand-red font-serif italic text-3xl">reduction.</span>
                  <br /><br />
                  My goal is to create <span className="text-white/90">digital artifacts</span> that withstand the test of time through <span className="underline decoration-brand-red/50 underline-offset-[12px]">structural purity.</span>
                </p>
                <div className="flex flex-wrap gap-4 pt-8">
                  {SERVICES.map(s => (
                    <span key={s} className="px-5 py-2 border border-white/20 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] text-white/70">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-7">
            <ScrollReveal delay={0.4} x={50}>
              <div className="relative group w-full">
                <div className="aspect-[16/9] overflow-hidden rounded-[2px] border border-white/10 bg-brand-dark">
                  <ImagePlaceholder variant="card" aspectRatio="16/9" className="w-full h-full grayscale group-hover:scale-105 transition-all duration-1000 object-cover opacity-60 group-hover:opacity-90" />
                </div>
                <div className="absolute -bottom-8 -left-8 bg-brand-dark p-8 rounded-[2px] border border-brand-red/60 shadow-premium-lg">
                  <div className="flex items-center gap-6">
                    <span className="font-display font-extrabold text-4xl text-metallic-red tracking-tighter">08+</span>
                    <span className="text-[10px] text-white/70 uppercase tracking-[0.2em] font-bold leading-tight">Years <br /> Experience</span>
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
