import React, { createContext, useContext, useState, useEffect } from 'react'

const AnimationContext = createContext()

export function AnimationProvider({ children }) {
    const [hasPlayed, setHasPlayed] = useState(false)

    const markAsPlayed = () => setHasPlayed(true)

    return (
        <AnimationContext.Provider value={{ hasPlayed, markAsPlayed }}>
            {children}
        </AnimationContext.Provider>
    )
}

export function useAnimation() {
    const context = useContext(AnimationContext)
    if (context === undefined) {
        throw new Error('useAnimation must be used within an AnimationProvider')
    }
    return context
}
