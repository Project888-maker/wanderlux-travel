"use client"
import { useState, useEffect } from 'react'
import { Menu, X, Globe, Search, User, Heart } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      scrolled ? 'glass border-b border-white/10 py-3' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Globe className="w-7 h-7 text-gold" />
          <span className="text-2xl font-black text-white">Wander<span className="text-gold-gradient">lux</span></span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          {['Flights', 'Hotels', 'Experiences', 'Deals'].map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} className="text-white/70 hover:text-white text-sm font-medium transition-colors duration-200">{link}</a>
          ))}
        </div>
        <div className="hidden md:flex items-center gap-4">
          <button className="text-white/70 hover:text-white transition"><Heart className="w-5 h-5" /></button>
          <button className="text-white/70 hover:text-white transition"><User className="w-5 h-5" /></button>
          <button className="gold-gradient text-white font-semibold text-sm px-5 py-2.5 rounded-xl hover:opacity-90 transition">Sign In</button>
        </div>
        <button onClick={() => setOpen(!open)} className="md:hidden text-white">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      {open && (
        <div className="md:hidden glass border-t border-white/10 px-6 py-4 space-y-3">
          {['Flights', 'Hotels', 'Experiences', 'Deals'].map(link => (
            <a key={link} href={`#${link.toLowerCase()}`} className="block text-white/70 hover:text-white py-2 text-sm font-medium">{link}</a>
          ))}
          <button className="w-full gold-gradient text-white font-semibold text-sm px-5 py-3 rounded-xl mt-2">Sign In</button>
        </div>
      )}
    </nav>
  )
}