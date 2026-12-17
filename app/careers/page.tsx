import type { Metadata } from 'next';
import Script from 'next/script';
import CareersSection from '../../components/CareersSection';

export const metadata: Metadata = {
  title: 'Careers & Internships',
  description:
    'Explore software engineering, UI/UX design, cloud, and student internship opportunities at Acutix Soft LLP in Chennai.',
  alternates: {
    canonical: '/careers',
  },
  openGraph: {
    title: 'Careers at Acutix Soft LLP',
    description:
      'Open roles in software engineering, design, cloud, and structured internships at Acutix Soft LLP in Chennai.',
    url: '/careers',
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.acutixsoft.com/' },
    { '@type': 'ListItem', position: 2, name: 'Careers', item: 'https://www.acutixsoft.com/careers' },
  ],
};

export default function Careers() {
  return (
    <div className="bg-white text-[#111111] min-h-screen">
      <Script
        id="schema-careers-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <CareersSection />
    </div>
  );
}
