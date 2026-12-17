import type { Metadata } from 'next';
import Script from 'next/script';
import ProductSection from '@/components/ProductSection';

export const metadata: Metadata = {
  title: 'SaaS Products & Platforms',
  description:
    'Explore Acutix software products including FertiCare, GymPad, AcuLabs, MotorConsult, Box Care, Thai Seyali, and Clinic CMS.',
  alternates: {
    canonical: '/products',
  },
  openGraph: {
    title: 'SaaS Products & Platforms | Acutix Soft LLP',
    description:
      'Industry-specific software platforms for fertility clinics, gyms, diagnostic laboratories, packaging, and motor insurance.',
    url: '/products',
  },
};

const collectionSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Acutix Software Products',
  url: 'https://www.acutixsoft.com/products',
  description:
    'Catalogue of domain-specific SaaS and mobile software platforms developed by Acutix Soft LLP.',
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.acutixsoft.com/' },
    { '@type': 'ListItem', position: 2, name: 'Products', item: 'https://www.acutixsoft.com/products' },
  ],
};

export default function ProductsPage() {
  return (
    <div>
      <Script
        id="schema-products-collection"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <Script
        id="schema-products-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ProductSection />
    </div>
  );
}
