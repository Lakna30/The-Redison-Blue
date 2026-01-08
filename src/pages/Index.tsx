import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import WhyStaySection from "@/components/WhyStaySection";
import RoomsSection from "@/components/RoomsSection";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <WhyStaySection />
        <RoomsSection />
        <AboutSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
