"use client"
import { motion } from 'framer-motion'
import { Star, MapPin, Tag } from 'lucide-react'

const deals = [
  { name: 'Burj Al Arab', location: 'Dubai, UAE', stars: 5, original: '£850', price: '£520', image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=600&q=80', badge: '39% OFF' },
  { name: 'Santorini Suites', location: 'Santorini, Greece', stars: 5, original: '£620', price: '£390', image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&q=80', badge: '37% OFF' },
  { name: 'Overwater Villa', location: 'Maldives', stars: 5, original: '£1200', price: '£799', image: 'https://images.unsplash.com/photo-1439130490301-25e322d88054?w=600&q=80', badge: '33% OFF' },
  { name: 'Tokyo Palace Hotel', location: 'Tokyo, Japan', stars: 4, original: '£380', price: '£249', image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80', badge: '34% OFF' },
  { name: 'Paris Grand Hotel', location: 'Paris, France', stars: 5, original: '£490', price: '£320', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80', badge: '35% OFF' },
]

export default function Deals() {
  return (
    <section id="deals" className="py-24 px-6 bg-midnight">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="flex items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 text-sm text-white/60 mb-4">
              <Tag className="w-4 h-4 text-gold" />
              Hot Deals
            </div>
            <h2 className="text-5xl font-black text-white">Exclusive <span className="text-gold-gradient">Hotel Deals</span></h2>
          </div>
          <button className="hidden md:flex items-center gap-2 text-electric hover:text-white transition text-sm font-semibold">View All Deals <Star className="w-4 h-4" /></button>
        </motion.div>

        <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
          {deals.map((deal, i) => (
            <motion.div
              key={deal.name}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="flex-shrink-0 w-72 glass rounded-2xl overflow-hidden group hover:border-white/20 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative h-48 overflow-hidden">
                <img src={deal.image} alt={deal.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-black px-2.5 py-1 rounded-lg">{deal.badge}</div>
              </div>
              <div className="p-5">
                <h3 className="text-white font-bold mb-1">{deal.name}</h3>
                <div className="flex items-center gap-1 text-white/50 text-xs mb-3">
                  <MapPin className="w-3 h-3" />{deal.location}
                </div>
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: deal.stars }).map((_, j) => (
                    <Star key={j} className="w-3.5 h-3.5 text-gold fill-gold" />
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-white/30 line-through text-sm">{deal.original}</span>
                    <div className="text-2xl font-black text-emerald-400">{deal.price}</div>
                  </div>
                  <button className="gold-gradient text-white text-sm font-bold px-4 py-2 rounded-xl hover:opacity-90 transition">Book Now</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}