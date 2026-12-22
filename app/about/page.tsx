import type { Metadata } from 'next';
import AboutSection from '../../components/AboutSection';

export const metadata: Metadata = {
  title: 'About Acutix Soft LLP | Healthcare SaaS & Enterprise Software Company',
  description:
    'Learn about Acutix Soft LLP—engineering fertility centre software, diagnostic laboratory LIS, patient mobile apps, and scalable SaaS platforms while collaborating with VISTAS, JIT, SRM Valliammai, and S.A. Engineering College.',
  keywords: [
    'About Acutix Soft LLP',
    'healthcare software company Chennai',
    'fertility and IVF software developers',
    'industry academia software collaborations Chennai',
  ],
  alternates: {
    canonical: 'https://www.acutixsoft.com/about',
  },
  openGraph: {
    title: 'About Acutix Soft LLP | Core Values & Leadership',
    description:
      'Discover Acutix Soft LLP’s mission, core values, healthcare technology focus, and Director’s Desk message.',
    url: 'https://www.acutixsoft.com/about',
  },
};

export default function About() {
  return (
    <main className="bg-white text-black pt-32 pb-12">
      <AboutSection />
    </main>
  );
}
