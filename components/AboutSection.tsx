'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';
import {
  Award,
  Lightbulb,
  GraduationCap,
  Handshake,
  ArrowUpLeft,
  ArrowUpRight,
  ArrowDownLeft,
  ArrowDownRight,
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
      "We are committed to delivering top-tier quality in everything we do. Excellence is not just a goal—it's a standard.",
    detail:
      'Every product, interface, and line of code is engineered with precision, reliability, and measurable quality standards.',
    icon: Award,
    directionIcon: ArrowUpLeft,
  },
  {
    id: 'innovation',
    title: 'Innovation',
    side: 'right',
    positionLabel: 'Top-Right Direction',
    summary:
      'We believe in pushing boundaries and thinking ahead. Our culture encourages creative problem-solving and smart solutions.',
    detail:
      'We explore modern architectures, AI workflows, and scalable SaaS patterns to solve complex industry challenges.',
    icon: Lightbulb,
    directionIcon: ArrowUpRight,
  },
  {
    id: 'education',
    title: 'Education',
    side: 'left',
    positionLabel: 'Bottom-Left Direction',
    summary:
      'We value learning as a continuous journey. By fostering curiosity and growth, we invest in knowledge and long-term success.',
    detail:
      'Through live internships, workshops, and mentorship, we bridge academic foundations with real-world software delivery.',
    icon: GraduationCap,
    directionIcon: ArrowDownLeft,
  },
  {
    id: 'collaboration',
    title: 'Collaboration',
    side: 'right',
    positionLabel: 'Bottom-Right Direction',
    summary:
      'We grow stronger together. Open communication and teamwork are the foundation of our progress and innovation.',
    detail:
      'Transparent partnerships with clients, academic institutions, and teams turn ambitious ideas into lasting impact.',
    icon: Handshake,
    directionIcon: ArrowDownRight,
  },
];

const testimonials = [
  {
    name: 'Prathab Singh',
    text: `I have worked as freelancer with Acutix soft LLP (formerly Digital Touch IT Solutions), and it has been a fantastic experience. It's a great place to work and make meaningful contributions. Their internship support for students is highly commendable. For small businesses, they are the ideal choice for software solutions.`,
    rating: 5,
  },
  {
    name: 'Rishi Krishna',
    text: `We had the privilege of collaborating with an expert from Acutix soft LLP (formerly Digital Touch IT Solutions) for an event organized by CIT (HackFusion-24). The panel member carefully assessed all participants' projects and identified the best ones.`,
    rating: 5,
  },
  {
    name: 'Dinesh Vasudevan',
    text: `I collaborated with Acutix soft LLP (formerly Digital Touch IT Solutions) to develop websites for my cricket coaching center. Their team delivered an impressive website at a reasonable cost. Definitely a reliable company for your software needs!`,
    rating: 5,
  },
  {
    name: 'Suriyakumar CR',
    text: `Skilled software professionals, their expertise and dedication made a significant impact on clients' project. They get into the requirements well and delivering high-quality solutions.`,
    rating: 5,
  },
  {
    name: 'Nithisha J',
    text: `I collaborated with experts from Acutix soft LLP (formerly Digital Touch IT Solutions) to conduct a knowledge-sharing session on IoT and Blockchain. They delivered an insightful and highly valuable session.`,
    rating: 5,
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
              Through our internship programs, tech meetups, and guest lectures by seasoned experts, we aim to inspire
              and nurture the next generation of leaders.
            </p>
            <p className="text-black mb-2 leading-relaxed">
              Together, we can build a community where small businesses flourish, future talent thrives, and technology
              becomes the bridge to endless possibilities. Thank you for being part of this journey — we are here to
              help you every step of the way.
            </p>
            <p className="text-black font-bold mt-2">
              Regards,
              <br />
              Director, Acutix Soft LLP
            </p>
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-black mb-6 text-center">Testimonials</h2>
          <div className="grid gap-8 md:grid-cols-2">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="bg-white rounded-xl border border-neutral-200 shadow-sm p-6 flex flex-col gap-4"
              >
                <div className="flex items-center gap-3">
                  <span className="bg-black text-white rounded-full w-10 h-10 flex items-center justify-center font-bold text-lg">
                    {t.name[0]}
                  </span>
                  <span className="font-semibold text-black">{t.name}</span>
                </div>
                <p className="text-black italic leading-relaxed">{t.text}</p>
                <div className="flex gap-1">
                  {[...Array(t.rating)].map((_, idx) => (
                    <FaStar key={idx} className="text-[#F59E0B]" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
