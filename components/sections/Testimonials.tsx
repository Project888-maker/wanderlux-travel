"use client"
import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  { name: 'Sarah Mitchell', location: 'London, UK', dest: 'Bali, Indonesia', rating: 5, text: 'Wanderlux made our honeymoon absolutely perfect. Every detail was handled seamlessly, from flights to the overwater villa. Could not have asked for more!', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80' },
  { name: 'James Thornton', location: 'Manchester, UK', dest: 'Tokyo, Japan', rating: 5, text: 'Booked a last-minute trip to Tokyo and the whole process took under 10 minutes. Amazing deals and the 24/7 support team was incredibly helpful.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80' },
  { name: 'Emma Rodriguez', location: 'Edinburgh, UK', dest: 'Maldives', rating: 5, text: 'The Maldives trip was beyond my wildest dreams. Wanderlux found us a deal that saved over £400 compared to booking directly. Absolutely incredible service!', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80' },
]

export default function Testimonials() {
  return (
    <section className="py-24 px-6 bg-ocean">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-5xl font-black text-white mb-4">Loved by <span className="text-gold-gradient">Travelers</span></h2>
          <p className="text-white/50 text-lg">Real stories from real adventurers</p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-8 hover:border-white/20 transition-all duration-300 hover:-translate-y-1"
            >
              <Quote className="w-8 h-8 text-gold/50 mb-4" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-gold fill-gold" />
                ))}
              </div>
              <p className="text-white/70 text-sm leading-relaxed mb-6">{t.text}</p>
              <div className="flex items-center gap-3">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-gold/30" />
                <div>
                  <div className="text-white font-semibold text-sm">{t.name}</div>
                  <div className="text-white/40 text-xs">{t.location} • {t.dest}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}