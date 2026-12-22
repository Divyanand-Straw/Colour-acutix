'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Compass,
  Expand,
  Handshake,
  Laptop,
  Lightbulb,
  Share2,
  Users,
  X,
} from 'lucide-react';
import { sendForm } from '../lib/sendForm';

type GalleryCategory = 'All' | 'MoU Signings' | 'Campus Engagement';

interface AcademicPartner {
  id: string;
  index: string;
  name: string;
  shortName: string;
  logo: string;
  location: string;
  partnershipType: string;
  summary: string;
  focusAreas: string[];
  featuredPhotoId: string;
}

interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  institution: string;
  partnerId: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  alt: string;
}

interface ImpactPillar {
  number: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}

const ACADEMIC_PARTNERS: AcademicPartner[] = [
  {
    id: 'vels',
    index: '01',
    name: 'VISTAS – Vels Institute of Science, Technology and Advanced Studies',
    shortName: 'VISTAS',
    logo: '/logo_vistas.png',
    location: 'Chennai, Tamil Nadu',
    partnershipType: 'Academic MoU & Guest Sessions',
    summary:
      'Premier collaborative partnership with VISTAS – Vels Institute of Science, Technology and Advanced Studies connecting university faculty and students with Acutix practitioners through formal MoU initiatives, expert guest lectures, and knowledge exchange.',
    focusAreas: [
      'Technical Workshops',
      'Knowledge Exchange',
      'Industry–Academia Interaction',
    ],
    featuredPhotoId: 'mou-vels',
  },
  {
    id: 'jeppiaar',
    index: '02',
    name: 'JIT – Jeppiaar Institute of Technology',
    shortName: 'JIT',
    logo: '/logo_jit.jpg',
    location: 'Sriperumbudur, Tamil Nadu',
    partnershipType: 'MoU, Mentoring & Project Reviews',
    summary:
      'Active campus collaboration with JIT – Jeppiaar Institute of Technology spanning formal MoU signing, interactive project mentoring roundtables, technical evaluations, and student capability development.',
    focusAreas: [
      'Student Mentorship',
      'Innovation & Joint Initiatives',
      'Internship Opportunities',
    ],
    featuredPhotoId: 'mou-jeppiaar',
  },
  {
    id: 'srm',
    index: '03',
    name: 'SRM Valliammai Engineering College',
    shortName: 'SRM Valliammai',
    logo: '/logo_srmv.png',
    location: 'Chennai, Tamil Nadu',
    partnershipType: 'Memorandum of Understanding',
    summary:
      'Strategic industry–academia alliance with SRM Valliammai Engineering College focused on bridging academic engineering fundamentals with real-world software engineering workflows, technical mentorship, and collaborative student initiatives.',
    focusAreas: [
      'Industry–Academia Interaction',
      'Technical Workshops',
      'Student Mentorship',
    ],
    featuredPhotoId: 'mou-srm',
  },
  {
    id: 'saec',
    index: '04',
    name: 'S.A. Engineering College',
    shortName: 'S.A. Engineering College',
    logo: '/logo_saec.png',
    location: 'Chennai, Tamil Nadu',
    partnershipType: 'MoU & Student Engagement',
    summary:
      'Formal institutional partnership with S.A. Engineering College supporting applied technical learning, student recognition programs, internship pathways, and faculty-guided industry engagement.',
    focusAreas: [
      'Internship Opportunities',
      'Student Mentorship',
      'Knowledge Exchange',
    ],
    featuredPhotoId: 'mou-saec',
  },
];

const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'mou-vels',
    src: '/images/collaborations/mou-vels.jpg',
    title: 'Formal MoU Signing with VISTAS',
    institution: 'VISTAS – Vels Institute of Science, Technology and Advanced Studies',
    partnerId: 'vels',
    category: 'MoU Signings',
    caption:
      'Official MoU exchange at VISTAS – Vels Institute of Science, Technology and Advanced Studies establishing an ongoing framework for industry–academia knowledge exchange.',
    alt: 'Acutix signs MoU with VISTAS – Vels Institute of Science, Technology and Advanced Studies officials',
  },
  {
    id: 'mou-jeppiaar',
    src: '/images/collaborations/mou-jeppiaar.jpg',
    title: 'Formal MoU Signing with JIT – Jeppiaar Institute of Technology',
    institution: 'JIT – Jeppiaar Institute of Technology',
    partnerId: 'jeppiaar',
    category: 'MoU Signings',
    caption:
      'On-stage MoU exchange ceremony at JIT – Jeppiaar Institute of Technology bringing Acutix engineering mentors and academic leadership together on a shared roadmap.',
    alt: 'Acutix signs MoU with JIT – Jeppiaar Institute of Technology leadership on auditorium stage',
  },
  {
    id: 'mou-srm',
    src: '/images/collaborations/mou-srm.jpg',
    title: 'Formal MoU Signing with SRM Valliammai Engineering College',
    institution: 'SRM Valliammai Engineering College',
    partnerId: 'srm',
    category: 'MoU Signings',
    caption:
      'Exchange of the signed Memorandum of Understanding between Acutix and SRM Valliammai Engineering College leadership during the campus academic event.',
    alt: 'Acutix signs MoU with SRM Valliammai Engineering College leadership',
  },
  {
    id: 'mou-saec',
    src: '/images/collaborations/mou-saec.jpg',
    title: 'Formal MoU Signing with S.A. Engineering College',
    institution: 'S.A. Engineering College',
    partnerId: 'saec',
    category: 'MoU Signings',
    caption:
      'Acutix and S.A. Engineering College faculty formalizing collaboration for internships, mentoring, and joint academic programs.',
    alt: 'Acutix signs MoU with S.A. Engineering College faculty',
  },
  {
    id: 'jeppiaar-roundtable',
    src: '/images/collaborations/jeppiaar-roundtable.jpg',
    title: 'Student Project Mentoring Roundtable',
    institution: 'JIT – Jeppiaar Institute of Technology',
    partnerId: 'jeppiaar',
    category: 'Campus Engagement',
    caption:
      'Interactive roundtable session with students and faculty at JIT – Jeppiaar Institute of Technology reviewing live technical demonstrations and engineering approaches.',
    alt: 'Interactive mentoring roundtable with students and faculty at JIT – Jeppiaar Institute of Technology',
  },
  {
    id: 'vels-lecture',
    src: '/images/collaborations/vels-lecture.jpg',
    title: 'Guest Lecture & Faculty Felicitation',
    institution: 'VISTAS – Vels Institute of Science, Technology and Advanced Studies',
    partnerId: 'vels',
    category: 'Campus Engagement',
    caption:
      'VISTAS – Vels Institute of Science, Technology and Advanced Studies faculty presenting an appreciation memento following an industry guest lecture on digital systems and AI.',
    alt: 'Guest lecture appreciation ceremony with VISTAS – Vels Institute of Science, Technology and Advanced Studies faculty',
  },
  {
    id: 'saec-students',
    src: '/images/collaborations/saec-students.jpg',
    title: 'Student Certification & Cohort Recognition',
    institution: 'S.A. Engineering College',
    partnerId: 'saec',
    category: 'Campus Engagement',
    caption:
      'Participating students recognized on stage alongside S.A. Engineering College faculty and Acutix mentors.',
    alt: 'Students and faculty holding certificates on stage at S.A. Engineering College',
  },
  {
    id: 'jeppiaar-group',
    src: '/images/collaborations/jeppiaar-group.jpg',
    title: 'Institutional Cohort & Leadership Photo',
    institution: 'JIT – Jeppiaar Institute of Technology',
    partnerId: 'jeppiaar',
    category: 'Campus Engagement',
    caption:
      'Students, academic coordinators, and Acutix representatives celebrating completed partnership milestones at JIT – Jeppiaar Institute of Technology.',
    alt: 'Group photograph of students, faculty, and Acutix team at JIT – Jeppiaar Institute of Technology',
  },
  {
    id: 'jeppiaar-memento',
    src: '/images/collaborations/jeppiaar-memento.jpg',
    title: 'Academic Event Recognition',
    institution: 'JIT – Jeppiaar Institute of Technology',
    partnerId: 'jeppiaar',
    category: 'Campus Engagement',
    caption:
      'Traditional felicitation and memento presentation honoring collaborative industry participation at JIT – Jeppiaar Institute of Technology.',
    alt: 'On-stage felicitation ceremony at JIT – Jeppiaar Institute of Technology',
  },
  {
    id: 'saec-ceremony',
    src: '/images/collaborations/saec-ceremony.jpg',
    title: 'Partnership Felicitation at S.A. Engineering College',
    institution: 'S.A. Engineering College',
    partnerId: 'saec',
    category: 'Campus Engagement',
    caption:
      'Formal campus ceremony strengthening ties between faculty leadership and Acutix industry mentors.',
    alt: 'On-stage felicitation with S.A. Engineering College leadership',
  },
  {
    id: 'jeppiaar-felicitation',
    src: '/images/collaborations/jeppiaar-felicitation.jpg',
    title: 'Leadership Exchange on Stage',
    institution: 'JIT – Jeppiaar Institute of Technology',
    partnerId: 'jeppiaar',
    category: 'Campus Engagement',
    caption:
      'Academic administrators and Acutix leadership recognizing mutual commitment to student technical readiness at JIT – Jeppiaar Institute of Technology.',
    alt: 'Campus leadership honoring Acutix representative on stage at JIT – Jeppiaar Institute of Technology',
  },
];

const IMPACT_PILLARS: ImpactPillar[] = [
  {
    number: '01',
    title: 'Industry–Academia Interaction',
    description:
      'Structured institutional dialogues and formal MoUs aligning academic direction with modern engineering standards.',
    icon: Building2,
  },
  {
    number: '02',
    title: 'Student Mentorship',
    description:
      'Direct project roundtables and architecture guidance from practicing engineers to build real problem-solving habits.',
    icon: Compass,
  },
  {
    number: '03',
    title: 'Internship Opportunities',
    description:
      'Clear pathways for motivated students to contribute alongside engineering teams and gain hands-on product exposure.',
    icon: Briefcase,
  },
  {
    number: '04',
    title: 'Technical Workshops',
    description:
      'Focused guest lectures and practical campus sessions introducing current software tools, AI workflows, and design thinking.',
    icon: Laptop,
  },
  {
    number: '05',
    title: 'Knowledge Exchange',
    description:
      'Two-way sharing between faculty researchers and industry builders to keep learning relevant and grounded in practice.',
    icon: Share2,
  },
  {
    number: '06',
    title: 'Innovation & Joint Initiatives',
    description:
      'Collaborative student initiatives, applied prototypes, and institutional programs that turn classroom ideas into action.',
    icon: Lightbulb,
  },
];

function RevealBlock({
  children,
  className = '',
  delayMs = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.12 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function CollaborationsSection() {
  const [selectedPartnerId, setSelectedPartnerId] = useState<string>('vels');
  const [galleryCategory, setGalleryCategory] = useState<GalleryCategory>('All');
  const [activePhotoIndex, setActivePhotoIndex] = useState<number>(0);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);

  const [isMouModalOpen, setIsMouModalOpen] = useState<boolean>(false);
  const [mouForm, setMouForm] = useState({
    institution: '',
    contactPerson: '',
    email: '',
    scope: 'Academic MoU & Student Programs',
    message: '',
  });
  const [mouSubmitting, setMouSubmitting] = useState(false);
  const [mouSuccess, setMouSuccess] = useState(false);
  const [mouError, setMouError] = useState('');

  const thumbnailRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const gallerySectionRef = useRef<HTMLElement | null>(null);
  const isFirstGalleryRender = useRef(true);

  const filteredPhotos = useMemo(() => {
    if (galleryCategory === 'All') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((photo) => photo.category === galleryCategory);
  }, [galleryCategory]);

  const safeActiveIndex =
    activePhotoIndex >= 0 && activePhotoIndex < filteredPhotos.length ? activePhotoIndex : 0;
  const currentPhoto = filteredPhotos[safeActiveIndex] || GALLERY_PHOTOS[0];
  const selectedPartner =
    ACADEMIC_PARTNERS.find((p) => p.id === selectedPartnerId) || ACADEMIC_PARTNERS[0];

  const handleCategoryChange = (category: GalleryCategory) => {
    setGalleryCategory(category);
    setActivePhotoIndex(0);
  };

  const goToPrevPhoto = useCallback(() => {
    setActivePhotoIndex((prev) =>
      prev <= 0 ? filteredPhotos.length - 1 : prev - 1
    );
  }, [filteredPhotos.length]);

  const goToNextPhoto = useCallback(() => {
    setActivePhotoIndex((prev) =>
      prev >= filteredPhotos.length - 1 ? 0 : prev + 1
    );
  }, [filteredPhotos.length]);

  const jumpToPartnerPhoto = (photoId: string) => {
    setGalleryCategory('All');
    const idx = GALLERY_PHOTOS.findIndex((p) => p.id === photoId);
    if (idx !== -1) {
      setActivePhotoIndex(idx);
    }
    gallerySectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    if (isFirstGalleryRender.current) {
      isFirstGalleryRender.current = false;
      return;
    }
    const carousel = carouselRef.current;
    const activeThumb = thumbnailRefs.current[safeActiveIndex];
    if (carousel && activeThumb) {
      const targetLeft =
        activeThumb.offsetLeft - (carousel.clientWidth - activeThumb.clientWidth) / 2;
      carousel.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: 'smooth',
      });
    }
  }, [safeActiveIndex]);

  useEffect(() => {
    if (lightboxOpen || filteredPhotos.length <= 1) return;
    const timer = window.setInterval(() => {
      goToNextPhoto();
    }, 2000);
    return () => window.clearInterval(timer);
  }, [lightboxOpen, filteredPhotos.length, goToNextPhoto]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft') goToPrevPhoto();
      if (e.key === 'ArrowRight') goToNextPhoto();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, goToPrevPhoto, goToNextPhoto]);

  const scrollCarouselBy = (direction: 'left' | 'right') => {
    const el = carouselRef.current;
    if (!el) return;
    const distance = direction === 'left' ? -320 : 320;
    el.scrollBy({ left: distance, behavior: 'smooth' });
  };

  const handleMouSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMouSubmitting(true);
    setMouError('');
    setMouSuccess(false);

    const res = await sendForm({
      type: 'Academic MoU Request',
      institution: mouForm.institution,
      name: mouForm.contactPerson,
      email: mouForm.email,
      subject: mouForm.scope,
      message:
        mouForm.message ||
        `Partnership inquiry from ${mouForm.institution} regarding ${mouForm.scope}.`,
    });
    setMouSubmitting(false);

    if (res.success) {
      setMouSuccess(true);
      setTimeout(() => {
        setIsMouModalOpen(false);
        setMouSuccess(false);
        setMouForm({
          institution: '',
          contactPerson: '',
          email: '',
          scope: 'Academic MoU & Student Programs',
          message: '',
        });
      }, 2400);
    } else {
      setMouError(res.error || 'Could not submit your inquiry. Please try again.');
    }
  };

  return (
    <div className="bg-white text-[#111111] selection:bg-[#111111] selection:text-white">
      {/* 1. HERO SECTION */}
      <section className="border-b border-[#E5E5E5] bg-white pt-28 pb-16 lg:pt-28 lg:pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <RevealBlock>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E5E5] pb-5 mb-10">
              <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#666666]">
                <span className="h-2 w-2 rounded-full bg-[#0E7490]" />
                Academic &amp; Industry Collaborations
              </div>
              <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#777777]">
                4 Partner Institutions · MoU Network
              </span>
            </div>

            <div className="grid lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-8">
                <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-semibold tracking-[-0.03em] leading-[1.04] text-[#111111]">
                  Building Partnerships.{' '}
                  <span className="text-[#0E7490]">Creating Possibilities.</span>
                </h1>
              </div>

              <div className="lg:col-span-4 lg:pb-1">
                <p className="text-base sm:text-lg leading-relaxed text-[#555555] mb-7">
                  Connecting industry and academia to empower innovation, knowledge
                  sharing and future-ready talent.
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="#partners"
                    className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0E7490]"
                  >
                    Our Academic Partners
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#gallery"
                    className="inline-flex items-center gap-2 rounded-full border border-[#D4D4D4] bg-white px-5 py-3 text-sm font-medium text-[#111111] transition-colors hover:border-[#111111]"
                  >
                    Partnerships in Action
                  </a>
                </div>
              </div>
            </div>

            {/* Subtle editorial index strip */}
            <div className="mt-14 pt-7 border-t border-[#E5E5E5] grid grid-cols-2 sm:grid-cols-4 gap-7">
              {ACADEMIC_PARTNERS.map((partner) => (
                <button
                  key={partner.id}
                  type="button"
                  onClick={() => {
                    setSelectedPartnerId(partner.id);
                    document
                      .getElementById('partners')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="group text-left transition-colors"
                >
                  <div className="text-[11px] font-semibold tracking-[0.18em] text-[#888888] group-hover:text-[#0E7490] transition-colors">
                    {partner.index}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#111111] group-hover:text-[#0E7490] transition-colors line-clamp-1">
                    {partner.shortName}
                  </div>
                  <div className="mt-0.5 text-xs text-[#666666]">
                    {partner.partnershipType}
                  </div>
                </button>
              ))}
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 2. OUR ACADEMIC PARTNERS */}
      <section id="partners" className="border-b border-[#E5E5E5] bg-[#FAFAFA] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <RevealBlock>
            <div className="grid lg:grid-cols-12 gap-7 items-end mb-14">
              <div className="lg:col-span-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0E7490] mb-3">
                  Institutional Network
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-[-0.025em] leading-[1.1] text-[#111111]">
                  Our Academic Partners
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm sm:text-base leading-relaxed text-[#555555]">
                  Formal Memoranda of Understanding with leading universities and
                  engineering colleges to align mentorship, workshops, and talent
                  readiness.
                </p>
              </div>
            </div>
          </RevealBlock>

          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Editorial interactive directory rows (left 7 cols) */}
            <div className="lg:col-span-7 border-t border-[#D4D4D4]">
              {ACADEMIC_PARTNERS.map((partner) => {
                const isSelected = partner.id === selectedPartner.id;
                return (
                  <div
                    key={partner.id}
                    onClick={() => setSelectedPartnerId(partner.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedPartnerId(partner.id);
                      }
                    }}
                    className={`group cursor-pointer border-b border-[#D4D4D4] py-7 transition-colors duration-300 ${
                      isSelected ? 'bg-white px-5 -mx-5' : 'hover:bg-white/70'
                    }`}
                  >
                    <div className="flex items-start gap-5">
                      <span
                        className={`mt-1 text-xs font-semibold tracking-[0.16em] transition-colors ${
                          isSelected ? 'text-[#0E7490]' : 'text-[#888888]'
                        }`}
                      >
                        {partner.index}
                      </span>

                      <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-[#E5E5E5] bg-white p-2">
                        <img
                          src={partner.logo}
                          alt={`${partner.name} official logo`}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-[#111111] group-hover:text-[#0E7490] transition-colors">
                            {partner.name}
                          </h3>
                          <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#777777]">
                            {partner.location}
                          </span>
                        </div>

                        <p className="mt-2.5 text-sm leading-relaxed text-[#555555]">
                          {partner.summary}
                        </p>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap gap-2">
                            {partner.focusAreas.map((area) => (
                              <span
                                key={area}
                                className="inline-block border border-[#E5E5E5] bg-[#FAFAFA] px-2.5 py-1 text-[11px] font-medium text-[#333333]"
                              >
                                {area}
                              </span>
                            ))}
                          </div>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedPartnerId(partner.id);
                              jumpToPartnerPhoto(partner.featuredPhotoId);
                            }}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111111] hover:text-[#0E7490] transition-colors"
                          >
                            View MoU Photo
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Editorial spotlight panel (right 5 cols) */}
            <div className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="border border-[#D4D4D4] bg-white p-7 sm:p-9">
                <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-5">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0E7490]">
                    Partner Spotlight · {selectedPartner.index}
                  </span>
                  <span className="text-xs font-medium text-[#666666]">
                    {selectedPartner.partnershipType}
                  </span>
                </div>

                <div className="mt-7 flex items-center gap-5">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center border border-[#E5E5E5] bg-white p-2.5">
                    <img
                      src={selectedPartner.logo}
                      alt={`${selectedPartner.name} logo`}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold leading-snug text-[#111111]">
                      {selectedPartner.name}
                    </h3>
                    <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#666666]">
                      {selectedPartner.location}
                    </p>
                  </div>
                </div>

                <p className="mt-6 text-sm leading-relaxed text-[#555555]">
                  {selectedPartner.summary}
                </p>

                <div className="mt-7 border-t border-[#E5E5E5] pt-6">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#777777] mb-3.5">
                    Active Collaboration Pillars
                  </div>
                  <ul className="space-y-2.5">
                    {selectedPartner.focusAreas.map((area) => (
                      <li
                        key={area}
                        className="flex items-center gap-2.5 text-sm font-medium text-[#111111]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#0E7490]" />
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => jumpToPartnerPhoto(selectedPartner.featuredPhotoId)}
                    className="inline-flex items-center gap-2 bg-[#111111] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#0E7490]"
                  >
                    See Partner Gallery
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMouForm((prev) => ({
                        ...prev,
                        institution: '',
                      }));
                      setIsMouModalOpen(true);
                    }}
                    className="inline-flex items-center gap-2 border border-[#D4D4D4] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#111111] transition-colors hover:border-[#111111]"
                  >
                    Inquire About MoU
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PARTNERSHIPS IN ACTION (MoU & COLLABORATION GALLERY) */}
      <section ref={gallerySectionRef} id="gallery" className="border-b border-[#E5E5E5] bg-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <RevealBlock>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-7 mb-12">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0E7490] mb-3">
                  MoU Signings &amp; Campus Moments
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-[-0.025em] leading-[1.1] text-[#111111]">
                  Partnerships in Action
                </h2>
              </div>

              {/* Minimal filter tabs */}
              <div className="flex flex-wrap items-center gap-2">
                {(['All', 'MoU Signings', 'Campus Engagement'] as GalleryCategory[]).map(
                  (category) => {
                    const active = galleryCategory === category;
                    const count =
                      category === 'All'
                        ? GALLERY_PHOTOS.length
                        : GALLERY_PHOTOS.filter((p) => p.category === category).length;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => handleCategoryChange(category)}
                        className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors border ${
                          active
                            ? 'border-[#111111] bg-[#111111] text-white'
                            : 'border-[#D4D4D4] bg-white text-[#555555] hover:border-[#111111] hover:text-[#111111]'
                        }`}
                      >
                        {category} ({count})
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            {/* Large Featured Editorial Photograph */}
            <div className="border border-[#D4D4D4] bg-white">
              <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-[#141414]">
                <img
                  key={currentPhoto.id}
                  src={currentPhoto.src}
                  alt={currentPhoto.alt}
                  className="h-full w-full object-contain transition-opacity duration-500"
                />

                {/* Top-right fullscreen button */}
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Open photograph in fullscreen"
                  className="absolute top-4 right-4 inline-flex items-center gap-2 bg-white/95 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#111111] border border-[#D4D4D4] transition-colors hover:bg-[#111111] hover:text-white"
                >
                  <Expand className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Fullscreen</span>
                </button>

                {/* Prev / Next stage controls */}
                <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                  <button
                    type="button"
                    onClick={goToPrevPhoto}
                    aria-label="Previous photograph"
                    className="pointer-events-auto flex h-10 w-10 items-center justify-center border border-[#D4D4D4] bg-white/95 text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                </div>
                <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                  <button
                    type="button"
                    onClick={goToNextPhoto}
                    aria-label="Next photograph"
                    className="pointer-events-auto flex h-10 w-10 items-center justify-center border border-[#D4D4D4] bg-white/95 text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Caption & metadata bar */}
              <div className="grid md:grid-cols-12 gap-5 items-center border-t border-[#E5E5E5] px-6 py-6 sm:px-8">
                <div className="md:col-span-8">
                  <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0E7490]">
                    <span>{currentPhoto.institution}</span>
                    <span className="text-[#CCCCCC]">/</span>
                    <span className="text-[#666666]">{currentPhoto.category}</span>
                  </div>
                  <h3 className="mt-1.5 text-xl sm:text-2xl font-semibold tracking-tight text-[#111111]">
                    {currentPhoto.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#555555]">
                    {currentPhoto.caption}
                  </p>
                </div>

                <div className="md:col-span-4 flex md:justify-end items-center gap-4">
                  <span className="text-sm font-semibold tracking-[0.14em] text-[#111111]">
                    {String(safeActiveIndex + 1).padStart(2, '0')} /{' '}
                    {String(filteredPhotos.length).padStart(2, '0')}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={goToPrevPhoto}
                      aria-label="Previous slide"
                      className="flex h-9 w-9 items-center justify-center border border-[#D4D4D4] text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-white"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={goToNextPhoto}
                      aria-label="Next slide"
                      className="flex h-9 w-9 items-center justify-center border border-[#D4D4D4] text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#111111] hover:text-white"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Horizontal Thumbnail Carousel */}
            <div className="mt-7">
              <div className="flex items-center justify-between mb-3.5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#666666]">
                  Browse Archive ({filteredPhotos.length} Photographs)
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => scrollCarouselBy('left')}
                    aria-label="Scroll thumbnails left"
                    className="inline-flex h-8 w-8 items-center justify-center border border-[#D4D4D4] text-[#111111] hover:border-[#111111]"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollCarouselBy('right')}
                    aria-label="Scroll thumbnails right"
                    className="inline-flex h-8 w-8 items-center justify-center border border-[#D4D4D4] text-[#111111] hover:border-[#111111]"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div
                ref={carouselRef}
                className="flex gap-4 overflow-x-auto pb-3 scroll-smooth"
              >
                {filteredPhotos.map((photo, idx) => {
                  const isActive = idx === safeActiveIndex;
                  return (
                    <button
                      key={photo.id}
                      ref={(el) => {
                        thumbnailRefs.current[idx] = el;
                      }}
                      type="button"
                      onClick={() => setActivePhotoIndex(idx)}
                      className={`group shrink-0 w-44 sm:w-52 text-left transition-all ${
                        isActive ? 'opacity-100' : 'opacity-65 hover:opacity-100'
                      }`}
                    >
                      <div
                        className={`relative aspect-[16/10] w-full overflow-hidden border bg-[#161618] transition-all ${
                          isActive
                            ? 'border-[#111111] ring-1 ring-[#111111]'
                            : 'border-[#D4D4D4] group-hover:border-[#111111]'
                        }`}
                      >
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold text-[#111111] truncate">
                          {photo.institution}
                        </span>
                        <span
                          className={`text-[10px] font-semibold tracking-[0.14em] ${
                            isActive ? 'text-[#0E7490]' : 'text-[#888888]'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 4. COLLABORATION IMPACT ("Turning Partnerships into Opportunities") */}
      <section className="border-b border-[#E5E5E5] bg-[#FAFAFA] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <RevealBlock>
            <div className="grid lg:grid-cols-12 gap-7 items-end mb-14">
              <div className="lg:col-span-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0E7490] mb-3">
                  Collaboration Impact
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-[-0.025em] leading-[1.1] text-[#111111]">
                  Turning Partnerships into Opportunities
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm sm:text-base leading-relaxed text-[#555555]">
                  Every institutional collaboration is structured to deliver measurable
                  learning outcomes for students, faculty, and engineering teams.
                </p>
              </div>
            </div>
          </RevealBlock>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#D4D4D4] bg-white">
            {IMPACT_PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <RevealBlock
                  key={pillar.number}
                  delayMs={index * 60}
                  className="border-r border-b border-[#D4D4D4]"
                >
                  <div className="group h-full p-8 sm:p-9 transition-colors duration-300 hover:bg-[#FAFAFA]">
                    <div className="flex items-center justify-between mb-10">
                      <Icon
                        className="w-6 h-6 text-[#111111] transition-colors duration-300 group-hover:text-[#0E7490]"
                        strokeWidth={1.6}
                      />
                      <span className="text-xs font-semibold tracking-[0.18em] text-[#888888] group-hover:text-[#0E7490] transition-colors">
                        {pillar.number}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-[#111111] transition-transform duration-300 group-hover:translate-x-0.5">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#555555]">
                      {pillar.description}
                    </p>
                  </div>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. CLOSING SECTION */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-5xl mx-auto px-6 lg:px-10 text-center">
          <RevealBlock>
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0E7490] mb-4">
              <Handshake className="w-4 h-4" />
              Academic Alliances
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.03em] leading-[1.08] text-[#111111]">
              Let&apos;s Build the Future Together.
            </h2>

            <p className="mt-5 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed text-[#555555]">
              Partner with Acutix to bring technical workshops, student mentorship,
              internships, and industry–academia initiatives to your campus.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact?subject=Academic%20Partnership%20Inquiry"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#111111] px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#0E7490]"
              >
                Become Our Academic Partner
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                type="button"
                onClick={() => setIsMouModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-full border border-[#D4D4D4] bg-white px-7 py-4 text-sm font-semibold text-[#111111] transition-colors hover:border-[#111111]"
              >
                <Users className="w-4 h-4" />
                Initiate MoU Proposal
              </button>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* FULLSCREEN LIGHTBOX MODAL */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-black/95 text-white"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery Lightbox"
        >
          <div className="flex items-center justify-between border-b border-white/15 px-5 py-4 sm:px-8">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5EC6D9]">
                {currentPhoto.institution}
              </span>
              <h3 className="text-base sm:text-lg font-semibold text-white">
                {currentPhoto.title}
              </h3>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-xs font-semibold tracking-[0.16em] text-white/75">
                {String(safeActiveIndex + 1).padStart(2, '0')} /{' '}
                {String(filteredPhotos.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close fullscreen preview"
                className="flex h-10 w-10 items-center justify-center border border-white/25 text-white transition-colors hover:bg-white hover:text-[#111111]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="relative flex-1 flex items-center justify-center p-4 sm:p-10 overflow-hidden">
            <img
              src={currentPhoto.src}
              alt={currentPhoto.alt}
              className="max-h-full max-w-full object-contain"
            />

            <button
              type="button"
              onClick={goToPrevPhoto}
              aria-label="Previous image"
              className="absolute left-3 sm:left-6 flex h-11 w-11 items-center justify-center border border-white/25 bg-black/70 text-white transition-colors hover:bg-white hover:text-[#111111]"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={goToNextPhoto}
              aria-label="Next image"
              className="absolute right-3 sm:right-6 flex h-11 w-11 items-center justify-center border border-white/25 bg-black/70 text-white transition-colors hover:bg-white hover:text-[#111111]"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          <div className="border-t border-white/15 px-5 py-4 sm:px-8 text-center">
            <p className="text-xs sm:text-sm text-white/80 max-w-3xl mx-auto">
              {currentPhoto.caption}
            </p>
          </div>
        </div>
      )}

      {/* MoU PROPOSAL MODAL (Preserves /api/contact backend submission) */}
      {isMouModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Initiate Academic MoU Proposal"
        >
          <div className="relative w-full max-w-lg border border-[#D4D4D4] bg-white p-7 sm:p-9 shadow-xl">
            <button
              type="button"
              onClick={() => setIsMouModalOpen(false)}
              aria-label="Close modal"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center border border-[#E5E5E5] text-[#555555] hover:border-[#111111] hover:text-[#111111]"
            >
              <X className="w-4 h-4" />
            </button>

            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0E7490]">
              Academic Collaboration Desk
            </p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#111111]">
              Initiate an Academic MoU
            </h3>
            <p className="mt-1.5 text-sm text-[#555555]">
              Share your institution details and partnership focus areas. Our academic
              alliances team will respond directly.
            </p>

            {mouSuccess ? (
              <div className="mt-7 border border-[#E5E5E5] bg-[#FAFAFA] p-6 text-center">
                <CheckCircle2 className="w-8 h-8 text-[#0E7490] mx-auto mb-2.5" />
                <p className="text-base font-semibold text-[#111111]">
                  Partnership Inquiry Received
                </p>
                <p className="mt-1 text-sm text-[#555555]">
                  Thank you. Our academic collaborations team will reach out shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleMouSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#333333] mb-1.5">
                    Institution / University Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={mouForm.institution}
                    onChange={(e) =>
                      setMouForm((prev) => ({ ...prev, institution: e.target.value }))
                    }
                    placeholder="e.g. VISTAS – Vels Institute of Science, Technology and Advanced Studies"
                    className="w-full border border-[#D4D4D4] bg-white px-3.5 py-2.5 text-sm text-[#111111] outline-none focus:border-[#111111]"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#333333] mb-1.5">
                      Contact Person *
                    </label>
                    <input
                      type="text"
                      required
                      value={mouForm.contactPerson}
                      onChange={(e) =>
                        setMouForm((prev) => ({ ...prev, contactPerson: e.target.value }))
                      }
                      placeholder="Dean / HOD / Coordinator"
                      className="w-full border border-[#D4D4D4] bg-white px-3.5 py-2.5 text-sm text-[#111111] outline-none focus:border-[#111111]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#333333] mb-1.5">
                      Official Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={mouForm.email}
                      onChange={(e) =>
                        setMouForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="name@university.edu"
                      className="w-full border border-[#D4D4D4] bg-white px-3.5 py-2.5 text-sm text-[#111111] outline-none focus:border-[#111111]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#333333] mb-1.5">
                    Collaboration Focus
                  </label>
                  <select
                    value={mouForm.scope}
                    onChange={(e) =>
                      setMouForm((prev) => ({ ...prev, scope: e.target.value }))
                    }
                    className="w-full border border-[#D4D4D4] bg-white px-3.5 py-2.5 text-sm text-[#111111] outline-none focus:border-[#111111]"
                  >
                    <option value="Academic MoU & Student Programs">
                      Academic MoU &amp; Student Programs
                    </option>
                    <option value="Technical Workshops & Guest Lectures">
                      Technical Workshops &amp; Guest Lectures
                    </option>
                    <option value="Internship Opportunities & Mentorship">
                      Internship Opportunities &amp; Mentorship
                    </option>
                    <option value="Innovation & Joint Initiatives">
                      Innovation &amp; Joint Initiatives
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#333333] mb-1.5">
                    Partnership Notes
                  </label>
                  <textarea
                    rows={3}
                    value={mouForm.message}
                    onChange={(e) =>
                      setMouForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Share your proposed objectives, department, or tentative timeline."
                    className="w-full border border-[#D4D4D4] bg-white px-3.5 py-2.5 text-sm text-[#111111] outline-none focus:border-[#111111]"
                  />
                </div>

                {mouError && (
                  <p className="text-xs font-medium text-red-600">{mouError}</p>
                )}

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsMouModalOpen(false)}
                    className="border border-[#D4D4D4] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#555555] hover:border-[#111111] hover:text-[#111111]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={mouSubmitting}
                    className="bg-[#111111] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#0E7490] disabled:opacity-60"
                  >
                    {mouSubmitting ? 'Submitting...' : 'Submit Inquiry'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
