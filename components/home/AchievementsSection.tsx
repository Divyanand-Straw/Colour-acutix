'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Award, GraduationCap, ShieldCheck } from 'lucide-react';

const universities = [
  { name: 'VISTAS – Vels Institute of Science, Technology and Advanced Studies', short: 'VISTAS', logo: '/logo_vistas.png' },
  { name: 'JIT – Jeppiaar Institute of Technology', short: 'JIT', logo: '/logo_jit.jpg' },
  { name: 'SRM Valliammai Engineering College', short: 'SRM Valliammai', logo: '/logo_srmv.png' },
  { name: 'S.A. Engineering College', short: 'SAEC', logo: '/logo_saec.png' },
];

const milestones = [
  {
    icon: GraduationCap,
    title: 'Academic MoU Network (4 Partner Institutions)',
    desc: 'Formal Memorandums of Understanding supporting technical workshops, student mentorship, internships, and industry–academia labs.',
    tint: 'bg-sky-50/75 border-sky-200/80 text-sky-700',
  },
  {
    icon: Award,
    title: 'HackFusion-24 & Technical Knowledge Sessions',
    desc: 'Expert panel evaluation for HackFusion-24 at CIT and specialized academic sessions covering IoT and Blockchain.',
    tint: 'bg-amber-50/75 border-amber-200/80 text-amber-700',
  },
  {
    icon: ShieldCheck,
    title: 'Security & Architecture Engineering Focus',
    desc: 'Structured application security practices including role-based access control, audit logging, and HIPAA-conscious workflow design for healthcare products.',
    tint: 'bg-emerald-50/75 border-emerald-200/80 text-emerald-700',
  },
];

/** Consolidates verified academic alliances, incubation hub milestones, and technical standards without unverified claims. */
export default function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="py-24 bg-gradient-to-b from-slate-50/60 via-white to-sky-50/35 border-t border-slate-200/70 relative overflow-hidden"
    >
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        {/* Centered Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest bg-sky-50 text-sky-700 border border-sky-200">
            Achievements &amp; Institutional Milestones
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#06132B] tracking-tight font-sans">
            Academic Alliances &amp; Engineering Milestones
          </h2>
          <p className="text-slate-600 text-lg">
            Verified university collaborations, live incubation programs, and technical engineering milestones across Acutix Soft LLP.
          </p>
        </div>

        {/* Top Showcase Grid: Incubation Card + Verified Milestones */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
          <div className="lg:col-span-6">
            <div className="relative w-full aspect-[843/470] rounded-2xl overflow-hidden shadow-2xl shadow-slate-900/20 border border-slate-200">
              <Image
                src="/images/incubation-hub.jpg"
                alt="Incubation Hub — Live SaaS Sprints & Academic Co-established Labs"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            {milestones.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white border border-slate-200/90 p-5 shadow-xs flex items-start gap-4 hover:shadow-md transition-shadow"
                >
                  <div className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${item.tint}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#06132B] mb-1">{item.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Bar: 4 Verified Partner Institution Logos + Link to Collaborations */}
        <div className="rounded-3xl bg-gradient-to-br from-sky-50/70 via-white to-amber-50/50 border border-slate-200/90 p-6 sm:p-8 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center lg:text-left max-w-md">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0E7490]">
              MoU Partner Institutions
            </p>
            <h3 className="text-xl font-bold text-[#06132B]">
              Industry–Academia Innovation Network
            </h3>
            <p className="text-sm text-slate-600">
              Active academic partnerships bridging classroom learning with real-world commercial software engineering.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full lg:w-auto">
            {universities.map((uni) => (
              <div
                key={uni.short}
                className="bg-white border border-slate-200/80 rounded-2xl p-4 flex flex-col items-center justify-center gap-2 shadow-2xs"
              >
                <div className="relative w-14 h-14">
                  <Image
                    src={uni.logo}
                    alt={`${uni.name} logo`}
                    fill
                    sizes="56px"
                    className="object-contain"
                  />
                </div>
                <span className="text-[11px] font-bold text-slate-700 text-center">
                  {uni.short}
                </span>
              </div>
            ))}
          </div>

          <Link
            href="/collaborations"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-black hover:bg-[#0B1F3A] text-white font-bold text-xs uppercase tracking-wider transition-colors shrink-0 shadow-md"
          >
            Explore Alliances
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
