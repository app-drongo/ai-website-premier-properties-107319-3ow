import Hero from '@/components/sections/home/Hero'
import Search from '@/components/sections/home/Search'
import Featuredproperties from '@/components/sections/home/Featuredproperties'
import Propertylistings from '@/components/sections/home/Propertylistings'
import Stats from '@/components/sections/home/Stats'
import About from '@/components/sections/home/About'
import Testimonials from '@/components/sections/home/Testimonials'
import Contact from '@/components/sections/home/Contact'

export default function HomePage() {
  return (
    <>
      <section id="hero">
        <Hero />
      </section>
      <section id="search">
        <Search />
      </section>
      <section id="featured-properties">
        <Featuredproperties />
      </section>
      <section id="property-listings">
        <Propertylistings />
      </section>
      <section id="stats">
        <Stats />
      </section>
      <section id="about">
        <About />
      </section>
      <section id="testimonials">
        <Testimonials />
      </section>
      <section id="contact">
        <Contact />
      </section>
    </>
  )
}