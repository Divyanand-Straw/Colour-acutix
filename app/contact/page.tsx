import type { Metadata } from 'next';
import ContactSection from '../../components/ContactSection';

export const metadata: Metadata = {
  title: 'Contact Us & Book a Product Demo | Acutix Soft LLP',
  description:
    'Book a live demo of FertiCare, AcuLabs, Acucare, or GymPad, discuss custom software or Digital Marketing & SEO Solutions, or connect for academic MoUs and Tech Meetups & Events in Chennai.',
  keywords: [
    'book healthcare software demo FertiCare',
    'contact Acutix Soft LLP Chennai',
    'fertility clinic software demo request',
    'academic MoU and software internship contact',
  ],
  alternates: {
    canonical: 'https://www.acutixsoft.com/contact',
  },
  openGraph: {
    title: 'Contact Acutix Soft LLP | Book a Demo or Partnership Call',
    description:
      'Connect with Acutix Soft LLP for healthcare SaaS demos, custom engineering, Digital Marketing & SEO, and academic alliances.',
    url: 'https://www.acutixsoft.com/contact',
  },
};

export default function Contact() {
  return (
    <div className="bg-white text-[#111111] min-h-screen">
      <ContactSection />
    </div>
  );
}
