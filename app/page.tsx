'use client';

import React from 'react';
import HeroSection from '@/components/home/HeroSection';
import AboutPreview from '@/components/home/AboutPreview';
import ServicesPreview from '@/components/home/ServicesPreview';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import IndustriesWeServe from '@/components/home/IndustriesWeServe';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import DevelopmentProcess from '@/components/home/DevelopmentProcess';
import ProjectsCaseStudies from '@/components/home/ProjectsCaseStudies';
import VerifiedTestimonials from '@/components/home/VerifiedTestimonials';
import AchievementsSection from '@/components/home/AchievementsSection';
import HomeFAQ from '@/components/home/HomeFAQ';
import FinalCTA from '@/components/home/FinalCTA';

export default function Home() {
  return (
    <div className="bg-white text-slate-800 min-h-screen relative font-sans overflow-x-hidden">
      {/* 01. Hero Section (Untouched) */}
      <HeroSection />

      {/* 02. About Acutix – Who We Are */}
      <AboutPreview />

      {/* 03. Our Services / Solutions (includes Technology Stack subsection) */}
      <ServicesPreview />

      {/* 04. Featured Products with Screenshots */}
      <FeaturedProducts />

      {/* 05. Industries We Serve */}
      <IndustriesWeServe />

      {/* 06. Why Choose Acutix */}
      <WhyChooseUs />

      {/* 07. Our Development Process */}
      <DevelopmentProcess />

      {/* 08. Projects / Case Studies */}
      <ProjectsCaseStudies />

      {/* 09. Client Testimonials */}
      <VerifiedTestimonials />

      {/* 10. Achievements and Institutional Milestones */}
      <AchievementsSection />

      {/* 11. FAQs */}
      <HomeFAQ />

      {/* 12. Contact Us / Request a Demo */}
      <FinalCTA />
    </div>
  );
}
