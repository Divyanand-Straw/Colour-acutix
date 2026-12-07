'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import {
  ShieldCheck,
  Lock,
  Cloud,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-sky-50/80 via-white to-amber-50/60 pt-32 pb-24 md:pt-40 md:pb-32">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:32px_32px] opacity-45 pointer-events-none" />
      <div className="absolute top-1/4 left-0 -translate-x-1/2 w-[40rem] h-[40rem] rounded-full bg-[#5EC6D9]/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 translate-x-1/4 w-[40rem] h-[40rem] rounded-full bg-[#FFD98A]/25 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Side: Headline, description, CTA, trust badges */}
          <div className="lg:col-span-6 flex flex-col space-y-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-950 border border-neutral-800 text-xs font-semibold text-neutral-100 tracking-wide w-fit shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#5EC6D9]" />
              <span>SaaS &amp; Enterprise Product Suite</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-950 leading-[1.15] font-sans">
              We Architect{' '}
              <span className="font-extrabold text-[#0E7490]">
                Scalable SaaS Platforms
              </span>{' '}
              — Engineered for{' '}
              <span className="underline decoration-[#E6A93B] decoration-4 underline-offset-8">
                Enterprise Ambition.
              </span>
            </h1>

            <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-xl font-medium">
              Acutix designs and builds software that businesses run on — from concept to scale, not just software that works.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/products" className="group px-8 py-4 rounded-xl bg-gradient-to-r from-[#0E7490] to-[#0284C7] text-white font-semibold hover:from-[#0C5F76] hover:to-[#0369A1] shadow-lg shadow-cyan-600/25 hover:shadow-cyan-700/35 transition-all duration-300 flex items-center justify-center gap-2">
                Explore Products
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-300" />
              </Link>
              <Link href="/contact" className="px-8 py-4 rounded-xl bg-amber-50 text-amber-950 font-semibold border border-amber-200 hover:border-amber-300 hover:bg-amber-100/80 transition-all duration-300 shadow-sm flex items-center justify-center">
                Contact Us
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="pt-6 border-t border-slate-200/70">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0E7490] mb-4">Enterprise Trust Standards</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
                {[
                  { icon: <ShieldCheck className="w-5 h-5 text-emerald-600" />, label: 'Enterprise Ready', cardStyle: 'bg-emerald-50/80 border-emerald-200/80 hover:border-emerald-300' },
                  { icon: <Lock className="w-5 h-5 text-cyan-700" />, label: 'Secure by Design', cardStyle: 'bg-cyan-50/80 border-cyan-200/80 hover:border-cyan-300' },
                  { icon: <Cloud className="w-5 h-5 text-sky-600" />, label: 'Cloud Native', cardStyle: 'bg-sky-50/80 border-sky-200/80 hover:border-sky-300' },
                  { icon: <Sparkles className="w-5 h-5 text-amber-600" />, label: 'AI Powered', cardStyle: 'bg-amber-50/80 border-amber-200/80 hover:border-amber-300' }
                ].map((badge, idx) => (
                  <div key={idx} className={`flex items-center gap-2.5 p-2.5 border rounded-xl hover:shadow-md transition-all duration-300 ${badge.cardStyle}`}>
                    <div className="p-1.5 rounded-lg bg-white shadow-xs">{badge.icon}</div>
                    <span className="text-xs font-semibold text-slate-800 leading-tight">{badge.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Tech Visual Beside Headline */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="w-full max-w-[580px] rounded-3xl overflow-hidden border border-cyan-200/80 bg-white shadow-2xl shadow-cyan-900/10"
            >
              <div className="relative w-full aspect-[16/10]">
                <Image
                  src="/images/hero-tech.jpg"
                  alt="Scalable SaaS cloud architecture and enterprise analytics ecosystem"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 580px"
                  className="object-cover"
                />
              </div>
              <div className="px-5 py-3.5 bg-white/95 border-t border-cyan-100 flex items-center justify-between text-xs sm:text-sm">
                <span className="font-bold text-neutral-900 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#0E7490]" />
                  Cloud-Native SaaS Architecture
                </span>
                <span className="px-3 py-1 rounded-full bg-cyan-50 text-[#0E7490] font-semibold border border-cyan-200 text-xs">
                  99.99% Uptime SLA
                </span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
