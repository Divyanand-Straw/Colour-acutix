'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CalendarCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  CloudCog,
  Code2,
  Cpu,
  FlaskConical,
  GraduationCap,
  HeartPulse,
  Loader2,
  MapPin,
  Megaphone,
  Palette,
  Rocket,
  Search,
  Share2,
  X,
} from 'lucide-react';
import { sendForm } from '../lib/sendForm';

type JobCategory = 'Engineering' | 'Marketing & Growth' | 'Healthcare & Biomedical' | 'Design' | 'Cloud & DevOps' | 'Internship';
type JobTypeFilter = 'All' | 'Full Time' | 'Onsite' | 'Internship';

interface JobOpening {
  id: string;
  title: string;
  category: JobCategory;
  experience: string;
  rawExperienceLabel: string;
  employmentType: 'Full Time' | 'Internship';
  workMode: 'Chennai' | 'Onsite · Chennai';
  location: string;
  summary: string;
  responsibilities: string[];
  qualifications: string[];
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}

const JOB_OPENINGS: JobOpening[] = [
  {
    id: 'senior-full-stack-developer',
    title: 'Senior Full stack Developer',
    category: 'Engineering',
    experience: '5+ years',
    rawExperienceLabel: '5+ years experience, Full time work',
    employmentType: 'Full Time',
    workMode: 'Chennai',
    location: 'Chennai, India',
    summary: 'Lead development of core products',
    responsibilities: [
      'Lead end-to-end architecture and feature delivery across Acutix proprietary SaaS platforms and enterprise client applications.',
      'Build reliable, high-performance web interfaces and backend services using Next.js, React, Node.js, and Python.',
      'Design clean REST APIs, database schemas, and scalable AWS deployment workflows.',
      'Conduct code reviews, establish engineering standards, and mentor junior developers and interns on live projects.',
    ],
    qualifications: [
      '5+ years of full-stack software development experience shipping production web applications.',
      'Strong proficiency in React, Next.js, TypeScript, Node.js, and modern relational/NoSQL databases.',
      'Experience designing scalable B2B SaaS architectures and integrating cloud infrastructure.',
      'Clear technical communication and ownership mindset from design through production support.',
    ],
    icon: Code2,
  },
  {
    id: 'ux-ui-designer',
    title: 'UX/UI Designer',
    category: 'Design',
    experience: '3+ years',
    rawExperienceLabel: '3+ years of experience, onsite, fulltime',
    employmentType: 'Full Time',
    workMode: 'Onsite · Chennai',
    location: 'Chennai (Onsite)',
    summary: 'Create engaging user experience and web interfaces',
    responsibilities: [
      'Design intuitive, accessible web and mobile interfaces for Acutix SaaS products and enterprise portals.',
      'Translate complex domain workflows—across healthcare, fitness, and B2B operations—into clean wireframes and prototypes.',
      'Maintain consistent typography, spacing, and reusable UI design systems alongside engineering teams onsite.',
      'Collaborate through design critiques and iterate based on real product usability feedback.',
    ],
    qualifications: [
      '3+ years of hands-on UX/UI design experience for web platforms and responsive digital products.',
      'Strong portfolio showcasing structured layout systems, user flows, and modern visual craft.',
      'Ability to work closely onsite with engineers in Chennai to ensure pixel-accurate implementation.',
      'Deep empathy for end users and attention to accessibility and interaction detail.',
    ],
    icon: Palette,
  },
  {
    id: 'devops-engineer',
    title: 'Devops Engineer',
    category: 'Cloud & DevOps',
    experience: '4+ years',
    rawExperienceLabel: '4+ years experiences, full time',
    employmentType: 'Full Time',
    workMode: 'Chennai',
    location: 'Chennai, India',
    summary: 'Implement CI/CD pipelines, containerization, cloud etc.',
    responsibilities: [
      'Implement and maintain automated CI/CD pipelines for rapid, reliable application releases.',
      'Manage containerization, cloud provisioning, and production hosting environments on AWS.',
      'Configure observability, uptime monitoring, automated backups, and incident response workflows.',
      'Enforce SSL, access control, and infrastructure security best practices across all environments.',
    ],
    qualifications: [
      '4+ years of DevOps or cloud infrastructure experience supporting production web applications.',
      'Hands-on expertise with CI/CD automation, Docker containerization, Linux administration, and AWS.',
      'Familiarity with automated testing gates, environment configuration, and security hardening.',
      'Methodical troubleshooting skills and commitment to high availability.',
    ],
    icon: CloudCog,
  },
  {
    id: 'digital-marketing-expert',
    title: 'Digital Marketing Expert',
    category: 'Marketing & Growth',
    experience: '2+ years',
    rawExperienceLabel: '2+ years experience, Full time work',
    employmentType: 'Full Time',
    workMode: 'Onsite · Chennai',
    location: 'Chennai (Onsite)',
    summary: 'Drive SEO, paid search, and B2B/healthcare SaaS demand generation across Acutix platforms',
    responsibilities: [
      'Plan and execute technical SEO, on-page optimization, and organic acquisition strategies for Acutix products including FertiCare, Acucare, AcuLabs, and GymPad.',
      'Manage performance marketing campaigns, conversion funnels, landing page experiments, and Google Analytics 4 reporting.',
      'Partner with engineering and content teams to optimize search intent, healthcare keywords, and structured data across web properties.',
      'Track qualified B2B and clinic lead velocity, cost per acquisition, and campaign ROI with clear weekly reporting.',
    ],
    qualifications: [
      '2+ years of hands-on experience in SEO, Google Search Console, Google Analytics 4, and B2B/SaaS digital marketing.',
      'Strong grasp of search intent mapping, healthcare and SaaS keyword research, and conversion optimization.',
      'Ability to collaborate directly with product, sales, and engineering teams in Chennai.',
      'Analytical mindset with proven experience improving organic rankings and qualified inbound leads.',
    ],
    icon: Megaphone,
  },
  {
    id: 'social-media-manager',
    title: 'Social Media Manager',
    category: 'Marketing & Growth',
    experience: '2+ years',
    rawExperienceLabel: '2+ years experience, Full time work',
    employmentType: 'Full Time',
    workMode: 'Onsite · Chennai',
    location: 'Chennai (Onsite)',
    summary: 'Lead social storytelling, product launches, and academic event visibility across channels',
    responsibilities: [
      'Own Acutix Soft LLP content calendars and community engagement across LinkedIn, Instagram, YouTube, and X.',
      'Produce product launch campaigns, customer spotlights, and event coverage for campus MoUs and Tech Meetups & Events.',
      'Collaborate with designers and product leads to craft concise visual posts, reels, and case-study summaries.',
      'Monitor audience engagement metrics, referral traffic, and follower growth to refine messaging.',
    ],
    qualifications: [
      '2+ years managing B2B technology, healthcare SaaS, or startup brand channels.',
      'Strong editorial writing, visual campaign planning, and short-form video storytelling instincts.',
      'Experience covering live events, seminars, and academic partnerships on digital channels.',
      'Organized execution skills with attention to consistent brand voice and design clarity.',
    ],
    icon: Share2,
  },
  {
    id: 'fde-engineer',
    title: 'FDE Engineer',
    category: 'Engineering',
    experience: '2+ years',
    rawExperienceLabel: '2+ years experience, Full time work',
    employmentType: 'Full Time',
    workMode: 'Onsite · Chennai',
    location: 'Chennai (Onsite)',
    summary: 'Deploy, integrate, and configure Acutix SaaS platforms directly alongside enterprise and clinic teams',
    responsibilities: [
      'Act as Forward Deployed Engineer bridging core product engineering and live client deployments across hospitals, laboratories, and manufacturing sites.',
      'Configure onboarding workflows, data migrations, custom API integrations, and role-based permissions for FertiCare, AcuLabs, Acucare, and Box Care.',
      'Diagnose production edge cases on-site or remotely, ship rapid fixes, and translate real operator feedback into product improvements.',
      'Deliver technical training and handover documentation to client IT and clinical administrators.',
    ],
    qualifications: [
      '2+ years in full-stack software engineering, solutions engineering, or technical implementation roles.',
      'Solid working knowledge of Next.js/React, Node.js or Python, SQL databases, and REST APIs.',
      'Strong problem-solving ownership in fast-moving client environments and excellent stakeholder communication.',
      'Willingness to engage closely with healthcare, laboratory, and enterprise users during rollouts.',
    ],
    icon: Cpu,
  },
  {
    id: 'biomedical-analyst',
    title: 'Biomedical Analyst',
    category: 'Healthcare & Biomedical',
    experience: '1–3 years',
    rawExperienceLabel: '1–3 years experience, Full time work',
    employmentType: 'Full Time',
    workMode: 'Onsite · Chennai',
    location: 'Chennai (Onsite)',
    summary: 'Bridge clinical IVF/diagnostic workflows with healthcare software architecture for FertiCare, AcuLabs, and Acucare',
    responsibilities: [
      'Analyze clinical workflows, fertility treatment protocols (IVF/ICSI/IUI), pathology testing pipelines, and laboratory SOPs.',
      'Translate diagnostic, embryology, and clinic compliance needs into structured software requirements for FertiCare, Thai Seyali, AcuLabs, and Acucare.',
      'Validate lab report templates, reference ranges, NABH/EMR documentation standards, and clinical usability with healthcare teams.',
      'Collaborate with engineering and QA teams to ensure accuracy, safety, and clarity across every healthcare module.',
    ],
    qualifications: [
      'Bachelor’s or Master’s degree in Biomedical Engineering, Biotechnology, Clinical Research, or Allied Health Sciences.',
      'Understanding of diagnostic laboratories, EMR/LIS workflows, or fertility clinic operations.',
      'Strong analytical documentation skills and ability to bridge medical terminology with software product teams.',
      'Commitment to healthcare data privacy, reporting accuracy, and patient-centric digital design.',
    ],
    icon: FlaskConical,
  },
  {
    id: 'student-internship-program',
    title: 'Student Internship Program',
    category: 'Internship',
    experience: 'Pre-final & Final Year Students',
    rawExperienceLabel: 'Students & Freshers, Internship',
    employmentType: 'Internship',
    workMode: 'Chennai',
    location: 'Chennai, India',
    summary:
      'Hands-on training on live commercial projects in Web Development, AI Tools, and UI/UX with mentorship',
    responsibilities: [
      'Contribute directly to live, commercial-grade Web Development, AI Tools, and UI/UX projects alongside Acutix engineers.',
      'Master modern full-stack architectures including Next.js, React, Node.js, Flutter, and AWS cloud workflows.',
      'Participate in structured code reviews, sprint standups, and final-year research or project mentorship.',
      'Build verified production portfolio deliverables with personalized guidance and placement preparation.',
    ],
    qualifications: [
      'Pre-final or final-year university students and emerging tech talent eager for practical software execution.',
      'Foundational knowledge in programming, web technologies (HTML/CSS/JavaScript/React), or UI/UX design principles.',
      'Strong curiosity, collaborative mindset, and commitment to continuous hands-on learning.',
      'Prior academic or personal project work demonstrating problem-solving initiative.',
    ],
    icon: GraduationCap,
  },
];

const JOB_CATEGORIES: ('All' | JobCategory)[] = [
  'All',
  'Engineering',
  'Marketing & Growth',
  'Healthcare & Biomedical',
  'Design',
  'Cloud & DevOps',
  'Internship',
];

const JOB_TYPES: JobTypeFilter[] = ['All', 'Full Time', 'Onsite', 'Internship'];

const PERKS = [
  {
    title: 'Flexible Work Schedule',
    description:
      'Empower employees with autonomy—choose working hours that suit their productivity, while ensuring team collaboration and deadlines are met.',
    icon: CalendarCheck,
  },
  {
    title: 'Fast Career Growth Opportunities',
    description:
      'Startups offer rapid exposure to real projects, client interaction, and cross-functional roles, accelerating skill development and promotions.',
    icon: Rocket,
  },
  {
    title: 'Annual Learning Budget',
    description:
      'Allocate funds for online courses, certifications, tech conferences, or workshops, helping employees stay updated and advance their skills.',
    icon: GraduationCap,
  },
  {
    title: 'Employee Wellness Program',
    description:
      'Provide physical and mental health support through gym memberships, therapy sessions, health checkups, or meditation app subscriptions.',
    icon: HeartPulse,
  },
];

const GALLERY_IMAGES = [
  {
    src: '/gallery_01.jpg',
    alt: 'Acutix team meetup and workplace culture moment 1',
    caption: 'Tech Meetups & Events — 01',
  },
  {
    src: '/gallery_02.jpg',
    alt: 'Acutix team meetup and workplace culture moment 2',
    caption: 'Tech Meetups & Events — 02',
  },
  {
    src: '/images/gallery/gallery_07.jpg',
    alt: 'Acutix team meetup and workplace culture moment 3',
    caption: 'Tech Meetups & Events — 03',
  },
  {
    src: '/gallery_04.jpg',
    alt: 'Acutix team meetup and workplace culture moment 4',
    caption: 'Tech Meetups & Events — 04',
  },
  {
    src: '/images/gallery/gallery_05.jpg',
    alt: 'Acutix team meetup and workplace culture moment 5',
    caption: 'Tech Meetups & Events — 05',
  },
  {
    src: '/images/gallery/gallery_06.jpg',
    alt: 'Acutix team meetup and workplace culture moment 6',
    caption: 'Tech Meetups & Events — 06',
  },
  {
    src: '/images/gallery/gallery_03.jpg',
    alt: 'Acutix team meetup and workplace culture moment 7',
    caption: 'Tech Meetups & Events — 07',
  },
  {
    src: '/images/gallery/gallery_08.jpg',
    alt: 'Acutix team meetup and workplace culture moment 8',
    caption: 'Tech Meetups & Events — 08',
  },
];

const EASE_SMOOTH: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ApplicationFormState {
  fullName: string;
  email: string;
  phone: string;
  role: string;
  experience: string;
  portfolioUrl: string;
  coverNote: string;
}

const initialApplicationForm: ApplicationFormState = {
  fullName: '',
  email: '',
  phone: '',
  role: JOB_OPENINGS[0].title,
  experience: '',
  portfolioUrl: '',
  coverNote: '',
};

const CareersSection = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | JobCategory>('All');
  const [selectedJobType, setSelectedJobType] = useState<JobTypeFilter>('All');

  const [detailJob, setDetailJob] = useState<JobOpening | null>(null);
  const [modalMode, setModalMode] = useState<'details' | 'apply'>('details');

  const [form, setForm] = useState<ApplicationFormState>(initialApplicationForm);
  const [formErrors, setFormErrors] = useState<
    Partial<Record<keyof ApplicationFormState, string>>
  >({});
  const [submitting, setSubmitting] = useState(false);
  const [applicationSuccess, setApplicationSuccess] = useState<string | null>(null);

  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filteredJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return JOB_OPENINGS.filter((job) => {
      const matchesCategory =
        selectedCategory === 'All' || job.category === selectedCategory;
      const matchesType =
        selectedJobType === 'All' ||
        (selectedJobType === 'Full Time' && job.employmentType === 'Full Time') ||
        (selectedJobType === 'Onsite' && job.workMode.includes('Onsite')) ||
        (selectedJobType === 'Internship' && job.employmentType === 'Internship');
      if (!matchesCategory || !matchesType) return false;
      if (!q) return true;
      return (
        job.title.toLowerCase().includes(q) ||
        job.summary.toLowerCase().includes(q) ||
        job.category.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q) ||
        job.rawExperienceLabel.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, selectedCategory, selectedJobType]);

  // Keyboard navigation for lightbox and job modal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxIdx !== null) {
        if (e.key === 'Escape') setLightboxIdx(null);
        if (e.key === 'ArrowRight') {
          setLightboxIdx((prev) =>
            prev === null ? 0 : (prev + 1) % GALLERY_IMAGES.length
          );
        }
        if (e.key === 'ArrowLeft') {
          setLightboxIdx((prev) =>
            prev === null
              ? 0
              : (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
          );
        }
      } else if (detailJob && e.key === 'Escape') {
        setDetailJob(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [detailJob, lightboxIdx]);

  const openJobModal = (job: JobOpening, mode: 'details' | 'apply') => {
    setDetailJob(job);
    setModalMode(mode);
    setApplicationSuccess(null);
    setFormErrors({});
    setForm((prev) => ({ ...prev, role: job.title }));
  };

  const handleFieldChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name as keyof ApplicationFormState]) {
      setFormErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (applicationSuccess) setApplicationSuccess(null);
  };

  const validateApplication = (values: ApplicationFormState) => {
    const errs: Partial<Record<keyof ApplicationFormState, string>> = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      errs.fullName = 'Please enter your full name.';
    }
    if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    const digits = values.phone.replace(/\D/g, '');
    if (!values.phone.trim() || digits.length < 7 || digits.length > 15) {
      errs.phone = 'Please enter a valid phone number.';
    }
    if (!values.experience.trim()) {
      errs.experience = 'Please state your years of experience.';
    }
    if (!values.coverNote.trim() || values.coverNote.trim().length < 10) {
      errs.coverNote = 'Please share a brief note (at least 10 characters).';
    }
    return errs;
  };

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateApplication(form);
    if (Object.keys(errs).length > 0) {
      setFormErrors(errs);
      return;
    }

    setSubmitting(true);
    toast.info('Submitting application...', {
      autoClose: false,
      toastId: 'career-applying',
    });

    const parts = form.fullName.trim().split(/\s+/);
    const firstName = parts[0] || '';
    const lastName = parts.slice(1).join(' ');

    const result = await sendForm({
      firstName,
      lastName,
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      helpType: `Career Application — ${form.role}`,
      additionalInfo: [
        `Position: ${form.role}`,
        `Experience: ${form.experience.trim()}`,
        form.portfolioUrl.trim() ? `Portfolio / LinkedIn: ${form.portfolioUrl.trim()}` : '',
        '',
        form.coverNote.trim(),
      ]
        .filter(Boolean)
        .join('\n'),
    });

    toast.dismiss('career-applying');
    setSubmitting(false);

    if (result.success) {
      setApplicationSuccess(
        `Your application for ${form.role} has been submitted. Our recruitment team will review your profile and reach out soon.`
      );
      setForm({ ...initialApplicationForm, role: form.role });
      setFormErrors({});
      toast.success('Application submitted successfully.');
    } else {
      toast.error(result.error || 'Failed to submit application. Please try again.');
    }
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedJobType('All');
  };

  const inputClass = (hasErr: boolean) =>
    `mt-1.5 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#888888] transition-colors focus:outline-none ${
      hasErr
        ? 'border-[#111111] ring-1 ring-[#111111]'
        : 'border-[#CCCCCC] hover:border-[#888888] focus:border-[#111111] focus:ring-1 focus:ring-[#111111]'
    }`;

  return (
    <div
      className="bg-white text-[#111111]"
      style={{
        fontFamily:
          "'Plus Jakarta Sans', 'Inter', var(--font-geist-sans), system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      }}
    >
      {/* 1. Hero Section */}
      <section className="pt-36 pb-16 sm:pt-44 sm:pb-24 border-b border-[#E5E5E5] overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Side: Heading, description & Explore Opportunities CTA (unchanged copy) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_SMOOTH }}
              className="lg:col-span-6 space-y-6"
            >
              <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#0E7490]">
                CAREERS AT ACUTIX
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-[#111111] leading-[1.06]">
                Build Your Future With Acutix
              </h1>
              <p className="text-lg sm:text-xl text-[#555555] leading-relaxed max-w-xl">
                Build the future of technology with us. Join a product-driven engineering and design team in Chennai creating scalable SaaS platforms and impactful enterprise software.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-5">
                <a
                  href="#open-positions"
                  className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#111111] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-black"
                >
                  <span>Explore Opportunities</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <p className="text-xs font-medium text-[#666666]">
                  {JOB_OPENINGS.length} open positions · Chennai, India
                </p>
              </div>
            </motion.div>

            {/* Right Side: Immersive Asymmetrical Editorial Team Collaboration Composition */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: EASE_SMOOTH }}
              className="lg:col-span-6 relative flex items-center justify-center lg:justify-end"
            >
              {/* Inline SVG organic flowing clip-path definition */}
              <svg width="0" height="0" className="absolute" aria-hidden="true">
                <defs>
                  <clipPath id="careers-hero-organic-mask" clipPathUnits="objectBoundingBox">
                    <path d="M 0.14,0.05 C 0.36,-0.02 0.72,0.01 0.94,0.10 C 1.02,0.32 1.00,0.70 0.92,0.90 C 0.76,1.02 0.36,0.98 0.12,0.92 C -0.02,0.76 0.05,0.48 0.03,0.26 C 0.02,0.14 0.06,0.08 0.14,0.05 Z" />
                  </clipPath>
                </defs>
              </svg>

              <div className="relative w-full max-w-[560px] lg:max-w-[600px]">
                {/* Minimal Floating Label positioned cleanly above the curve */}
                <motion.div
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2, ease: EASE_SMOOTH }}
                  className="mb-3 flex items-center gap-2.5"
                >
                  <span className="h-px w-6 bg-[#111111]" aria-hidden="true" />
                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.24em] text-[#111111]">
                    EXPLORE YOUR NEXT CHAPTER
                  </span>
                </motion.div>

                <div className="relative w-full aspect-[16/11]">
                  {/* Subtle editorial contour line behind for depth (no box or border) */}
                  <svg
                    viewBox="0 0 600 412"
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-3 w-[calc(100%+1.5rem)] h-[calc(100%+1.5rem)] text-[#CCCCCC]"
                  >
                    <path
                      d="M 98,28 C 245,-4 445,16 558,72 C 602,175 582,300 526,374 C 392,418 175,402 64,354"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1"
                      strokeDasharray="4 6"
                    />
                  </svg>

                  {/* Organically masked team collaboration photograph with crystal-clear contrast and soft perimeter fade */}
                  <div
                    className="relative w-full h-full overflow-hidden"
                    style={{
                      clipPath: 'url(#careers-hero-organic-mask)',
                      WebkitMaskImage:
                        'radial-gradient(ellipse 94% 92% at 52% 50%, #000000 76%, rgba(0,0,0,0.7) 90%, transparent 100%)',
                      maskImage:
                        'radial-gradient(ellipse 94% 92% at 52% 50%, #000000 76%, rgba(0,0,0,0.7) 90%, transparent 100%)',
                    }}
                  >
                    <Image
                      src="/images/careers-team.jpg"
                      alt="Acutix engineering and product team collaborating around a meeting table"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 600px"
                      className="object-cover object-[center_55%] scale-[1.04] contrast-[1.04]"
                    />
                  </div>
                </div>

                {/* Small Elegant Editorial Typography Overlay anchored along the lower-left edge */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.35, ease: EASE_SMOOTH }}
                  className="mt-3 sm:mt-2 relative z-10 max-w-[300px] sm:max-w-[340px] border-l-2 border-[#111111] pl-3.5 py-0.5 bg-white"
                >
                  <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#111111] leading-relaxed">
                    EVERY JOURNEY STARTS WITH AN OPPORTUNITY.
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2 & 3. Interactive Job Search + Current Job Openings */}
      <section id="open-positions" className="py-20 sm:py-24 border-b border-[#E5E5E5]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#666666] mb-3">
                OPEN ROLES
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111111]">
                Current Job Openings
              </h2>
            </div>
            <p className="text-sm text-[#555555] max-w-md">
              Select a role to review full responsibilities and qualifications, or submit your application directly.
            </p>
          </div>

          {/* Interactive Search, Category & Job-Type Filter Bar */}
          <div className="rounded-xl border border-[#D4D4D4] bg-[#FAFAFA] p-4 sm:p-5 mb-10 space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
              {/* Search */}
              <div className="lg:col-span-5 relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#666666]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by role, skills, or location..."
                  aria-label="Search open positions"
                  className="w-full rounded-lg border border-[#CCCCCC] bg-white pl-10 pr-9 py-2.5 text-sm text-[#111111] placeholder:text-[#888888] focus:border-[#111111] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#666666] hover:text-[#111111] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Category Filters */}
              <div className="lg:col-span-4 flex flex-wrap gap-1.5" role="group" aria-label="Filter by department">
                {JOB_CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      aria-pressed={active}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#111111] text-white border-[#111111]'
                          : 'bg-white text-[#555555] border-[#D4D4D4] hover:border-[#111111] hover:text-[#111111]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {/* Job-Type Filters */}
              <div className="lg:col-span-3 flex flex-wrap lg:justify-end gap-1.5" role="group" aria-label="Filter by employment type">
                {JOB_TYPES.map((type) => {
                  const active = selectedJobType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setSelectedJobType(type)}
                      aria-pressed={active}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0E7490] text-white border-[#0E7490]'
                          : 'bg-white text-[#555555] border-[#D4D4D4] hover:border-[#111111] hover:text-[#111111]'
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Modern Architectural Job Listing Rows */}
          {filteredJobs.length === 0 ? (
            <div className="rounded-xl border border-[#D4D4D4] py-14 px-6 text-center">
              <p className="text-lg font-bold text-[#111111] mb-2">
                No matching roles found
              </p>
              <p className="text-sm text-[#666666] mb-6">
                Try clearing your search or switching department and job-type filters.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center justify-center rounded-lg bg-[#111111] px-5 py-2.5 text-xs font-semibold text-white hover:bg-black transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="border-t border-[#111111] divide-y divide-[#D4D4D4]">
              {filteredJobs.map((job, idx) => {
                const Icon = job.icon;
                return (
                  <motion.article
                    key={job.id}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE_SMOOTH }}
                    className="group py-7 sm:py-8 transition-colors duration-200 hover:bg-[#FAFAFA] px-3 sm:px-5 -mx-3 sm:-mx-5 rounded-lg"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                      {/* Left: Icon, Category & Role Title */}
                      <div className="lg:col-span-5 flex items-start gap-4">
                        <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#D4D4D4] bg-white text-[#111111] transition-colors group-hover:border-[#111111]">
                          <Icon className="h-5 w-5" strokeWidth={1.75} />
                        </div>
                        <div>
                          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-[#0E7490] mb-1">
                            {job.category}
                          </span>
                          <h3
                            onClick={() => openJobModal(job, 'details')}
                            className="text-xl font-bold text-[#111111] tracking-tight cursor-pointer group-hover:underline decoration-1 underline-offset-4"
                          >
                            {job.title}
                          </h3>
                          <p className="text-sm text-[#555555] mt-1 leading-relaxed">
                            {job.summary}
                          </p>
                        </div>
                      </div>

                      {/* Middle: Experience, Employment Type & Location */}
                      <div className="lg:col-span-4 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-[#444444]">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-[#111111]" />
                          {job.experience}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Briefcase className="h-3.5 w-3.5 text-[#111111]" />
                          {job.employmentType}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-[#111111]" />
                          {job.location}
                        </span>
                      </div>

                      {/* Right: View Details & Apply Now */}
                      <div className="lg:col-span-3 flex flex-wrap lg:justify-end gap-3">
                        <button
                          type="button"
                          onClick={() => openJobModal(job, 'details')}
                          className="rounded-lg border border-[#CCCCCC] bg-white px-4 py-2.5 text-xs font-semibold text-[#111111] transition-colors duration-200 hover:border-[#111111] cursor-pointer"
                        >
                          View Details
                        </button>
                        <button
                          type="button"
                          onClick={() => openJobModal(job, 'apply')}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#111111] px-4 py-2.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-black cursor-pointer"
                        >
                          <span>Apply Now</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 5. Company Culture Gallery with Lightbox */}
      <section id="company-culture" className="py-20 sm:py-24 border-b border-[#E5E5E5] bg-[#FAFAFA]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#666666] mb-3">
                LIFE AT ACUTIX
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111111]">
                Tech Meetups &amp; Events
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-base text-[#555555] leading-relaxed">
                At Acutix Soft LLP, we believe that great tech is built by happy, connected teams. From engaging tech meetups and events to lively team activities, our culture thrives on collaboration, creativity, and continuous learning. Here&apos;s a glimpse into life at Acutix!
              </p>
            </div>
          </div>

          {/* Editorial Asymmetric Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-12 gap-4">
            {GALLERY_IMAGES.map((item, idx) => {
              // Thoughtful editorial span rhythm across all 8 images
              const spanClasses = [
                'col-span-2 md:col-span-6 aspect-[16/10]',
                'col-span-1 md:col-span-3 aspect-[4/3] md:aspect-auto md:h-full',
                'col-span-1 md:col-span-3 aspect-[4/3] md:aspect-auto md:h-full',
                'col-span-1 md:col-span-4 aspect-[4/3]',
                'col-span-1 md:col-span-4 aspect-[4/3]',
                'col-span-2 md:col-span-4 aspect-[4/3]',
                'col-span-2 md:col-span-6 aspect-[16/9]',
                'col-span-2 md:col-span-6 aspect-[16/9]',
              ][idx];

              return (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`Open ${item.caption}`}
                  className={`group relative overflow-hidden rounded-lg border border-[#D4D4D4] bg-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#111111] ${spanClasses}`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />
                  <span className="pointer-events-none absolute bottom-3 left-3 rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#111111] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    View Photo
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Perks & Benefits */}
      <section className="py-20 sm:py-24 border-b border-[#E5E5E5] bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#666666] mb-3">
              BENEFITS
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111111]">
              Perks and Benefits
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PERKS.map((perk, idx) => {
              const Icon = perk.icon;
              return (
                <motion.div
                  key={perk.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06, ease: EASE_SMOOTH }}
                  className="rounded-xl border border-[#D4D4D4] bg-white p-7 sm:p-8 transition-colors duration-200 hover:border-[#111111] flex items-start gap-5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#D4D4D4] bg-[#FAFAFA] text-[#111111]">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#111111] mb-2">
                      {perk.title}
                    </h3>
                    <p className="text-sm text-[#555555] leading-relaxed">
                      {perk.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Final CTA */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#111111] bg-[#FAFAFA] px-6 py-12 sm:px-12 sm:py-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0E7490] mb-3">
                JOIN ACUTIX SOFT LLP
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] mb-3">
                Ready to Grow With Us?
              </h2>
              <p className="text-base text-[#555555] leading-relaxed">
                Bring your engineering, design, or cloud expertise to a team where ownership, craftsmanship, and continuous learning drive every release.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => openJobModal(JOB_OPENINGS[0], 'apply')}
                className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#111111] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-black cursor-pointer"
              >
                <span>Apply Now</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="https://www.linkedin.com/company/acutix-soft-llp/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#CCCCCC] bg-white px-5 py-3.5 text-sm font-semibold text-[#111111] transition-colors duration-200 hover:border-[#111111]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Job Details & Application Modal */}
      <AnimatePresence>
        {detailJob && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDetailJob(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="job-modal-title"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: EASE_SMOOTH }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-xl border border-[#111111] bg-white p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E5E5E5]">
                <div>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-[#0E7490] mb-1.5">
                    {detailJob.category}
                  </span>
                  <h3
                    id="job-modal-title"
                    className="text-2xl font-bold text-[#111111] tracking-tight"
                  >
                    {modalMode === 'details'
                      ? detailJob.title
                      : `Apply for ${form.role}`}
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs font-medium text-[#555555]">
                    <span>{detailJob.rawExperienceLabel}</span>
                    <span>·</span>
                    <span>{detailJob.location}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setDetailJob(null)}
                  aria-label="Close modal"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#D4D4D4] text-[#111111] hover:border-[#111111] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Mode Switcher inside Modal */}
              <div className="flex gap-2 pt-5 pb-6">
                <button
                  type="button"
                  onClick={() => setModalMode('details')}
                  className={`px-4 py-2 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                    modalMode === 'details'
                      ? 'bg-[#111111] text-white border-[#111111]'
                      : 'bg-white text-[#555555] border-[#D4D4D4] hover:border-[#111111] hover:text-[#111111]'
                  }`}
                >
                  Role Overview
                </button>
                <button
                  type="button"
                  onClick={() => setModalMode('apply')}
                  className={`px-4 py-2 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                    modalMode === 'apply'
                      ? 'bg-[#111111] text-white border-[#111111]'
                      : 'bg-white text-[#555555] border-[#D4D4D4] hover:border-[#111111] hover:text-[#111111]'
                  }`}
                >
                  Application Form
                </button>
              </div>

              {modalMode === 'details' ? (
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#111111] mb-2">
                      Role Summary
                    </h4>
                    <p className="text-sm text-[#444444] leading-relaxed">
                      {detailJob.summary}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#111111] mb-2.5">
                      Key Responsibilities
                    </h4>
                    <ul className="space-y-2 border-l-2 border-[#111111] pl-4">
                      {detailJob.responsibilities.map((item, i) => (
                        <li key={i} className="text-sm text-[#444444] leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#111111] mb-2.5">
                      Qualifications
                    </h4>
                    <ul className="space-y-2 border-l-2 border-[#D4D4D4] pl-4">
                      {detailJob.qualifications.map((item, i) => (
                        <li key={i} className="text-sm text-[#444444] leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-5 border-t border-[#E5E5E5] flex flex-wrap items-center justify-between gap-4">
                    <a
                      href="https://www.linkedin.com/company/acutix-soft-llp/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#555555] hover:text-[#111111]"
                    >
                      <span>View Company on LinkedIn</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setModalMode('apply')}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#111111] px-6 py-2.5 text-xs font-semibold text-white hover:bg-black transition-colors cursor-pointer"
                    >
                      <span>Apply for This Role</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="apply-fullName"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#111111]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="apply-fullName"
                        name="fullName"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={handleFieldChange}
                        placeholder="Your full name"
                        className={inputClass(Boolean(formErrors.fullName))}
                      />
                      {formErrors.fullName && (
                        <p className="mt-1 text-xs font-medium text-[#111111]">
                          {formErrors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="apply-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#111111]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="apply-email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleFieldChange}
                        placeholder="you@example.com"
                        className={inputClass(Boolean(formErrors.email))}
                      />
                      {formErrors.email && (
                        <p className="mt-1 text-xs font-medium text-[#111111]">
                          {formErrors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="apply-phone"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#111111]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="apply-phone"
                        name="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={handleFieldChange}
                        placeholder="+91 00000 00000"
                        className={inputClass(Boolean(formErrors.phone))}
                      />
                      {formErrors.phone && (
                        <p className="mt-1 text-xs font-medium text-[#111111]">
                          {formErrors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="apply-role"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#111111]"
                      >
                        Position *
                      </label>
                      <select
                        id="apply-role"
                        name="role"
                        value={form.role}
                        onChange={handleFieldChange}
                        className={inputClass(false)}
                      >
                        {JOB_OPENINGS.map((j) => (
                          <option key={j.id} value={j.title}>
                            {j.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="apply-experience"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#111111]"
                      >
                        Years of Experience *
                      </label>
                      <input
                        id="apply-experience"
                        name="experience"
                        type="text"
                        required
                        value={form.experience}
                        onChange={handleFieldChange}
                        placeholder="e.g., 4 years"
                        className={inputClass(Boolean(formErrors.experience))}
                      />
                      {formErrors.experience && (
                        <p className="mt-1 text-xs font-medium text-[#111111]">
                          {formErrors.experience}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="apply-portfolio"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#111111]"
                      >
                        Portfolio / LinkedIn URL
                      </label>
                      <input
                        id="apply-portfolio"
                        name="portfolioUrl"
                        type="url"
                        value={form.portfolioUrl}
                        onChange={handleFieldChange}
                        placeholder="https://linkedin.com/in/..."
                        className={inputClass(false)}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="apply-coverNote"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#111111]"
                    >
                      Why Acutix &amp; Relevant Work *
                    </label>
                    <textarea
                      id="apply-coverNote"
                      name="coverNote"
                      rows={4}
                      required
                      value={form.coverNote}
                      onChange={handleFieldChange}
                      placeholder="Briefly describe your recent projects, core stack, and availability..."
                      className={`${inputClass(Boolean(formErrors.coverNote))} resize-y`}
                    />
                    {formErrors.coverNote && (
                      <p className="mt-1 text-xs font-medium text-[#111111]">
                        {formErrors.coverNote}
                      </p>
                    )}
                  </div>

                  {applicationSuccess && (
                    <div
                      role="status"
                      className="flex items-start gap-3 rounded-lg border border-[#111111] bg-[#FAFAFA] p-4 text-sm text-[#111111]"
                    >
                      <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
                      <span className="font-medium leading-relaxed">
                        {applicationSuccess}
                      </span>
                    </div>
                  )}

                  <div className="pt-4 border-t border-[#E5E5E5] flex flex-wrap items-center justify-between gap-4">
                    <a
                      href="https://www.linkedin.com/company/acutix-soft-llp/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#555555] hover:text-[#111111]"
                    >
                      <span>Or apply via LinkedIn</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#111111] px-6 py-2.5 text-xs font-semibold text-white hover:bg-black disabled:opacity-60 cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Application</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 5b. Culture Gallery Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
          >
            <div
              className="relative max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-3 flex items-center justify-between text-white">
                <span className="text-xs font-semibold uppercase tracking-[0.18em]">
                  {GALLERY_IMAGES[lightboxIdx].caption}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  aria-label="Close lightbox"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/25 bg-black/50 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-black">
                <Image
                  src={GALLERY_IMAGES[lightboxIdx].src}
                  alt={GALLERY_IMAGES[lightboxIdx].alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>

              <div className="mt-4 flex items-center justify-between text-white">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + GALLERY_IMAGES.length) %
                        GALLERY_IMAGES.length
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 px-4 py-2 text-xs font-semibold hover:bg-white hover:text-black transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous</span>
                </button>
                <span className="text-xs font-mono">
                  {lightboxIdx + 1} / {GALLERY_IMAGES.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx + 1) % GALLERY_IMAGES.length)
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 px-4 py-2 text-xs font-semibold hover:bg-white hover:text-black transition-colors cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ToastContainer position="bottom-right" />
    </div>
  );
};

export default CareersSection;
