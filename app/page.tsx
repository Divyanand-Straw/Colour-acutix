'use client';

import React from 'react';
import HeroSection from '@/components/home/HeroSection';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import ServicesPreview from '@/components/home/ServicesPreview';
import SuccessMetrics from '@/components/home/SuccessMetrics';
import IndustriesWeServe from '@/components/home/IndustriesWeServe';
import DevelopmentProcess from '@/components/home/DevelopmentProcess';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import TechStack from '@/components/home/TechStack';
import Testimonials from '@/components/home/Testimonials';
import CollaborationPreview from '@/components/home/CollaborationPreview';
import FinalCTA from '@/components/home/FinalCTA';

export default function Home() {
  return (
    <div className="bg-white text-slate-800 min-h-screen relative font-sans overflow-x-hidden">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 3. Featured Products */}
      <FeaturedProducts />

      {/* 4. Services Preview */}
      <ServicesPreview />

      {/* 5. Success Metrics Statistics */}
      <SuccessMetrics />

      {/* 6. Industries We Serve */}
      <IndustriesWeServe />

      {/* 7. Enterprise Software Development Process */}
      <DevelopmentProcess />

      {/* 8. Why Choose Acutix */}
      <WhyChooseUs />

      {/* 9. Technology Stack Marquee */}
      <TechStack />

      {/* 10. Testimonials Carousel */}
      <Testimonials />

      {/* 11. Academic Collaboration Preview */}
      <CollaborationPreview />

      {/* 12. Final CTA Banner */}
      <FinalCTA />
    </div>
  );
}
