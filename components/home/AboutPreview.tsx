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
    tint: 'bg-sky-50/80 border-sky-200/80 text-sky-700',
  },
  {
    title: 'Innovation',
    desc: 'Building modern SaaS architectures, AI workflows, and scalable software for real business needs.',
    icon: Lightbulb,
    tint: 'bg-amber-50/80 border-amber-200/80 text-amber-700',
  },
  {
    title: 'Education',
    desc: 'Fostering continuous technical growth through live internships, mentorship, and practical training.',
    icon: GraduationCap,
    tint: 'bg-emerald-50/80 border-emerald-200/80 text-emerald-700',
  },
  {
    title: 'Collaboration',
    desc: 'Partnering transparently with businesses and academic institutions to deliver lasting outcomes.',
    icon: Handshake,
    tint: 'bg-cyan-50/80 border-cyan-200/80 text-[#0E7490]',
  },
];

/** Concise homepage introduction reusing verified Acutix Soft LLP details from AboutSection. */
export default function AboutPreview() {
  return (
    <section
      id="about"
      className="py-20 bg-gradient-to-b from-white via-sky-50/35 to-white border-t border-slate-200/60 relative overflow-hidden"
    >
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Company Introduction + CTA */}
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-cyan-50 text-[#0E7490] border border-cyan-200">
              About Acutix · Who We Are
            </span>

            <h2 className="text-3xl md:text-4xl font-extrabold text-[#06132B] tracking-tight leading-tight font-sans">
              Engineering Reliable Digital Systems for Growing Businesses
            </h2>

            <p className="text-base md:text-lg text-slate-600 leading-relaxed">
              At Acutix Soft LLP, we are dedicated to driving practical digital transformation for businesses and institutions. Our team combines software engineering, digital workflow expertise, and modern web and mobile technologies to build reliable, scalable solutions tailored to operational growth.
            </p>

            {/* Vision & Mission Cards reusing verified AboutSection assets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-2xl bg-white border border-slate-200/90 p-5 shadow-xs space-y-3">
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-slate-200 shrink-0 bg-white">
                    <Image
                      src="/images/vision-icon.jpg"
                      alt="Acutix Vision"
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </div>
                  <h3 className="text-base font-bold text-[#06132B]">Our Vision</h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  To be a trusted partner for businesses seeking digital transformation through expertise, affordability, and a customer-centric approach.
                </p>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200/90 p-5 shadow-xs space-y-3">
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-slate-200 shrink-0 bg-white">
                    <Image
                      src="/images/mission-icon.jpg"
                      alt="Acutix Mission"
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </div>
                  <h3 className="text-base font-bold text-[#06132B]">Our Mission</h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  To empower businesses with reliable, modern technology solutions that strengthen operational efficiency and support sustainable growth.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-black hover:bg-[#0B1F3A] text-white font-semibold text-sm shadow-md shadow-black/15 transition-all duration-300"
              >
                Explore Our Story
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Column: 4 Core Values */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {values.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="rounded-2xl bg-white border border-slate-200/80 p-6 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-3.5">
                    <div className={`w-11 h-11 rounded-xl border flex items-center justify-center ${val.tint}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-[#06132B]">{val.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{val.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
