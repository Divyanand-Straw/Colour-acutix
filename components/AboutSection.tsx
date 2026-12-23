'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaQuoteLeft } from 'react-icons/fa';
import {
  Award,
  Lightbulb,
  GraduationCap,
  Handshake,
  ArrowUpLeft,
  ArrowUpRight,
  ArrowDownLeft,
  ArrowDownRight,
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  Globe,
  Layers,
  Mail,
  MapPin,
  Phone,
  TrendingUp,
  Wrench,
} from 'lucide-react';

type ValueId = 'excellence' | 'innovation' | 'education' | 'collaboration';

interface ValueItem {
  id: ValueId;
  title: string;
  side: 'left' | 'right';
  positionLabel: string;
  summary: string;
  detail: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  directionIcon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}

const coreValues: ValueItem[] = [
  {
    id: 'excellence',
    title: 'Excellence',
    side: 'left',
    positionLabel: 'Top-Left Direction',
    summary:
      'We engineer clinical, enterprise SaaS, and digital solutions with uncompromising reliability, precision, and accountability.',
    detail:
      'From fertility and diagnostic lab platforms to bespoke enterprise software, every release is built for dependable daily operations and measurable quality.',
    icon: Award,
    directionIcon: ArrowUpLeft,
  },
  {
    id: 'innovation',
    title: 'Innovation',
    side: 'right',
    positionLabel: 'Top-Right Direction',
    summary:
      'We build practical next-generation healthcare platforms, intelligent automation, and digital growth systems that solve real operational challenges.',
    detail:
      'We combine modern cloud architectures, AI workflows, and patient-centric product thinking to modernize legacy processes across clinics and enterprises.',
    icon: Lightbulb,
    directionIcon: ArrowUpRight,
  },
  {
    id: 'education',
    title: 'Education',
    side: 'left',
    positionLabel: 'Bottom-Left Direction',
    summary:
      'We invest in continuous technical learning and structured industry–academia mentorship that prepares emerging engineers for production environments.',
    detail:
      'Through live software internships, campus workshops, and collaborative research projects, students gain real-world engineering experience alongside mentors.',
    icon: GraduationCap,
    directionIcon: ArrowDownLeft,
  },
  {
    id: 'collaboration',
    title: 'Collaboration',
    side: 'right',
    positionLabel: 'Bottom-Right Direction',
    summary:
      'We partner closely with healthcare leaders, growing businesses, and academic institutions to turn shared goals into lasting digital outcomes.',
    detail:
      'Open communication, institutional trust, and cross-functional teamwork power every client deployment and university alliance we build.',
    icon: Handshake,
    directionIcon: ArrowDownRight,
  },
];

interface BusinessProblemItem {
  number: string;
  problem: string;
  solution: string;
  offerings: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}

const businessProblems: BusinessProblemItem[] = [
  {
    number: '01',
    problem: 'Manual Workflows & Process Inefficiencies',
    solution:
      'Replace repetitive spreadsheets, paper registers, and disconnected coordination with streamlined software tailored around real daily operations.',
    offerings: 'Custom Software & Automation',
    icon: Wrench,
  },
  {
    number: '02',
    problem: 'Gaps in Digital Transformation',
    solution:
      'Modernize outdated tools and manual touchpoints with responsive web portals, mobile apps, and cloud-hosted workflows that teams can access securely.',
    offerings: 'Web Portals, Mobile & Cloud',
    icon: Globe,
  },
  {
    number: '03',
    problem: 'Disconnected Business & Clinical Operations',
    solution:
      'Unify front-desk scheduling, department records, billing, and reporting across specialised platforms built for fertility centres, labs, clinics, fitness studios, and packaging operations.',
    offerings: 'FertiCare, AcuLabs, Acucare & GymPad',
    icon: Layers,
  },
  {
    number: '04',
    problem: 'Difficulty Building & Maintaining Software',
    solution:
      'Partner with a dedicated engineering team covering system architecture, API integrations, quality assurance, and ongoing technical support under one roof.',
    offerings: 'End-to-End Engineering & Support',
    icon: Building2,
  },
  {
    number: '05',
    problem: 'Scaling Custom Enterprise Platforms',
    solution:
      'Architect modular SaaS backends and multi-branch access controls capable of supporting growing teams, customer records, and multi-location operations.',
    offerings: 'Scalable SaaS Architecture',
    icon: CheckCircle2,
  },
  {
    number: '06',
    problem: 'Low Online Visibility & Lead Acquisition',
    solution:
      'Help healthcare clinics and B2B businesses improve search rankings, strengthen technical SEO, and generate consistent customer and patient inquiries.',
    offerings: 'Digital Marketing & SEO Solutions',
    icon: TrendingUp,
  },
];

interface SignpostArmProps {
  label: string;
  direction: 'left' | 'right';
  active: boolean;
  onSelect: () => void;
}

const SignpostArm = ({ label, direction, active, onSelect }: SignpostArmProps) => {
  const isLeft = direction === 'left';

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      onMouseEnter={onSelect}
      onFocus={onSelect}
      aria-pressed={active}
      whileHover={{ x: isLeft ? -5 : 5 }}
      animate={{ x: active ? (isLeft ? -6 : 6) : 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className={`relative z-10 flex items-center justify-center w-[158px] sm:w-[176px] h-[44px] cursor-pointer focus:outline-none group ${
        isLeft ? 'self-start' : 'self-end'
      }`}
    >
      <svg
        viewBox="0 0 184 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full drop-shadow-xs"
        aria-hidden="true"
      >
        {isLeft ? (
          <path
            d="M178 2H24L4 22L24 42H178C180.209 42 182 40.2091 182 38V6C182 3.79086 180.209 2 178 2Z"
            fill={active ? '#111111' : '#FFFFFF'}
            stroke="#111111"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        ) : (
          <path
            d="M6 2H160L180 22L160 42H6C3.79086 42 2 40.2091 2 38V6C2 3.79086 3.79086 2 6 2Z"
            fill={active ? '#111111' : '#FFFFFF'}
            stroke="#111111"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        )}
      </svg>
      <span
        className={`relative z-10 text-xs sm:text-sm font-bold tracking-wide uppercase transition-colors duration-200 ${
          isLeft ? 'pl-4 pr-2' : 'pr-4 pl-2'
        } ${active ? 'text-white' : 'text-black group-hover:text-black'}`}
      >
        {label}
      </span>
    </motion.button>
  );
};

const AboutSection = () => {
  const [activeValue, setActiveValue] = useState<ValueId>('excellence');

  const excellenceItem = coreValues[0];
  const innovationItem = coreValues[1];
  const educationItem = coreValues[2];
  const collaborationItem = coreValues[3];

  const renderValueCard = (item: ValueItem) => {
    const isActive = activeValue === item.id;
    const Icon = item.icon;
    const DirIcon = item.directionIcon;

    return (
      <motion.div
        key={item.id}
        role="button"
        tabIndex={0}
        onClick={() => setActiveValue(item.id)}
        onMouseEnter={() => setActiveValue(item.id)}
        onFocus={() => setActiveValue(item.id)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setActiveValue(item.id);
          }
        }}
        animate={{ y: isActive ? -3 : 0 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        className={`rounded-2xl p-6 border transition-all duration-200 cursor-pointer text-left ${
          isActive
            ? 'bg-white border-black ring-1 ring-black shadow-md'
            : 'bg-white border-neutral-200 hover:border-neutral-400 shadow-2xs'
        }`}
      >
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors duration-200 ${
                isActive
                  ? 'bg-black text-white border-black'
                  : 'bg-neutral-100 text-black border-neutral-200'
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={1.75} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-black leading-tight">
                {item.title}
              </h3>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                <DirIcon className="w-3 h-3 text-black" strokeWidth={2} />
                {item.positionLabel}
              </span>
            </div>
          </div>
        </div>

        <p className="text-sm text-black leading-relaxed mb-2">{item.summary}</p>
        <p className="text-xs text-neutral-700 leading-relaxed border-t border-neutral-200 pt-2.5">
          {item.detail}
        </p>
      </motion.div>
    );
  };

  return (
    <section className="relative bg-white text-black py-0">
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-extrabold text-black mb-4 tracking-tight animate-fadeUp flex items-center justify-center gap-2">
            About Us
          </h1>
          <p className="text-lg text-black max-w-6xl mx-auto animate-fadeIn leading-relaxed">
            At Acutix Soft LLP, we are passionate about driving digital transformation for small businesses. Our expert
            team is dedicated to provide innovative, affordable, and customer-focused solutions that help businesses
            thrive in today&apos;s competitive world. Our journey is defined by a commitment to excellence, continuous
            learning, and the pursuit of impactful technology solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="relative bg-white rounded-2xl shadow-sm p-8 flex flex-col md:flex-row items-center border border-neutral-200 border-l-8 border-l-black">
            <div className="flex-shrink-0 mb-4 md:mb-0 md:mr-6 w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-white">
              <Image
                src="/images/vision-icon.jpg"
                alt="Our Vision Icon"
                width={96}
                height={96}
                className="w-full h-full object-cover scale-[1.18]"
              />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-black mb-2">Our Vision</h2>
              <p className="text-black text-left md:text-center leading-relaxed">
                To become the go-to partner for small businesses seeking digital transformation, known for our
                expertise, affordability, and customer-centric approach.
              </p>
            </div>
          </div>

          <div className="relative bg-white rounded-2xl shadow-sm p-8 flex flex-col md:flex-row items-center border border-neutral-200 border-l-8 border-l-black">
            <div className="flex-shrink-0 mb-4 md:mb-0 md:mr-6 w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-white">
              <Image
                src="/images/mission-icon.jpg"
                alt="Our Mission Icon"
                width={96}
                height={96}
                className="w-full h-full object-cover scale-[1.18]"
              />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-black mb-2">Our Mission</h2>
              <p className="text-black text-left md:text-center leading-relaxed">
                To empower small businesses through affordable technology solutions, enhancing their operational
                efficiency and driving growth.
              </p>
            </div>
          </div>
        </div>

        {/* Our Values Section with Center Interactive 4-Way Directional Signpost */}
        <section className="relative mb-16">
          <div className="relative z-10 bg-white p-6 sm:p-10 rounded-2xl shadow-sm border border-neutral-200">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="text-3xl font-bold text-black mb-2">Our Values</h2>
              <p className="text-sm text-neutral-600">
                Select or hover over any direction on our core values signpost to explore what guides Acutix.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-5 items-center">
              {/* Left Directions: Excellence (Top-Left) & Education (Bottom-Left) */}
              <div className="lg:col-span-4 order-2 lg:order-1 flex flex-col gap-6">
                {renderValueCard(excellenceItem)}
                {renderValueCard(educationItem)}
              </div>

              {/* Center Interactive 4-Way Directional Signpost */}
              <div className="lg:col-span-4 order-1 lg:order-2 flex flex-col items-center justify-center py-4">
                <div className="relative w-[300px] sm:w-[336px] flex flex-col items-center">
                  {/* Vertical Signpost Pillar */}
                  <div
                    aria-hidden="true"
                    className="absolute z-20 top-0 bottom-4 left-1/2 -translate-x-1/2 w-3.5 rounded-t-md bg-black"
                  />
                  {/* Signpost Base Pedestal */}
                  <div
                    aria-hidden="true"
                    className="absolute z-10 bottom-2 left-1/2 -translate-x-1/2 w-16 h-2.5 rounded-full bg-neutral-200 border border-neutral-300"
                  />

                  {/* Staggered 4-Way Directional Arrows matching reference geometry */}
                  <div className="relative z-10 w-full flex flex-col gap-3.5 pt-5 pb-10">
                    {/* 1. Top-Left -> Excellence */}
                    <div className="flex justify-start">
                      <SignpostArm
                        label="Excellence"
                        direction="left"
                        active={activeValue === 'excellence'}
                        onSelect={() => setActiveValue('excellence')}
                      />
                    </div>

                    {/* 2. Top-Right -> Innovation */}
                    <div className="flex justify-end">
                      <SignpostArm
                        label="Innovation"
                        direction="right"
                        active={activeValue === 'innovation'}
                        onSelect={() => setActiveValue('innovation')}
                      />
                    </div>

                    {/* 3. Bottom-Left -> Education */}
                    <div className="flex justify-start">
                      <SignpostArm
                        label="Education"
                        direction="left"
                        active={activeValue === 'education'}
                        onSelect={() => setActiveValue('education')}
                      />
                    </div>

                    {/* 4. Bottom-Right -> Collaboration */}
                    <div className="flex justify-end">
                      <SignpostArm
                        label="Collaboration"
                        direction="right"
                        active={activeValue === 'collaboration'}
                        onSelect={() => setActiveValue('collaboration')}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Directions: Innovation (Top-Right) & Collaboration (Bottom-Right) */}
              <div className="lg:col-span-4 order-3 flex flex-col gap-6">
                {renderValueCard(innovationItem)}
                {renderValueCard(collaborationItem)}
              </div>
            </div>
          </div>
        </section>

        {/* Company Establishment & Incubation Association */}
        <section className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl shadow-sm p-8 border border-neutral-200 border-l-8 border-l-black flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-100 border border-neutral-200 text-black shrink-0">
                  <Calendar className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 block">
                    Company Establishment
                  </span>
                  <h2 className="text-xl font-bold text-black">
                    Background &amp; Incorporation
                  </h2>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 bg-neutral-50 px-3 py-1.5 text-xs font-semibold text-black">
                <span>Year Established: [Pending Incorporation Year Confirmation]</span>
              </div>

              <p className="text-sm text-neutral-700 leading-relaxed">
                Operating as <strong>Acutix Soft LLP</strong> (formerly Digital Touch IT Solutions), our team builds custom enterprise software, healthcare SaaS platforms, web applications, and digital growth systems tailored to practical operational needs.
              </p>
            </div>

            <div className="pt-3 border-t border-neutral-200 text-xs text-neutral-600 flex items-center justify-between gap-2">
              <span>Registered LLP · Chennai, Tamil Nadu</span>
              <Link
                href="/products"
                className="font-semibold text-black hover:underline underline-offset-4"
              >
                Explore Products →
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-8 border border-neutral-200 border-l-8 border-l-black flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3.5">
                <div className="relative h-12 w-12 rounded-xl overflow-hidden border border-neutral-200 bg-white shrink-0">
                  <Image
                    src="/logo_jit.jpg"
                    alt="Jeppiaar Institute of Technology"
                    fill
                    sizes="48px"
                    className="object-contain p-1"
                  />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 block">
                    Incubation Association
                  </span>
                  <h2 className="text-xl font-bold text-black">
                    Institutional Incubation
                  </h2>
                </div>
              </div>

              <p className="text-sm sm:text-base font-semibold text-black leading-relaxed">
                Acutix Soft LLP is incubated at Jeppiaar Institute of Technology.
              </p>

              <p className="text-sm text-neutral-700 leading-relaxed">
                Through this incubation association and formal industry–academia partnerships, we unite commercial software execution with live engineering mentorship, technical workshops, and student project development.
              </p>
            </div>

            <div className="pt-3 border-t border-neutral-200 text-xs text-neutral-600 flex items-center justify-between gap-2">
              <span>Industry–Academia Bridge</span>
              <Link
                href="/collaborations"
                className="font-semibold text-black hover:underline underline-offset-4"
              >
                View Academic Alliances →
              </Link>
            </div>
          </div>
        </section>

        {/* Real-World Business Problems Acutix Solves */}
        <section className="mb-12 bg-white rounded-2xl shadow-sm border border-neutral-200 p-6 sm:p-10">
          <div className="max-w-3xl mb-8 space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-500 block">
              Practical Problem Solving
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-black tracking-tight">
              Real-World Business Problems Acutix Solves
            </h2>
            <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
              We partner with healthcare organizations and growing businesses to eliminate operational bottlenecks through custom software development, specialised SaaS products, automation, and digital marketing solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {businessProblems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.number}
                  className="rounded-xl border border-neutral-200 bg-neutral-50/50 p-6 flex flex-col justify-between gap-4 hover:border-black transition-colors duration-200"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-black text-white">
                        <Icon className="w-4 h-4" strokeWidth={1.75} />
                      </div>
                      <span className="font-mono text-xs font-bold text-neutral-400">
                        {item.number}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-black leading-snug">
                      {item.problem}
                    </h3>
                    <p className="text-sm text-neutral-700 leading-relaxed">
                      {item.solution}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-neutral-200 text-xs font-semibold text-black">
                    {item.offerings}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Chennai Presence & Service Coverage */}
        <section className="mb-12 bg-white rounded-2xl shadow-sm border border-neutral-200 p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-500 block">
                Location &amp; Service Coverage
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-black tracking-tight">
                Based in Chennai, Serving Businesses Across India
              </h2>
              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                Acutix Soft LLP operates from <strong>Chennai, Tamil Nadu</strong>, delivering custom software engineering, specialised healthcare SaaS platforms, cloud infrastructure, and SEO solutions to clinics, laboratories, startups, and enterprises across Chennai and across India.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-xl border border-neutral-200 p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-black">
                    <MapPin className="w-4 h-4 shrink-0" />
                    <span>Chennai Office</span>
                  </div>
                  <p className="text-sm text-neutral-700 leading-relaxed">
                    No: 4/110, 4th Cross, Kalathumettu Street, Kottivakkam, Chennai 600041, Tamil Nadu
                  </p>
                </div>

                <div className="rounded-xl border border-neutral-200 p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-black">
                    <Globe className="w-4 h-4 shrink-0" />
                    <span>Markets &amp; Reach</span>
                  </div>
                  <p className="text-sm text-neutral-700 leading-relaxed">
                    Serving clients in Chennai, across Tamil Nadu, and remotely across India with dedicated technical support.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-neutral-200 bg-neutral-50 p-6 sm:p-7 space-y-5">
              <div>
                <h3 className="text-lg font-bold text-black mb-1">
                  Connect for Business Enquiries
                </h3>
                <p className="text-sm text-neutral-700 leading-relaxed">
                  Reach our Chennai engineering team to discuss product demos, custom builds, or digital growth services.
                </p>
              </div>

              <div className="space-y-3 text-sm text-black">
                <a
                  href="mailto:contact@acutixsoft.com"
                  className="flex items-center gap-3 font-medium hover:underline underline-offset-4"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>contact@acutixsoft.com</span>
                </a>
                <a
                  href="tel:+916369936706"
                  className="flex items-center gap-3 font-medium hover:underline underline-offset-4"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>+91 6369936706</span>
                </a>
              </div>

              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#06132B] px-5 py-3 text-sm font-semibold text-white hover:bg-black transition-colors"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Director's Desk */}
        <div className="bg-white rounded-2xl shadow-sm border border-neutral-200 p-8 mb-12 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-shrink-0">
            <Image
              src="/images/peter-drucker.jpg"
              alt="Peter Drucker"
              width={120}
              height={120}
              className="w-[120px] h-[120px] rounded-full object-cover object-top border-4 border-black shadow-sm"
            />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <FaQuoteLeft className="text-black text-2xl shrink-0" />
              <span className="italic text-lg text-black">
                &quot;The best way to predict the future is to create it.&quot; — Peter Drucker
              </span>
            </div>
            <h3 className="text-xl font-bold text-black mb-2">Director&apos;s Desk</h3>
            <p className="text-black mb-2 leading-relaxed">
              At Acutix Soft LLP, we are more than just a technology solutions provider — we are passionate believers in
              the transformative power of digitalization.
            </p>
            <p className="text-black mb-2 leading-relaxed">
              I&apos;ve witnessed firsthand how small businesses, with the right tools and support, can turn their
              dreams into thriving realities. Our mission is to empower entrepreneurs who often face the weight of
              limited resources and tight budgets, offering them the technology and expertise they need to succeed
              without compromise.
            </p>
            <p className="text-black mb-2 leading-relaxed">
              We understand the hurdles small businesses face because we&apos;ve been there too. That&apos;s why
              we&apos;re dedicated to delivering cutting-edge solutions at prices that won&apos;t break the bank. Every
              service, every tool we offer is crafted with your growth in mind.
            </p>
            <p className="text-black mb-2 leading-relaxed">
              But our vision extends beyond just providing technology. We are deeply committed to fostering partnerships
              between industry and academia because we believe the future of innovation lies in collaboration.
            </p>
            <p className="text-black mb-2 leading-relaxed">
              Through our internship programs, tech meetups &amp; events, and guest lectures by seasoned experts, we aim to inspire
              and nurture the next generation of leaders.
            </p>
            <p className="text-black mb-2 leading-relaxed">
              Together, we can build a community where small businesses flourish, future talent thrives, and technology
              becomes the bridge to endless possibilities. Thank you for being part of this journey — we are here to
              help you every step of the way.
            </p>
            <div className="mt-4 pt-4 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
              <p className="text-black font-bold">
                Regards,
                <br />
                Director, Acutix Soft LLP
              </p>
              <Link
                href="/#testimonials"
                className="inline-flex items-center gap-2 rounded-lg bg-[#06132B] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0A1D42] transition-colors"
              >
                <span>Read Client Testimonials</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
