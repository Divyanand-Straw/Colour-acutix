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
    <section className="relative overflow-hidden bg-gradient-to-br from-sky-50/80 via-white to-amber-50/60 pt-28 pb-14 md:pt-32 md:pb-16">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:32px_32px] opacity-45 pointer-events-none" />
      <div className="absolute top-1/4 left-0 -translate-x-1/2 w-[40rem] h-[40rem] rounded-full bg-[#5EC6D9]/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 translate-x-1/4 w-[40rem] h-[40rem] rounded-full bg-[#FFD98A]/25 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">

          {/* Left Side: Headline, description, CTA, trust badges */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-8">
            <h1 className="text-3xl sm:text-4xl lg:text-[2.55rem] font-bold tracking-tight text-neutral-950 leading-[1.18] font-sans">
              Custom Software Development{' '}
              <span className="font-extrabold text-[#0E7490]">
                &amp; SaaS Solutions
              </span>{' '}
              for Growing Businesses
            </h1>

            <p className="text-base sm:text-[17px] text-slate-600 leading-relaxed max-w-2xl font-medium">
              We engineer specialized healthcare systems, scalable cloud SaaS platforms,
              <br className="hidden xl:inline" />{' '}
              and custom web and mobile applications that simplify daily operations,
              <br className="hidden xl:inline" />{' '}
              strengthen team coordination, and support sustainable business growth.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/products" className="group px-8 py-4 rounded-xl bg-[#0B1F3A] text-white font-semibold hover:bg-[#132E52] shadow-lg shadow-[#0B1F3A]/25 hover:shadow-[#0B1F3A]/35 transition-all duration-300 flex items-center justify-center gap-2">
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

          {/* Right Side: Transparent PNG Portrait Merged Seamlessly with Background */}
          <div className="lg:col-span-6 relative flex items-start justify-center lg:-mt-6">
            <div className="absolute inset-0 bg-radial from-[#5EC6D9]/20 via-transparent to-transparent blur-3xl pointer-events-none" />
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="relative w-full h-[430px] sm:h-[520px] lg:h-[600px]"
              style={{
                maskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 82%, transparent 100%)',
              }}
            >
              <Image
                src="/images/hero-girl.png"
                alt="Enterprise software leader"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain object-top"
              />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
