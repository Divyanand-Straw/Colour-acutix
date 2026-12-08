import type { Metadata } from 'next';
import ContactSection from '../../components/ContactSection';

export const metadata: Metadata = {
  title: 'Contact Acutix | Acutix Soft LLP',
  description:
    "Have an idea, a project, or a question? Connect with Acutix Soft LLP in Chennai and let's turn your vision into reality.",
};

export default function Contact() {
  return (
    <div className="bg-white text-[#111111] min-h-screen">
      <ContactSection />
    </div>
  );
}
