'use client';

import React from 'react';
import Image from 'next/image';
import { 
  ShieldCheck, 
  Cloud, 
  Sparkles, 
  IterationCcw, 
  Headphones, 
  Layers 
} from 'lucide-react';

const reasons = [
  {
    icon: <Headphones className="w-5 h-5 text-emerald-600" />,
    title: 'Customer-Focused Development',
    desc: 'We align every interface, API, and workflow around real user operations so teams adopt systems smoothly and effectively.',
    image: '/images/why-acutix/customer-focused.jpg',
    bgLight: 'bg-emerald-100/90 border-emerald-200',
    cardStyle: 'bg-gradient-to-br from-emerald-50/75 to-white border-emerald-200/80 hover:border-emerald-300 hover:shadow-emerald-500/10'
  },
  {
    icon: <Cloud className="w-5 h-5 text-blue-600" />,
    title: 'Scalable Technology Solutions',
    desc: 'Cloud-native architectures on AWS and Azure designed to grow seamlessly as your user base, records, and branch operations expand.',
    image: '/images/why-acutix/scalable-solutions.jpg',
    bgLight: 'bg-blue-100/90 border-blue-200',
    cardStyle: 'bg-gradient-to-br from-blue-50/75 to-white border-blue-200/80 hover:border-blue-300 hover:shadow-blue-500/10'
  },
  {
    icon: <Layers className="w-5 h-5 text-indigo-600" />,
    title: 'Modern Development Practices',
    desc: 'Built using React, Next.js, Python, Node.js, and Docker with structured version control, clean code standards, and iterative delivery.',
    image: '/images/why-acutix/modern-practices.jpg',
    bgLight: 'bg-indigo-100/90 border-indigo-200',
    cardStyle: 'bg-gradient-to-br from-indigo-50/75 to-white border-indigo-200/80 hover:border-indigo-300 hover:shadow-indigo-500/10'
  },
  {
    icon: <IterationCcw className="w-5 h-5 text-purple-600" />,
    title: 'Reliable Support',
    desc: 'Dedicated post-launch maintenance, responsive troubleshooting support, system monitoring, and scheduled updates to keep platforms running smoothly.',
    image: '/images/why-acutix/reliable-support.jpg',
    bgLight: 'bg-purple-100/90 border-purple-200',
    cardStyle: 'bg-gradient-to-br from-purple-50/75 to-white border-purple-200/80 hover:border-purple-300 hover:shadow-purple-500/10'
  },
  {
    icon: <Sparkles className="w-5 h-5 text-cyan-700" />,
    title: 'Business-Oriented Solutions',
    desc: 'Practical enterprise software engineered to eliminate manual tracking, integrate departments, and improve operational visibility.',
    image: '/images/why-acutix/business-solutions.jpg',
    bgLight: 'bg-cyan-100/90 border-cyan-200',
    cardStyle: 'bg-gradient-to-br from-cyan-50/75 to-white border-cyan-200/80 hover:border-cyan-300 hover:shadow-cyan-500/10'
  },
  {
    icon: <ShieldCheck className="w-5 h-5 text-amber-600" />,
    title: 'Security & Access Control',
    desc: 'Structured role-based access controls, audit logging, and data protection tailored to healthcare, financial, and business records.',
    image: '/images/why-acutix/security-access.jpg',
    bgLight: 'bg-amber-100/90 border-amber-200',
    cardStyle: 'bg-gradient-to-br from-amber-50/75 to-white border-amber-200/80 hover:border-amber-300 hover:shadow-amber-500/10'
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-gradient-to-b from-slate-50 via-indigo-50/30 to-white relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[35rem] h-[35rem] rounded-full bg-[#5EC6D9]/15 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-violet-50 text-violet-700 border border-violet-200">
            Enterprise Standards
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight font-sans">
            Why Choose Acutix
          </h2>
          <p className="text-slate-600 text-lg">
            We merge software engineering precision with scalable infrastructures to provide enterprise-grade reliability to our business clients.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((item) => (
            <div 
              key={item.title}
              className={`group p-6 rounded-2xl border transition-all duration-300 hover:shadow-xl flex flex-col justify-between hover:-translate-y-1 ${item.cardStyle}`}
            >
              <div>
                <div className="relative w-full h-48 rounded-xl overflow-hidden mb-5 border border-white/80 shadow-xs bg-white">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className={`absolute top-3 left-3 p-2.5 rounded-xl border backdrop-blur-xs shadow-sm transition-transform duration-300 group-hover:scale-110 ${item.bgLight}`}>
                    {item.icon}
                  </div>
                </div>
                
                <h3 className="text-lg font-bold text-slate-900 font-sans mb-2.5">
                  {item.title}
                </h3>
                
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
