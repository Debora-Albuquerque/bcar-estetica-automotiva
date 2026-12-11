import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AuthorityBar from './components/AuthorityBar';
import Services from './components/Services';
import Differentials from './components/Differentials';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0B0D10] text-white overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <AuthorityBar />
        <Services />
        <Differentials />
        <Gallery />
        <Testimonials />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
