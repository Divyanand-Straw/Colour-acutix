'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

export default function AcademicAlliance() {
  return (
    <section className="py-20 bg-gradient-to-b from-white via-orange-50/25 to-white relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Centered Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-14 space-y-4">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-orange-50 text-orange-600 border border-orange-200">
            Academic Alliance &amp; Incubation
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#0b132b] tracking-tight leading-tight font-sans">
            Building Bridges to the Future
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Column: Description & CTA */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              We partner with leading academic institutions to create live software laboratories, empowering students to contribute to real-world commercial software while pursuing their degrees.
            </p>

            <div>
              <Link
                href="/collaborations"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs tracking-wider uppercase shadow-lg shadow-orange-500/20 transition-all duration-200"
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
