import React from 'react'

/** Minimal placeholder; replace with <img> when you have assets. See PHOTOS.md. */
export default function ImagePlaceholder({ aspectRatio = '16/10', variant = 'default', className = '' }) {
  const variants = {
    default: 'from-cyan-500/10 via-brand-surface to-purple-500/10',
    hero: 'from-cyan-500/20 via-brand-surface to-brand-purple/10',
    featured: 'from-cyan-500/15 to-brand-purple/15',
    card: 'from-cyan-500/10 to-brand-purple/10',
  }
  return (
    <div
      className={`relative overflow-hidden bg-brand-surface border border-brand-border bg-gradient-to-br ${variants[variant] || variants.default} ${className}`}
      style={{ aspectRatio }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 via-transparent to-transparent" />
    </div>
  )
}
