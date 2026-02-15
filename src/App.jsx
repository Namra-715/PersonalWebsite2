import React, { useEffect } from 'react'
import Cursor from './components/Cursor'
import NavSticky from './components/NavSticky'
import HeroClassy from './components/HeroClassy'
import FeaturedWork from './components/FeaturedWork'
import AboutClassy from './components/AboutClassy'
import ContactClassy from './components/ContactClassy'
import FooterClassy from './components/FooterClassy'

export default function App() {
  useEffect(() => {
    // Force direct scroll restoration to manual to prevent jumps on reload
    if (window.history.scrollRestoration) {
      window.history.scrollRestoration = 'manual'
    }
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="min-h-screen bg-brand-dark text-brand-white selection:bg-white selection:text-black">
      <Cursor />
      <NavSticky />
      <HeroClassy />
      <FeaturedWork />
      <AboutClassy />
      <ContactClassy />
      <FooterClassy />
    </div>
  )
}
