"use client"
import { motion } from 'framer-motion'
import { Smartphone, Download, Star } from 'lucide-react'

export default function AppDownload() {
  return (
    <section className="py-24 px-6 bg-midnight overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="glass rounded-3xl p-12 md:p-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-electric/10 rounded-full blur-3xl" />
          <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
              <h2 className="text-5xl font-black text-white mb-4">Travel Smarter with Our <span className="text-gold-gradient">App</span></h2>
              <p className="text-white/50 text-lg mb-8">Book on the go, get real-time updates, and manage your entire trip from your pocket.</p>
              <div className="flex flex-wrap gap-4 mb-8">
                {[{ label: '500K+', desc: 'Downloads' }, { label: '4.9★', desc: 'App Store' }, { label: '#1', desc: 'Travel App UK' }].map(stat => (
                  <div key={stat.label} className="glass rounded-xl px-5 py-3 text-center">
                    <div className="text-xl font-black text-gold">{stat.label}</div>
                    <div className="text-xs text-white/40">{stat.desc}</div>
                  </div>
                ))}
              </div>
              <div className="flex gap-4">
                <button className="flex items-center gap-3 bg-white text-black font-bold px-6 py-3 rounded-xl hover:bg-white/90 transition">
                  <Download className="w-5 h-5" />
                  App Store
                </button>
                <button className="flex items-center gap-3 glass text-white font-bold px-6 py-3 rounded-xl hover:bg-white/10 transition">
                  <Smartphone className="w-5 h-5" />
                  Google Play
                </button>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="flex justify-center">
              <div className="relative">
                <div className="w-64 h-96 bg-gradient-to-br from-electric to-gold rounded-3xl flex items-center justify-center shadow-2xl shadow-electric/30">
                  <div className="w-56 h-88 bg-ocean rounded-2xl flex flex-col items-center justify-center gap-4 p-6">
                    <Smartphone className="w-16 h-16 text-gold" />
                    <div className="text-white font-black text-xl text-center">Wanderlux App</div>
                    <div className="text-white/50 text-xs text-center">Coming Soon to App Store & Google Play</div>
                    <div className="flex gap-1">
                      {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 text-gold fill-gold" />)}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}