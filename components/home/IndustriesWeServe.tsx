'use client';

import React from 'react';
import { 
  Heart, 
  Dumbbell, 
  GraduationCap, 
  Coins, 
  ShoppingBag, 
  Factory,
  ArrowUpRight
} from 'lucide-react';

const industries = [
  {
    icon: <Heart className="w-8 h-8 text-rose-500" />,
    title: 'Healthcare',
    desc: 'Empowering specialized IVF clinics, gynecologists, and clinical laboratories with HIPAA-compliant EMR, patient portals, and automated report flows.',
    color: 'from-rose-100/70 via-rose-50/40 to-white',
    borderColor: 'border-rose-200/80 hover:border-rose-300 hover:shadow-rose-500/10',
    iconBg: 'bg-rose-100/80 border-rose-200',
    titleHover: 'group-hover:text-rose-600',
    svg: (
      <svg className="w-16 h-16 text-rose-200 absolute -right-2 -bottom-2 opacity-65 group-hover:scale-110 group-hover:text-rose-300 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    )
  },
  {
    icon: <Dumbbell className="w-8 h-8 text-blue-600" />,
    title: 'Fitness & Wellness',
    desc: 'Powering modern fitness centers, gym franchises, and health clubs with GymPad subscription automations, trainer chats, and class planners.',
    color: 'from-blue-100/70 via-blue-50/40 to-white',
    borderColor: 'border-blue-200/80 hover:border-blue-300 hover:shadow-blue-500/10',
    iconBg: 'bg-blue-100/80 border-blue-200',
    titleHover: 'group-hover:text-blue-600',
    svg: (
      <svg className="w-16 h-16 text-blue-200 absolute -right-2 -bottom-2 opacity-65 group-hover:scale-110 group-hover:text-blue-300 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
      </svg>
    )
  },
  {
    icon: <GraduationCap className="w-8 h-8 text-indigo-600" />,
    title: 'Education',
    desc: 'Providing robust university tools, online training boards, industrial visit platforms, and research collaboration modules for tech academia.',
    color: 'from-indigo-100/70 via-indigo-50/40 to-white',
    borderColor: 'border-indigo-200/80 hover:border-indigo-300 hover:shadow-indigo-500/10',
    iconBg: 'bg-indigo-100/80 border-indigo-200',
    titleHover: 'group-hover:text-indigo-600',
    svg: (
      <svg className="w-16 h-16 text-indigo-200 absolute -right-2 -bottom-2 opacity-65 group-hover:scale-110 group-hover:text-indigo-300 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479L12 21l-6.825-4a12.083 12.083 0 01.665-6.479L12 14z" />
      </svg>
    )
  },
  {
    icon: <Coins className="w-8 h-8 text-amber-600" />,
    title: 'Finance',
    desc: 'Enabling motor insurance consultants, agency brokers, and automotive finance networks with automated policy renewals and claims pipelines.',
    color: 'from-amber-100/70 via-amber-50/40 to-white',
    borderColor: 'border-amber-200/80 hover:border-amber-300 hover:shadow-amber-500/10',
    iconBg: 'bg-amber-100/80 border-amber-200',
    titleHover: 'group-hover:text-amber-700',
    svg: (
      <svg className="w-16 h-16 text-amber-200 absolute -right-2 -bottom-2 opacity-65 group-hover:scale-110 group-hover:text-amber-300 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M12 16v1" />
      </svg>
    )
  },
  {
    icon: <ShoppingBag className="w-8 h-8 text-emerald-600" />,
    title: 'Retail & E-commerce',
    desc: 'Integrating direct-to-consumer catalogs, secure custom checkout panels, client accounts management, and automated stock triggers.',
    color: 'from-emerald-100/70 via-emerald-50/40 to-white',
    borderColor: 'border-emerald-200/80 hover:border-emerald-300 hover:shadow-emerald-500/10',
    iconBg: 'bg-emerald-100/80 border-emerald-200',
    titleHover: 'group-hover:text-emerald-600',
    svg: (
      <svg className="w-16 h-16 text-emerald-200 absolute -right-2 -bottom-2 opacity-65 group-hover:scale-110 group-hover:text-emerald-300 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    )
  },
  {
    icon: <Factory className="w-8 h-8 text-cyan-600" />,
    title: 'Manufacturing',
    desc: 'Engineering BoxCare packaging ERP platforms designed specifically for corrugated box manufacturers to audit client orders and inventory.',
    color: 'from-cyan-100/70 via-cyan-50/40 to-white',
    borderColor: 'border-cyan-200/80 hover:border-cyan-300 hover:shadow-cyan-500/10',
    iconBg: 'bg-cyan-100/80 border-cyan-200',
    titleHover: 'group-hover:text-cyan-700',
    svg: (
      <svg className="w-16 h-16 text-cyan-200 absolute -right-2 -bottom-2 opacity-65 group-hover:scale-110 group-hover:text-cyan-300 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    )
  }
];

export default function IndustriesWeServe() {
  return (
    <section className="py-24 bg-gradient-to-b from-white via-rose-50/20 to-sky-50/35 relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* Title */}
        <div className="max-w-3xl mx-auto text-center mb-20 space-y-4">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-rose-50 text-rose-700 border border-rose-200">
            Diverse Solutions
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight font-sans">
            Industries We Serve
          </h2>
          <p className="text-slate-600 text-lg">
            We partner with businesses across key industrial domains to integrate secure, scalable software products and cloud environments.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((ind, idx) => (
            <div 
              key={idx}
              className={`group relative p-8 rounded-2xl bg-gradient-to-br ${ind.color} border transition-all duration-300 cursor-pointer overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 ${ind.borderColor}`}
            >
              {/* Custom SVG Drawing on bottom right */}
              {ind.svg}

              <div className="relative z-10 space-y-5">
                <div className={`p-3 w-fit rounded-xl border shadow-xs ${ind.iconBg}`}>
                  {ind.icon}
                </div>
                
                <h3 className={`text-xl font-bold text-slate-900 transition-colors duration-300 font-sans flex items-center gap-1.5 ${ind.titleHover}`}>
                  {ind.title}
                  <ArrowUpRight className="w-4 h-4 opacity-60 group-hover:opacity-100 transition-opacity duration-300" />
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed pr-6">
                  {ind.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
