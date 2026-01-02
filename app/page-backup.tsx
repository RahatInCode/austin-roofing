import Header from '@/components/Header';
import Hero from '@/components/Hero';
import SocialProof from '@/components/SocialProof';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import ServicesGrid from '@/components/ServicesGrid';
import TrustSection from '@/components/TrustSection';
import PricingCalculator from '@/components/PricingCalculator';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <SocialProof />
      <BeforeAfterSlider />
      <ServicesGrid />
      <TrustSection />
      <PricingCalculator />
      <Footer />
    </main>
  );
}

