import type { Metadata } from 'next';
import AboutUsSection from '@/components/AboutUsSection';
import HeroSection from '@/components/HeroSection';
import HowItWorksSection from '@/components/HowItWorksSection';
import ServicesSection from '@/components/ServicesSection';

export const metadata: Metadata = { alternates: { canonical: '/' } };

const HomePage = () => {
  return (
    <>
      <HeroSection />
      <AboutUsSection />
      <ServicesSection />
      <HowItWorksSection />
    </>
  );
};

export default HomePage;
