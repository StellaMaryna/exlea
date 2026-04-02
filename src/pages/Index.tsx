import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/sections/HeroSection";
import TechCarousel from "@/components/sections/TechCarousel";
import ChiSiamo from "@/components/sections/ChiSiamo";
import VantaggioCompetitivo from "@/components/sections/VantaggioCompetitivo";
import SettoriBento from "@/components/sections/SettoriBento";
import ContactSection from "@/components/sections/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <TechCarousel />
      <ChiSiamo />
      <VantaggioCompetitivo />
      <SettoriBento />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
