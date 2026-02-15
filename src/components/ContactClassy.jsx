import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import ScrollReveal from './ScrollReveal'

export default function ContactClassy() {
  const formRef = useRef()
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const sendEmail = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      setTimeout(() => {
        setSent(true)
        setLoading(false)
      }, 1500)
    } catch (error) {
      console.error(error)
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="py-32 bg-brand-dark px-6 relative overflow-hidden snap-start scroll-mt-[-24px]">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div>
            <ScrollReveal>
              <span className="text-metallic-gold text-[9px] tracking-[0.4em] uppercase mb-10 block font-bold">
                04 / Connection
              </span>
              <h2 className="font-display font-medium text-display-xl tracking-tight text-white mb-20">
                Initiate Dialogue.
              </h2>
              <div className="space-y-24 group cursor-pointer">
                <a href="mailto:hello@namra.dev" className="block border-l border-brand-gold/20 pl-12 group">
                  <span className="text-white/60 text-[10px] uppercase tracking-[0.3em] font-bold mb-4 block">Direct Email</span>
                  <span className="text-3xl lg:text-5xl font-display font-bold text-white tracking-tighter uppercase transition-colors group-hover:text-white/40">hello@namra.dev</span>
                </a>
                <div className="flex gap-20 pt-16 border-t border-white/5">
                  {['LinkedIn', 'X (Twitter)', 'Dribbble'].map(link => (
                    <a key={link} href="#" className="text-brand-gold text-[10px] font-bold uppercase tracking-[0.3em] hover:text-brand-gold/60 transition-colors">
                      {link}
                    </a>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.2} x={50}>
            <div className="bg-brand-surface p-6 lg:p-8 rounded-[2px] border border-white/5 relative shadow-premium-lg max-w-md mx-auto lg:ml-0">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-32"
                >
                  <h3 className="font-display font-bold text-3xl text-white mb-8 tracking-tighter uppercase">Confirmed.</h3>
                  <p className="text-white/30 text-[10px] uppercase tracking-[0.2em] font-bold">Response incoming / Q1 2024</p>
                </motion.div>
              ) : (
                <form ref={formRef} onSubmit={sendEmail} className="space-y-7">
                  <div className="space-y-4">
                    <label className="text-[9px] text-white/60 uppercase tracking-[0.4em] font-bold ml-1">Identity</label>
                    <input
                      type="text"
                      name="user_name"
                      required
                      placeholder="Your Full Name"
                      className="w-full bg-transparent border-b border-white/10 py-5 px-2 text-white placeholder:text-white/10 focus:outline-none focus:border-white transition-all font-light"
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="text-[9px] text-white/60 uppercase tracking-[0.4em] font-bold ml-1">Coordinates</label>
                    <input
                      type="email"
                      name="user_email"
                      required
                      placeholder="hello@domain.com"
                      className="w-full bg-transparent border-b border-white/10 py-5 px-2 text-white placeholder:text-white/10 focus:outline-none focus:border-white transition-all font-light"
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="text-[9px] text-white/60 uppercase tracking-[0.4em] font-bold ml-1">Inquiry Details</label>
                    <textarea
                      name="message"
                      required
                      rows="4"
                      placeholder="Brief overview of your project vision..."
                      className="w-full bg-transparent border-b border-white/10 py-6 px-2 text-white placeholder:text-white/10 focus:outline-none focus:border-white transition-all font-light resize-none"
                    />
                  </div>
                  <div className="flex justify-center mt-8">
                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-block px-10 py-3 rounded-[2px] bg-gradient-to-br from-neutral-900 to-[#020202] text-brand-gold border border-brand-gold/15 font-extrabold text-[10px] uppercase tracking-[0.3em] hover:bg-none hover:bg-brand-gold hover:text-black hover:border-brand-gold active:scale-[0.98] transition-all duration-500 shadow-2xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]"
                    >
                      {loading ? '// PROCESSING...' : 'SEND INQUIRY'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
