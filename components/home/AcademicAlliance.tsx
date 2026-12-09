'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

export default function AcademicAlliance() {
  return (
    <section className="py-20 bg-gradient-to-b from-white via-sky-50/35 to-white relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Centered Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-10">
          <span className="inline-flex items-center px-5 py-1.5 rounded-full text-sm md:text-base font-extrabold uppercase tracking-widest bg-sky-50 text-sky-600 border border-sky-200 shadow-2xs">
            Academic Alliance &amp; Incubation
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Column: Heading, Description & CTA */}
          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0b132b] tracking-tight leading-tight font-sans">
              Building Bridges to the Future
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              We partner with leading academic institutions to create live software laboratories, empowering students to contribute to real-world commercial software while pursuing their degrees.
            </p>

            <div>
              <Link
                href="/collaborations"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-black hover:bg-neutral-800 text-white font-bold text-xs tracking-wider uppercase shadow-lg shadow-black/20 transition-all duration-200"
              >
                Explore Alliances
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Column: Exact Incubation Hub Card */}
          <div className="lg:col-span-6">
            <div className="relative w-full aspect-[843/470] rounded-2xl overflow-hidden shadow-2xl shadow-slate-900/25">
              <Image
                src="/images/incubation-hub.jpg"
                alt="Incubation Hub — 1,500+ Engineers Trained in Live SaaS Sprints"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
