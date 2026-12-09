import { Metadata } from 'next';
import CollaborationsSection from '@/components/CollaborationsSection';

export const metadata: Metadata = {
  title: 'Academic Collaborations & Industry Partnerships | Acutix Soft LLP',
  description:
    'Connecting industry and academia to empower innovation, knowledge sharing, and future-ready talent through strategic MoUs with leading universities.',
};

export default function CollaborationsPage() {
  return (
    <main className="min-h-screen bg-white text-[#111111]">
      <CollaborationsSection />
    </main>
  );
}
