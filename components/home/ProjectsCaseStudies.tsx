'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface CaseStudy {
  id: string;
  category: string;
  title: string;
  image: string;
  fit: 'contain' | 'cover';
  challenge: string;
  solution: string;
  outcomes: string[];
  href: string;
  tint: string;
  badge: string;
}

const caseStudies: CaseStudy[] = [
  {
    id: 'ferticare-case',
    category: 'Healthcare & Fertility SaaS',
    title: 'FertiCare — Connected Fertility Centre Operations',
    image: '/images/products/ferticare.jpg',
    fit: 'contain',
    challenge:
      'Fertility centres coordinate multi-department records across patient intake, IVF/ICSI/IUI treatments, embryology labs, inpatient wards, and billing.',
    solution:
      'Unified clinical, laboratory, OT, pharmacy, and multi-branch financial workflows within one centralised fertility centre management platform.',
    outcomes: [
      '8 connected clinical & operational modules',
      'Role-based access across doctors, labs, and front-office teams',
      'Branch-level logins with consolidated reporting',
    ],
    href: '/products/ferticare',
    tint: 'from-rose-50/70 to-white border-rose-200/80 hover:border-rose-300',
    badge: 'bg-rose-100 text-rose-800 border-rose-200',
  },
  {
    id: 'gympad-case',
    category: 'Fitness & Coaching Platform',
    title: 'GymPad — Structured Gym & Trainer Coordination',
    image: '/fithub.png',
    fit: 'cover',
    challenge:
      'Fitness studios relying on scattered calendars face scheduling overlaps, inconsistent member tracking, and manual workout or diet distribution.',
    solution:
      'Integrated member profiles, trainer scheduling supporting up to three trainees per session, custom workout and nutrition plans, and membership tiers.',
    outcomes: [
      'Three dedicated role portals (Admin, Trainer, Member)',
      'Structured session booking to prevent overlaps',
      'Centralised attendance, weight, and BMI visibility',
    ],
    href: '/products/gympad',
    tint: 'from-sky-50/75 to-white border-sky-200/80 hover:border-sky-300',
    badge: 'bg-sky-100 text-sky-800 border-sky-200',
  },
  {
    id: 'boxcare-case',
    category: 'Packaging & E-Commerce',
    title: 'Box Care — Packaging Procurement & 3D Sizing',
    image: '/images/products/boxcare.jpg',
    fit: 'contain',
    challenge:
      'E-commerce brands and manufacturers struggle to match product dimensions, preview custom-printed boxes, and coordinate bulk packaging orders.',
    solution:
      'Digital packaging platform uniting an interactive 3D Box Builder, Find My Size catalog search, brand printing workflows, and order tracking.',
    outcomes: [
      'Interactive length, width, and height 3D preview',
      'Multi-category corrugated cartons, mailers, and pouches',
      'Artwork-to-delivery order stage visibility',
    ],
    href: '/products/boxcare',
    tint: 'from-emerald-50/70 to-white border-emerald-200/80 hover:border-emerald-300',
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  },
];

/** Showcases verified Acutix platform implementations without fabricated client names or stats. */
export default function ProjectsCaseStudies() {
  return (
    <section
      id="case-studies"
      className="py-24 bg-gradient-to-b from-slate-50/70 via-white to-sky-50/35 border-t border-slate-200/70 relative"
    >
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-cyan-50 text-[#0E7490] border border-cyan-200">
            Projects &amp; Implementations
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#06132B] tracking-tight font-sans">
            Verified Platform Implementations
          </h2>
          <p className="text-slate-600 text-lg">
            Explore how our proprietary software platforms solve complex domain workflows across healthcare, fitness, and packaging operations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {caseStudies.map((item) => (
            <div
              key={item.id}
              className={`group rounded-3xl bg-gradient-to-b border p-6 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between ${item.tint}`}
            >
              <div>
                <div className="relative h-48 w-full rounded-2xl overflow-hidden border border-slate-200/80 bg-white mb-5">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className={`${
                      item.fit === 'contain' ? 'object-contain bg-white' : 'object-cover'
                    } transition-transform duration-500 group-hover:scale-105`}
                  />
                </div>

                <span
                  className={`inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border mb-3 ${item.badge}`}
                >
                  {item.category}
                </span>

                <h3 className="text-xl font-bold text-[#06132B] mb-3 leading-snug">
                  {item.title}
                </h3>

                <div className="space-y-2.5 text-sm text-slate-600 leading-relaxed mb-5">
                  <p>
                    <strong className="text-[#06132B]">Challenge: </strong>
                    {item.challenge}
                  </p>
                  <p>
                    <strong className="text-[#06132B]">Solution: </strong>
                    {item.solution}
                  </p>
                </div>

                <ul className="space-y-2 mb-6">
                  {item.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2 text-xs font-semibold text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={item.href}
                className="w-full py-3 rounded-xl bg-black hover:bg-[#0B1F3A] text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                View Implementation
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
