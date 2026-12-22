import { Metadata } from 'next';
import CollaborationsSection from '@/components/CollaborationsSection';

export const metadata: Metadata = {
  title: 'Academic Collaborations & University MoUs | VISTAS, JIT, SRM Valliammai, SAEC',
  description:
    'Strategic industry–academia partnerships and MoUs with VISTAS – Vels Institute of Science, Technology and Advanced Studies, JIT – Jeppiaar Institute of Technology, SRM Valliammai Engineering College, and S.A. Engineering College.',
  keywords: [
    'VISTAS Vels Institute of Science Technology and Advanced Studies MoU',
    'JIT Jeppiaar Institute of Technology industry collaboration',
    'SRM Valliammai Engineering College Acutix MoU',
    'S.A. Engineering College software internship partner',
  ],
  alternates: {
    canonical: 'https://www.acutixsoft.com/collaborations',
  },
  openGraph: {
    title: 'Academic Collaborations & Institutional MoUs | Acutix Soft LLP',
    description:
      'Industry–academia partnerships with VISTAS, JIT, SRM Valliammai Engineering College, and S.A. Engineering College.',
    url: 'https://www.acutixsoft.com/collaborations',
  },
};

export default function CollaborationsPage() {
  return (
    <main className="min-h-screen bg-white text-[#111111]">
      <CollaborationsSection />
    </main>
  );
}
