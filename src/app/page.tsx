import Navbar from '@/components/navbar';
import Hero from '@/components/sections/hero';
import Marquee from '@/components/sections/marquee';
import Services from '@/components/sections/services';
import Process from '@/components/sections/process';
import Portfolio from '@/components/sections/portfolio';
import Testimonials from '@/components/sections/testimonials';
import Pricing from '@/components/sections/pricing';
import Stats from '@/components/sections/stats';
import About from '@/components/sections/about';
import Contact from '@/components/sections/contact';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Marquee />
      <Services />
      <Process />
      <Portfolio />
      <Testimonials />
      <Pricing />
      <Stats />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
