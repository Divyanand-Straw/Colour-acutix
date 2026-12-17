import type { Metadata } from 'next';
import Script from 'next/script';
import OurServices from '@/components/OurServices';

export const metadata: Metadata = {
  title: 'Software, Cloud & AI Services',
  description:
    'Custom software development, healthcare management systems, web and mobile app engineering, cloud infrastructure, SaaS product development, API integration, and AI automation by Acutix Soft LLP.',
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'Software, Cloud & AI Services | Acutix Soft LLP',
    description:
      'Custom software, SaaS platforms, web & mobile apps, cloud infrastructure, and AI automation services for businesses.',
    url: '/services',
  },
};

const servicesSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Software, SaaS, Cloud & AI Engineering Services',
  provider: {
    '@type': 'Organization',
    name: 'Acutix Soft LLP',
    url: 'https://www.acutixsoft.com',
  },
  areaServed: 'Worldwide',
  serviceType: [
    'Custom Software Development',
    'Healthcare Management Solutions',
    'AI & Automation Solutions',
    'Website Development',
    'Mobile Application Development',
    'Cloud Solutions',
    'SaaS Product Development',
    'API Integration Services',
    'Data Analytics & Reporting',
    'UI/UX Design',
    'Software Maintenance & Support',
  ],
};

const servicesFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How long does development take?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Development timelines vary based on project complexity and scope. A standard website typically takes 4 to 8 weeks, while custom enterprise software platforms typically take 3 to 6 months.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can existing software be integrated?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We specialize in legacy system modernization and API integrations to connect new platforms with existing CRMs, ERPs, and third-party tools.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you provide source code?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Once a custom software project is completed and fully paid for under the commercial agreement, intellectual property rights and complete source code are transferred to the client.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you offer maintenance?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. We offer post-launch support and maintenance packages to keep software secure, updated, and optimized for performance.',
      },
    },
    {
      '@type': 'Question',
      name: 'How secure are your applications?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'We follow security best practices including role-based access controls, encrypted data transport, and structured security reviews.',
      },
    },
  ],
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.acutixsoft.com/' },
    { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://www.acutixsoft.com/services' },
  ],
};

export default function Services() {
  return (
    <div>
      <Script
        id="schema-services"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
      />
      <Script
        id="schema-services-faq"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesFaqSchema) }}
      />
      <Script
        id="schema-services-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <OurServices />
    </div>
  );
}
