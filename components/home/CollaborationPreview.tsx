'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { GraduationCap, ArrowRight } from 'lucide-react';

export default function CollaborationPreview() {
  const universityLogos = [
    { src: '/logo_vistas.png', name: 'VISTAS – Vels Institute of Science, Technology and Advanced Studies' },
    { src: '/logo_jit.jpg', name: 'JIT – Jeppiaar Institute of Technology' },
    { src: '/logo_srmv.png', name: 'SRM Valliammai Engineering College' },
    { src: '/logo_saec.png', name: 'S.A. Engineering College' },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-white to-sky-50/40 relative">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* Compact Card container */}
        <div className="bg-gradient-to-br from-indigo-50/80 via-sky-50/60 to-amber-50/50 border border-indigo-200/80 rounded-3xl p-8 md:p-12 shadow-md shadow-indigo-900/5 relative overflow-hidden">
          {/* Background overlay */}
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[#5EC6D9]/15 blur-[80px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            
            {/* Text description */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-100/90 border border-indigo-200 text-indigo-700 font-semibold text-xs uppercase tracking-wider w-fit">
                <GraduationCap className="w-4 h-4" />
                <span>Academic Collaboration</span>
              </div>

              <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight font-sans">
                Industry–Academia Innovation Program
              </h3>

              <p className="text-sm md:text-base text-slate-600 leading-relaxed max-w-2xl">
                We bridge the gap between academic research and commercial software delivery. Through active university partnerships, on-campus innovation labs, workshops, hackathons, and practical internship programs, we foster next-generation engineering talent working on real-world projects.
              </p>

              <div className="pt-2">
                <Link 
                  href="/collaborations"
                  className="inline-flex items-center gap-1.5 px-6 py-3 rounded-xl bg-gradient-to-r from-[#0E7490] to-[#0284C7] text-white font-semibold text-sm hover:from-[#0C5F76] hover:to-[#0369A1] transition-all duration-300 shadow-md shadow-cyan-600/20"
                >
                  View Collaborations
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* University Logos Grid */}
            <div className="lg:col-span-5 flex flex-col justify-center space-y-4">
              <span className="text-center lg:text-left text-xs font-bold uppercase tracking-wider text-indigo-700">
                Partner Institutions
              </span>
              
              <div className="grid grid-cols-4 gap-4 items-center justify-items-center bg-white/95 p-6 rounded-2xl border border-indigo-200/70 shadow-sm">
                {universityLogos.map((logo, idx) => (
                  <div 
                    key={idx}
                    className="relative w-16 h-16 hover:scale-110 transition-transform duration-300 flex items-center justify-center"
                  >
                    <Image 
                      src={logo.src} 
                      alt={`${logo.name} logo`} 
                      fill 
                      sizes="64px"
                      className="object-contain" 
                    />
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
