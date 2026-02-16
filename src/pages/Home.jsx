import React, { useEffect } from 'react'
import HeroClassy from '../components/HeroClassy'
import FeaturedWork from '../components/FeaturedWork'
import AboutClassy from '../components/AboutClassy'
import ContactClassy from '../components/ContactClassy'
import FooterClassy from '../components/FooterClassy'

export default function Home() {
    useEffect(() => {
        // Force direct scroll restoration to manual to prevent jumps on reload
        if (window.history.scrollRestoration) {
            window.history.scrollRestoration = 'manual'
        }
        window.scrollTo(0, 0)
    }, [])

    return (
        <div className="snap-y snap-mandatory scroll-smooth w-full">
            <HeroClassy />
            <AboutClassy />
            <FeaturedWork />
            <ContactClassy />
            <FooterClassy />
        </div>
    )
}
