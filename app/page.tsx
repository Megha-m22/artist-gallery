import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FeaturedArt from "../components/FeaturedArt";
import AboutSection from "../components/AboutSection";
import Collections from "../components/Collections";
import Footer from "../components/Footer";
import ContactSection from "../components/ContactSection";
import Testimonials from "../components/Testimonials";
import Achievements from "../components/Achievements";


export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <FeaturedArt />
      <AboutSection />
      <Collections />
      <Achievements />
      <Testimonials />
      <ContactSection />
      <Footer />
    </main>
  );
}