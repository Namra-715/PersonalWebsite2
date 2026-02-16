import React from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import ImagePlaceholder from './ImagePlaceholder'
import ScrollReveal from './ScrollReveal'

const FEATURED = [
  { id: 'f1', title: 'Avenue Studio', category: 'Creative Direction', year: '2024', desc: 'Developing a unique visual identity for a global creative collective.' },
  { id: 'f2', title: 'Mono OS', category: 'Interface Design', year: '2023', desc: 'A minimal operating system interface built for focus and speed.' },
  { id: 'f3', title: 'Slate Goods', category: 'Brand Identity', year: '2024', desc: 'Crafting the future of physical products through digital precision.' },
  { id: 'f4', title: 'Ether Cloud', category: 'Digital Product', year: '2023', desc: 'Architecting high-performance infrastructure for next-gen apps.' },
]

export default function FeaturedWork() {
  return (
    <section id="work" className="pt-20 lg:pt-32 pb-40 lg:pb-64 px-6 lg:px-16 bg-brand-dark">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="mb-32 pt-12 snap-start snap-stop-always">
          <ScrollReveal>
            <span className="text-metallic-gold text-[9px] tracking-[0.4em] uppercase mb-8 block font-bold">
              02 / Work (Experience, projects)
            </span>
            <h2 className="font-display font-medium text-display-xl tracking-tight text-white/60">
              <span className="text-metallic-gold">Structural</span> <span className="text-white font-serif italic">Clarity.</span>
            </h2>
          </ScrollReveal>
        </div>

        <div className="space-y-64 md:space-y-96">
          {FEATURED.map((project, i) => (
            <ProjectRow key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectRow({ project, index }) {
  const isEven = index % 2 === 0
  const ref = React.useRef(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })

  const yImage = useTransform(scrollYProgress, [0, 1], [-100, 100])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

  return (
    <motion.div ref={ref} style={{ opacity }} className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} items-start gap-20 lg:gap-32 snap-start snap-stop-always min-h-screen scroll-mt-40`}>
      {/* Sharp Image Container */}
      <div className="w-full md:w-[60%] lg:w-[65%] order-2 md:order-none">
        <div className="relative aspect-[16/10] overflow-hidden bg-brand-surface rounded-[2px] border border-white/5">
          <motion.div style={{ y: yImage }} className="h-full scale-125">
            <ImagePlaceholder
              aspectRatio="16/10"
              variant="card"
              className="w-full h-full grayscale group-hover:grayscale-0 transition-all duration-1000 object-cover opacity-60 group-hover:opacity-100"
            />
          </motion.div>
        </div>
      </div>

      {/* Asymmetric Text */}
      <div className="w-full md:w-[35%] lg:w-[30%] space-y-12 md:pt-32">
        <ScrollReveal x={isEven ? 50 : -50}>
          <div className="space-y-8">
            <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.4em]">
              <span className="text-white/40 font-mono">0{index + 1}</span>
              <span className="w-8 h-[1px] bg-white/10" />
              <span className="text-metallic-blue font-bold underline underline-offset-[10px] decoration-brand-accent/30">{project.category}</span>
              <span className="font-serif italic text-white/40 lowercase tracking-normal text-lg ml-auto">{project.year}</span>
            </div>
            <h3 className="font-display font-medium text-5xl text-white tracking-tighter uppercase leading-[0.9]">
              {project.title.split(' ')[0]} <span className="text-white/30 font-light">{project.title.split(' ').slice(1).join(' ')}</span>
            </h3>
            <p className="text-white/80 text-sm font-light leading-relaxed max-w-[280px]">
              {project.desc}
            </p>
          </div>

          <div className="pt-16 border-t border-white/5 flex items-center justify-between group cursor-pointer">
            <span className="text-[9px] font-medium uppercase tracking-[0.4em] text-white/40 group-hover:text-white transition-colors">Case Study</span>
            <div className="w-8 h-8 rounded-full border border-white/5 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 9L9 1M9 1H1M9 1V9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </motion.div>
  )
}
