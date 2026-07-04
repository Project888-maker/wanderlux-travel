import Navbar from '../components/Navbar'
import Hero from '../components/sections/Hero'
import Destinations from '../components/sections/Destinations'
import Deals from '../components/sections/Deals'
import Categories from '../components/sections/Categories'
import WhyUs from '../components/sections/WhyUs'
import Testimonials from '../components/sections/Testimonials'
import AppDownload from '../components/sections/AppDownload'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-ocean">
      <Navbar />
      <Hero />
      <Destinations />
      <Deals />
      <Categories />
      <WhyUs />
      <Testimonials />
      <AppDownload />
      <Footer />
    </main>
  )
}