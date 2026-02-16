import React from 'react'
import ImagePlaceholder from './ImagePlaceholder'
import ScrollReveal from './ScrollReveal'

const SERVICES = [
  'Interface Design', 'Brand Systems', 'Web Architecture', 'Visual Direction'
]

export default function AboutClassy() {
  return (
    <section id="about" className="pt-16 lg:pt-28 pb-40 lg:pb-64 px-6 lg:px-16 bg-brand-surface border-y border-white/5 overflow-hidden snap-start">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-x-24 lg:gap-x-40 gap-y-2 lg:gap-y-4">
          <div id="services" className="lg:col-span-12 mb-12 scroll-mt-32">
            <ScrollReveal>
              <span className="text-brand-red text-[9px] tracking-[0.4em] uppercase mb-8 block font-bold">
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
                  Outside of work, I love <span className="text-brand-red font-serif italic text-3xl">travelling</span> to new places and am an avid <span className="text-brand-red font-serif italic text-3xl">football</span> fan ("Ohhh Kevin De Bruyne...!").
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
                <div className="absolute -bottom-8 -left-8 bg-brand-surface p-8 rounded-[2px] border border-brand-red/60 shadow-premium-lg">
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
