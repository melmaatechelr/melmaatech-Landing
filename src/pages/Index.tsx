import PlatformsSection from '@/components/sections/PlatformsSection';
import Header from '../components/layout/Header';
import HeroSection from '../components/sections/HeroSection';
import ServicesSection from '../components/sections/ServicesSection';
import About from '../components/About';
import Training from '../components/Training';
import Footer from '../components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main id="main-content" tabIndex={-1}>
        <HeroSection />
        <div className="flagship-content">
          <ServicesSection />
          <PlatformsSection />
          <About />
          <Training />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
