import { Globe, Facebook, Twitter, Instagram, Youtube, Mail, Phone } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-midnight border-t border-white/10 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-5 gap-10 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Globe className="w-7 h-7 text-gold" />
              <span className="text-2xl font-black text-white">Wander<span className="text-gold-gradient">lux</span></span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6">Your premium travel companion. Discover extraordinary destinations, book seamlessly, and create memories that last a lifetime.</p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <button key={i} className="w-9 h-9 glass rounded-lg flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition">
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>
          {[
            { title: 'Explore', links: ['Flights', 'Hotels', 'Car Rentals', 'Experiences', 'Cruises'] },
            { title: 'Destinations', links: ['Europe', 'Asia', 'Americas', 'Middle East', 'Africa'] },
            { title: 'Support', links: ['Help Center', 'Contact Us', 'Cancellation Policy', 'Travel Insurance', 'Sitemap'] }
          ].map(col => (
            <div key={col.title}>
              <h4 className="text-white font-semibold mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map(link => (
                  <li key={link}><a href="#" className="text-white/50 hover:text-white text-sm transition">{link}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">© 2024 Wanderlux. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-white/40 hover:text-white text-sm transition">Privacy Policy</a>
            <a href="#" className="text-white/40 hover:text-white text-sm transition">Terms of Service</a>
            <a href="#" className="text-white/40 hover:text-white text-sm transition">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}