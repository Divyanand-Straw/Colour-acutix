'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ChevronDown, ChevronUp } from 'lucide-react';

const industries = [
  {
    title: 'Healthcare',
    desc: 'Empowering specialized IVF clinics, gynecologists, and clinical laboratories with HIPAA-compliant EMR, patient portals, and automated report flows.',
    image: '/images/services/healthcare.png',
    color: 'from-rose-100/70 via-rose-50/40 to-white',
    borderColor: 'border-rose-200/80 hover:border-rose-300 hover:shadow-rose-500/10',
  },
  {
    title: 'Fitness & Wellness',
    desc: 'Powering modern fitness centers, gym franchises, and health clubs with GymPad subscription automations, trainer chats, and class planners.',
    image: '/fithub.png',
    color: 'from-blue-100/70 via-blue-50/40 to-white',
    borderColor: 'border-blue-200/80 hover:border-blue-300 hover:shadow-blue-500/10',
  },
  {
    title: 'Education',
    desc: 'Providing robust university tools, online training boards, industrial visit platforms, and research collaboration modules for tech academia.',
    image: '/seminar_jit.jpg',
    color: 'from-indigo-100/70 via-indigo-50/40 to-white',
    borderColor: 'border-indigo-200/80 hover:border-indigo-300 hover:shadow-indigo-500/10',
  },
  {
    title: 'Finance',
    desc: 'Enabling motor insurance consultants, agency brokers, and automotive finance networks with automated policy renewals and claims pipelines.',
    image: '/images/services/cyber_security.png',
    color: 'from-amber-100/70 via-amber-50/40 to-white',
    borderColor: 'border-amber-200/80 hover:border-amber-300 hover:shadow-amber-500/10',
  },
  {
    title: 'Retail & E-commerce',
    desc: 'Integrating direct-to-consumer catalogs, secure custom checkout panels, client accounts management, and automated stock triggers.',
    image: '/blog_03.jpg',
    color: 'from-emerald-100/70 via-emerald-50/40 to-white',
    borderColor: 'border-emerald-200/80 hover:border-emerald-300 hover:shadow-emerald-500/10',
  },
  {
    title: 'Manufacturing',
    desc: 'Engineering BoxCare packaging ERP platforms designed specifically for corrugated box manufacturers to audit client orders and inventory.',
    image: '/03.jpg',
    color: 'from-cyan-100/70 via-cyan-50/40 to-white',
    borderColor: 'border-cyan-200/80 hover:border-cyan-300 hover:shadow-cyan-500/10',
  }
];

export default function IndustriesWeServe() {
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  const toggleDetails = (title: string) => {
    setExpandedCards((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          {industries.map((ind) => {
            const isExpanded = Boolean(expandedCards[ind.title]);
            return (
              <div 
                key={ind.title}
                className={`group relative p-6 rounded-2xl bg-gradient-to-br ${ind.color} border transition-all duration-300 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between ${ind.borderColor}`}
              >
                <div>
                  {/* Industry Image */}
                  <div className="relative w-full h-48 rounded-xl overflow-hidden mb-5 border border-white/80 shadow-xs bg-white">
                    <Image
                      src={ind.image}
                      alt={ind.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Title Only */}
                  <h3 className="text-xl font-bold text-slate-900 font-sans mb-4">
                    {ind.title}
                  </h3>

                  {/* Details Revealed on Learn More */}
                  {isExpanded && (
                    <p className="text-sm text-slate-600 leading-relaxed mb-5">
                      {ind.desc}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => toggleDetails(ind.title)}
                  aria-expanded={isExpanded}
                  className="w-full py-2.5 px-4 rounded-xl bg-black hover:bg-neutral-800 text-white border border-black font-semibold text-sm transition-colors duration-200 flex items-center justify-center gap-1.5 cursor-pointer shadow-sm shadow-black/15"
                >
                  {isExpanded ? 'Show Less' : 'Learn More'}
                  {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
