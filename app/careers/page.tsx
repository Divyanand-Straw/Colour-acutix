import type { Metadata } from 'next';
import CareersSection from '../../components/CareersSection';

export const metadata: Metadata = {
  title: 'Careers & Tech Meetups | Engineering, Biomedical & Digital Marketing Roles',
  description:
    'Build your career with Acutix Soft LLP in Chennai. Open roles include Full Stack Developer, FDE Engineer, Biomedical Analyst, Digital Marketing Expert, Social Media Manager, UI/UX Designer, DevOps, and Student Internships.',
  keywords: [
    'software engineering jobs Chennai',
    'FDE engineer jobs healthcare SaaS',
    'biomedical analyst healthcare IT jobs',
    'digital marketing expert social media manager Chennai',
    'Acutix Soft LLP careers internships',
  ],
  alternates: {
    canonical: 'https://www.acutixsoft.com/careers',
  },
  openGraph: {
    title: 'Careers & Tech Meetups & Events | Acutix Soft LLP',
    description:
      'Join Acutix Soft LLP across engineering, biomedical analysis, digital marketing, UI/UX, and student internship programs.',
    url: 'https://www.acutixsoft.com/careers',
  },
};

export default function Careers() {
  return (
    <div className="bg-white text-[#111111] min-h-screen">
      <CareersSection />
    </div>
  );
}
