"use client"
import { motion } from 'framer-motion'

const categories = [
  { name: 'Beach', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80' },
  { name: 'Mountains', image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80' },
  { name: 'City Breaks', image: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=600&q=80' },
  { name: 'Adventure', image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=600&q=80' },
  { name: 'Luxury', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80' },
  { name: 'Honeymoon', image: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=600&q=80' },
]

export default function Categories() {
  return (
    <section className="py-24 px-6 bg-ocean">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="text-5xl font-black text-white mb-4">Travel by <span className="text-gold-gradient">Category</span></h2>
          <p className="text-white/50 text-lg">Find your perfect type of getaway</p>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="relative rounded-2xl overflow-hidden cursor-pointer h-40 group"
            >
              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="text-white font-bold text-sm">{cat.name}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}