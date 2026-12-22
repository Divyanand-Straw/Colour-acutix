import type { Metadata } from 'next';
import OurServices from '@/components/OurServices';

export const metadata: Metadata = {
  title: 'Software, Healthcare SaaS & Digital Marketing SEO Services',
  description:
    'Custom software development, healthcare and fertility clinic EMR solutions, Next.js web portals, Flutter mobile apps, AWS cloud automation, AI workflows, and Digital Marketing & SEO Solutions by Acutix Soft LLP.',
  keywords: [
    'custom healthcare software development',
    'fertility clinic software development India',
    'digital marketing and SEO solutions for clinics',
    'enterprise web and mobile app development Chennai',
    'cloud infrastructure and AI automation services',
  ],
  alternates: {
    canonical: 'https://www.acutixsoft.com/services',
  },
  openGraph: {
    title: 'Enterprise Software & Digital Marketing Services | Acutix Soft LLP',
    description:
      'Full-cycle software engineering, healthcare SaaS architecture, AI automation, and technical SEO solutions.',
    url: 'https://www.acutixsoft.com/services',
  },
};

export default function Services() {
  return (
    <main>
      <OurServices />
    </main>
  );
}
