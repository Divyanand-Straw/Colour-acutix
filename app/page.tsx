import type { Metadata } from 'next';
import Script from 'next/script';
import HeroSection from '@/components/home/HeroSection';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import ServicesPreview from '@/components/home/ServicesPreview';
import IndustriesWeServe from '@/components/home/IndustriesWeServe';
import TechStack from '@/components/home/TechStack';
import FinalCTA from '@/components/home/FinalCTA';

export const metadata: Metadata = {
  title: 'Acutix Soft LLP | Transform Your Business with Intelligent Software, SaaS & AI Solutions',
  description:
    'Acutix Soft LLP builds custom software, industry-specific SaaS platforms, web and mobile applications, cloud infrastructure, and AI automation for modern businesses.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Acutix Soft LLP | Intelligent Software, SaaS & AI Solutions',
    description:
      'Custom software engineering, SaaS platforms, cloud infrastructure, and AI workflow automation from Acutix Soft LLP.',
    url: '/',
  },
};

const homePageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Acutix Soft LLP | Custom Software, SaaS & AI Solutions',
  url: 'https://www.acutixsoft.com/',
  description:
    'Custom software engineering, industry SaaS platforms, cloud infrastructure, and AI automation built by Acutix Soft LLP in Chennai.',
};

export default function Home() {
  return (
    <div className="bg-white text-slate-800 min-h-screen relative font-sans overflow-x-hidden">
      <Script
        id="schema-home-webpage"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homePageSchema) }}
      />

      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Featured Products */}
      <FeaturedProducts />

      {/* 3. Services Preview */}
      <ServicesPreview />

      {/* 4. Industries We Serve */}
      <IndustriesWeServe />

      {/* 5. Technology Stack Marquee */}
      <TechStack />

      {/* 6. Final CTA Banner */}
      <FinalCTA />
    </div>
  );
}
