import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import SocialProof from './components/sections/SocialProof';
import ShortVideos from './components/sections/ShortVideos';
import LongVideos from './components/sections/LongVideos';
import Testimonials from './components/sections/Testimonials';
import Services from './components/sections/Services';
import Process from './components/sections/Process';
import WhyUs from './components/sections/WhyUs';
import FAQ from './components/sections/FAQ';
import ClosingCTA from './components/sections/ClosingCTA';

export default function FlowCutPortfolio() {
  return (
    <div className="bg-[#0D0D0D] text-white min-h-screen font-sans scroll-smooth">
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <ShortVideos />
        <LongVideos />
        <Testimonials />
        <Services />
        <Process />
        <WhyUs />
        <FAQ />
        <ClosingCTA />
      </main>
      <Footer />
    </div>
  );
}
