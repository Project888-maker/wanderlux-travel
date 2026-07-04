"use client"
import { motion } from 'framer-motion'
import { MapPin, ArrowRight } from 'lucide-react'

const destinations = [
  { city: 'Paris', country: 'France', price: '£299', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80', tag: 'Most Popular' },
  { city: 'Bali', country: 'Indonesia', price: '£549', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80', tag: 'Trending' },
  { city: 'Dubai', country: 'UAE', price: '£399', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80', tag: 'Luxury' },
  { city: 'New York', country: 'USA', price: '£449', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80', tag: 'City Break' },
  { city: 'Tokyo', country: 'Japan', price: '£699', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80', tag: 'Culture' },
  { city: 'Maldives', country: 'Indian Ocean', price: '£899', image: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&q=80', tag: 'Paradise' },
]

export default function Destinations() {
  return (
    <section id="destinations" className="py-24 px-6 bg-ocean">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 text-sm text-white/60 mb-4">
            <MapPin className="w-4 h-4 text-gold" />
            Popular Destinations
          </div>
          <h2 className="text-5xl font-black text-white mb-4">Where Will You <span className="text-gold-gradient">Go Next?</span></h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">Handpicked destinations loved by millions of travelers worldwide</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((dest, i) => (
            <motion.div
              key={dest.city}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="destination-card group relative rounded-2xl overflow-hidden cursor-pointer h-72"
            >
              <img src={dest.image} alt={dest.city} className="w-full h-full object-cover transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="destination-overlay absolute inset-0 bg-electric/30 opacity-0 transition-opacity duration-300" />
              <div className="absolute top-4 left-4">
                <span className="gold-gradient text-white text-xs font-bold px-3 py-1 rounded-full">{dest.tag}</span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-end justify-between">
                  <div>
                    <h3 className="text-2xl font-black text-white">{dest.city}</h3>
                    <div className="flex items-center gap-1 text-white/70 text-sm">
                      <MapPin className="w-3 h-3" />
                      {dest.country}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-white/50">From</div>
                    <div className="text-xl font-black text-gold">{dest.price}</div>
                  </div>
                </div>
                <button className="mt-3 w-full glass text-white text-sm font-semibold py-2.5 rounded-xl flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white/20">
                  Explore <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}