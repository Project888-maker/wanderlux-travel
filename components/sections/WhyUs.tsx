"use client"
import { motion } from 'framer-motion'
import { Shield, Clock, CreditCard, Users } from 'lucide-react'

const features = [
  { icon: Shield, title: 'Best Price Guarantee', desc: 'Find a lower price? We will match it and give you an extra 10% off your booking.' },
  { icon: Clock, title: '24/7 Support', desc: 'Our travel experts are available around the clock to help with any questions or issues.' },
  { icon: CreditCard, title: 'Free Cancellation', desc: 'Plans change. Cancel most bookings for free up to 24 hours before your trip.' },
  { icon: Users, title: '10M+ Happy Travelers', desc: 'Join millions of satisfied customers who trust Wanderlux for their adventures.' },
]

export default function WhyUs() {
  return (
    <section className="py-24 px-6 bg-midnight">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-5xl font-black text-white mb-4">Why Choose <span className="text-gold-gradient">Wanderlux?</span></h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">We go beyond booking — we craft experiences</p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="glass rounded-2xl p-8 text-center group hover:border-gold/30 transition-all duration-300"
            >
              <div className="w-16 h-16 gold-gradient rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <f.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-white font-bold text-lg mb-3">{f.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}