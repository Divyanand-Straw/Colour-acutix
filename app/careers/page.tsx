import type { Metadata } from 'next';
import CareersSection from '../../components/CareersSection';

export const metadata: Metadata = {
  title: 'Careers | Acutix Soft LLP',
  description:
    'Build your future with Acutix Soft LLP. Explore open engineering and design roles, company culture, and employee benefits in Chennai.',
};

export default function Careers() {
  return (
    <div className="bg-white text-[#111111] min-h-screen">
      <CareersSection />
    </div>
  );
}
