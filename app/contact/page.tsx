import type { Metadata } from 'next';
import Script from 'next/script';
import ContactSection from '../../components/ContactSection';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Request a product demo, project quote, or software engineering consultation with Acutix Soft LLP in Chennai.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact Acutix Soft LLP',
    description:
      'Connect with Acutix Soft LLP in Chennai for custom software development, SaaS product demos, and technology consulting.',
    url: '/contact',
  },
};

const contactSchema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  name: 'Contact Acutix Soft LLP',
  url: 'https://www.acutixsoft.com/contact',
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.acutixsoft.com/' },
    { '@type': 'ListItem', position: 2, name: 'Contact Us', item: 'https://www.acutixsoft.com/contact' },
  ],
};

export default function Contact() {
  return (
    <div className="bg-white text-[#111111] min-h-screen">
      <Script
        id="schema-contact-page"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <Script
        id="schema-contact-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ContactSection />
    </div>
  );
}
