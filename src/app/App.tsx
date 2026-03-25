import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Gallery } from './components/Gallery';
import { Services } from './components/Services';
import { Booking } from './components/Booking';
import { Location } from './components/Location';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ScrollToTop } from './components/ScrollToTop';
import { Owner } from './components/owner';

export default function App() {
  return (
    <div className="size-full">
      <Navbar />
      <Hero />
      <About />
      <Owner/>
      <Gallery />
      <Services />
      <Booking />
      <Location />
      <Testimonials />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
      <ScrollToTop />
    </div>
  );
}