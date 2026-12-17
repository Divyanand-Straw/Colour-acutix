import type { Metadata } from 'next';
import Script from 'next/script';
import AboutSection from '../../components/AboutSection';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Acutix Soft LLP, a Chennai-based software engineering company building custom business applications, industry SaaS platforms, cloud systems, and AI workflows.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Acutix Soft LLP',
    description:
      'Chennai-based software engineering team building custom applications, SaaS platforms, cloud infrastructure, and AI automation.',
    url: '/about',
  },
};

const aboutSchema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About Acutix Soft LLP',
  url: 'https://www.acutixsoft.com/about',
  description:
    'Company background, vision, mission, core values, and leadership philosophy of Acutix Soft LLP in Chennai.',
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.acutixsoft.com/' },
    { '@type': 'ListItem', position: 2, name: 'About Us', item: 'https://www.acutixsoft.com/about' },
  ],
};

export default function About() {
  return (
    <div className="bg-white text-black pt-32 pb-12">
      <Script
        id="schema-about-page"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      <Script
        id="schema-about-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <AboutSection />
    </div>
  );
}
