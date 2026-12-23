'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Award, GraduationCap, Handshake, Lightbulb } from 'lucide-react';

const values = [
  {
    title: 'Excellence',
    desc: 'Delivering top-tier engineering quality with precision and reliability across every release.',
    icon: Award,
    tint: 'bg-sky-50 border-sky-200 text-sky-700',
    image: '/images/about/excellence.jpg',
    alt: 'Acutix engineers conducting peer code and UI quality review',
  },
  {
    title: 'Innovation',
    desc: 'Building modern SaaS architectures, AI workflows, and scalable software for real business needs.',
    icon: Lightbulb,
    tint: 'bg-amber-50 border-amber-200 text-amber-700',
    image: '/images/about/innovation.jpg',
    alt: 'Software architects designing scalable SaaS and cloud workflows',
  },
  {
    title: 'Education',
    desc: 'Fostering continuous technical growth through live internships, mentorship, and practical training.',
    icon: GraduationCap,
    tint: 'bg-emerald-50 border-emerald-200 text-emerald-700',
    image: '/images/about/education.jpg',
    alt: 'Senior Acutix engineer mentoring university interns around a laptop',
  },
  {
    title: 'Collaboration',
    desc: 'Partnering transparently with businesses and academic institutions to deliver lasting outcomes.',
    icon: Handshake,
    tint: 'bg-cyan-50 border-cyan-200 text-[#0E7490]',
    image: '/images/about/collaboration.jpg',
    alt: 'Cross-functional team and partners collaborating in a modern office',
  },
];

const pillars = [
  {
    badge: 'Purpose',
    title: 'Our Vision',
    desc: 'To be a trusted partner for businesses seeking digital transformation through expertise, affordability, and a customer-centric approach.',
    image: '/images/about/vision.jpg',
    iconImage: '/images/vision-icon.jpg',
    alt: 'Acutix Soft LLP leadership reviewing digital product strategy',
  },
  {
    badge: 'Commitment',
    title: 'Our Mission',
    desc: 'To empower businesses with reliable, modern technology solutions that strengthen operational efficiency and support sustainable growth.',
    image: '/images/about/mission.jpg',
    iconImage: '/images/mission-icon.jpg',
    alt: 'Acutix Soft LLP software engineers building reliable enterprise applications',
  },
];

/** Concise homepage introduction reusing verified Acutix Soft LLP details from AboutSection. */
export default function AboutPreview() {
  return (
    <section
      id="about"
      className="py-20 bg-gradient-to-b from-white via-sky-50/35 to-white border-t border-slate-200/60 relative overflow-hidden"
    >
      <div className="container mx-auto px-4 max-w-7xl relative z-10 space-y-12">
        {/* Top Editorial Introduction (Centered Hierarchy) */}
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-cyan-50 text-[#0E7490] border border-cyan-200">
            About Acutix · Who We Are
          </span>

          <h2 className="text-3xl md:text-4xl lg:text-[2.7rem] font-extrabold text-[#06132B] tracking-tight leading-[1.15] font-sans">
            Engineering Reliable Digital Systems for Growing Businesses
          </h2>

          <p className="text-base md:text-lg text-slate-600 leading-relaxed">
            At Acutix Soft LLP, we are dedicated to driving practical digital transformation for businesses and institutions. Our team combines software engineering, digital workflow expertise, and modern web and mobile technologies to build reliable, scalable solutions tailored to operational growth.
          </p>

          <div className="pt-1">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-black hover:bg-[#0B1F3A] text-white font-semibold text-sm shadow-md shadow-black/15 transition-all duration-300"
            >
              Explore Our Story
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Row 1: Our Vision & Our Mission with Realistic Photography */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="group rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100 border-b border-slate-200/80">
                <Image
                  src={pillar.image}
                  alt={pillar.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur border border-slate-200 text-[11px] font-bold uppercase tracking-wider text-[#0E7490] shadow-xs">
                  {pillar.badge}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-center space-y-3">
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-slate-200 shrink-0 bg-white">
                    <Image
                      src={pillar.iconImage}
                      alt={pillar.title}
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-[#06132B]">{pillar.title}</h3>
                </div>
                <p className="text-sm md:text-[15px] text-slate-600 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Row 2: 4 Core Values with Realistic Photography */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map((val, idx) => {
            const Icon = val.icon;
            return (
              <div
                key={val.title}
                className="group rounded-2xl bg-white border border-slate-200/85 overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 border-b border-slate-200/75">
                  <Image
                    src={val.image}
                    alt={val.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-md bg-white/95 backdrop-blur border border-slate-200 font-mono text-xs font-bold text-[#06132B] shadow-xs">
                    0{idx + 1}
                  </span>
                </div>

                <div className="p-5 space-y-2.5 flex-1">
                  <div className="flex items-center gap-2.5">
                    <div className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${val.tint}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-lg font-bold text-[#06132B]">{val.title}</h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{val.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
