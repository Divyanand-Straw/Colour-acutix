'use client';
import HeroSection from './services/HeroSection';
import ServicesBentoGrid from './services/ServicesBentoGrid';
import TechStackMarquee from './services/TechStackMarquee';
import WhyChooseUs from './services/WhyChooseUs';
import IndustryExpertise from './services/IndustryExpertise';
import ShowcaseCarousel from './services/ShowcaseCarousel';
import FAQ from './services/FAQ';
import FinalCTA from './services/FinalCTA';

export default function OurServices() {
  return (
    <div className="bg-white min-h-screen text-slate-800 selection:bg-blue-500/20 selection:text-blue-900">
      <HeroSection />
      <ServicesBentoGrid />
      <TechStackMarquee />
      <WhyChooseUs />
      <IndustryExpertise />
      <ShowcaseCarousel />
      <FAQ />
      <FinalCTA />
    </div>
  );
}
