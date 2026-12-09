'use client';

import React from 'react';
import HeroSection from '@/components/home/HeroSection';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import AcademicAlliance from '@/components/home/AcademicAlliance';
import ServicesPreview from '@/components/home/ServicesPreview';
import IndustriesWeServe from '@/components/home/IndustriesWeServe';
import TechStack from '@/components/home/TechStack';
// import Testimonials from '@/components/home/Testimonials';
import CollaborationPreview from '@/components/home/CollaborationPreview';
import FinalCTA from '@/components/home/FinalCTA';

export default function Home() {
  return (
    <div className="bg-white text-slate-800 min-h-screen relative font-sans overflow-x-hidden">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 3. Featured Products */}
      <FeaturedProducts />

      {/* Academic Alliance & Incubation */}
      <AcademicAlliance />

      {/* 4. Services Preview */}
      <ServicesPreview />

      {/* 6. Industries We Serve */}
      <IndustriesWeServe />

      {/* 9. Technology Stack Marquee */}
      <TechStack />

      {/* 10. Testimonials Carousel (hidden as of now) */}
      {/* <Testimonials /> */}

      {/* 11. Academic Collaboration Preview */}
      <CollaborationPreview />

      {/* 12. Final CTA Banner */}
      <FinalCTA />
    </div>
  );
}
