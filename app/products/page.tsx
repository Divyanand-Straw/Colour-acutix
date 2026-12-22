import ProductSection from '@/components/ProductSection';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Healthcare & Enterprise SaaS Products | FertiCare, AcuLabs, Acucare',
  description:
    'Explore Acutix software products: FertiCare fertility centre management software, Thai Seyali patient mobile app, AcuLabs diagnostic laboratory LIS, Acucare clinic platform, GymPad, Box Care, and MotorConsult.',
  keywords: [
    'fertility centre management software FertiCare',
    'diagnostic laboratory information system AcuLabs',
    'patient mobile app fertility clinic Thai Seyali',
    'clinic management software Acucare',
    'gym management software GymPad',
    'custom box e-commerce packaging software Box Care',
  ],
  alternates: {
    canonical: 'https://www.acutixsoft.com/products',
  },
  openGraph: {
    title: 'Healthcare & Enterprise SaaS Product Suite | Acutix Soft LLP',
    description:
      'Built for fertility centres, diagnostic labs, clinics, fitness studios, and commercial enterprises.',
    url: 'https://www.acutixsoft.com/products',
  },
};

export default function ProductsPage() {
  return (
    <main>
      <ProductSection />
    </main>
  );
}
