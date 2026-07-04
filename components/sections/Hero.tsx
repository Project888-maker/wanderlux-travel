"use client"
import { useState } from 'react'
import { Search, MapPin, Calendar, Users, Plane, Hotel, Star } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Hero() {
  const [activeTab, setActiveTab] = useState('flights')

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <iframe
          className="absolute inset-0 w-full h-full object-cover scale-150"
          src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1&mute=1&loop=1&playlist=dQw4w9WgXcQ&controls=0&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1"
          allow="autoplay; encrypted-media"
          style={{ border: 'none', pointerEvents: 'none' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ocean/70 via-ocean/50 to-ocean" />
      </div>

      {/* Fallback background */}
      <div className="absolute inset-0 z-0" style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1920&q=80')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }} />
      <div className="absolute inset-0 bg-gradient-to-b from-ocean/60 via-ocean/40 to-ocean z-[1]" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 text-center pt-24">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 text-sm text-white/70 mb-8">
            <Star className="w-4 h-4 text-gold fill-gold" />
            <span>Rated #1 Travel Platform 2024</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-white mb-6 leading-none tracking-tight">
            Discover Your
            <br />
            <span className="text-gold-gradient">Next Adventure</span>
          </h1>
          <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto">From hidden gems to iconic landmarks — find, book, and experience the world's most extraordinary destinations.</p>
        </motion.div>

        {/* Search Box */}
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="glass rounded-2xl p-6 max-w-4xl mx-auto">
          {/* Tabs */}
          <div className="flex gap-2 mb-6">
            {[{ id: 'flights', icon: Plane, label: 'Flights' }, { id: 'hotels', icon: Hotel, label: 'Hotels' }, { id: 'experiences', icon: Star, label: 'Experiences' }].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  activeTab === tab.id ? 'gold-gradient text-white' : 'text-white/60 hover:text-white hover:bg-white/10'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Fields */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <div className="md:col-span-1 bg-white/10 rounded-xl px-4 py-3 flex items-center gap-3">
              <MapPin className="w-5 h-5 text-gold flex-shrink-0" />
              <div>
                <div className="text-xs text-white/40">From</div>
                <input className="bg-transparent text-white text-sm font-medium w-full outline-none placeholder-white/30" placeholder="London, UK" />
              </div>
            </div>
            <div className="md:col-span-1 bg-white/10 rounded-xl px-4 py-3 flex items-center gap-3">
              <MapPin className="w-5 h-5 text-electric flex-shrink-0" />
              <div>
                <div className="text-xs text-white/40">To</div>
                <input className="bg-transparent text-white text-sm font-medium w-full outline-none placeholder-white/30" placeholder="Anywhere" />
              </div>
            </div>
            <div className="md:col-span-1 bg-white/10 rounded-xl px-4 py-3 flex items-center gap-3">
              <Calendar className="w-5 h-5 text-gold flex-shrink-0" />
              <div>
                <div className="text-xs text-white/40">Dates</div>
                <input className="bg-transparent text-white text-sm font-medium w-full outline-none placeholder-white/30" placeholder="Add dates" />
              </div>
            </div>
            <button className="gold-gradient text-white font-bold px-6 py-3 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition shadow-lg shadow-yellow-500/20">
              <Search className="w-5 h-5" />
              Search
            </button>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.6 }} className="flex flex-wrap justify-center gap-8 mt-12">
          {[{ num: '10M+', label: 'Happy Travelers' }, { num: '500+', label: 'Destinations' }, { num: '50K+', label: 'Hotels' }, { num: '4.9★', label: 'Average Rating' }].map(stat => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-black text-gold">{stat.num}</div>
              <div className="text-sm text-white/50">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}