import type { Metadata } from 'next';
import Script from 'next/script';
import CollaborationsSection from '@/components/CollaborationsSection';

export const metadata: Metadata = {
  title: 'Academic Collaborations & Partnerships',
  description:
    'Industry-academia partnerships, technical workshops, and MoUs connecting universities with practical software engineering initiatives at Acutix Soft LLP.',
  alternates: {
    canonical: '/collaborations',
  },
  openGraph: {
    title: 'Academic Collaborations & Partnerships | Acutix Soft LLP',
    description:
      'Strategic university MoUs, technical workshops, and industry-academia programs led by Acutix Soft LLP.',
    url: '/collaborations',
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.acutixsoft.com/' },
    { '@type': 'ListItem', position: 2, name: 'Collaborations', item: 'https://www.acutixsoft.com/collaborations' },
  ],
};

export default function CollaborationsPage() {
  return (
    <div className="min-h-screen bg-white text-[#111111]">
      <Script
        id="schema-collaborations-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <CollaborationsSection />
    </div>
  );
}
