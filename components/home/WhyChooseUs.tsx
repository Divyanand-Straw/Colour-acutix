'use client';

import React from 'react';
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
    icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
    title: 'Enterprise-Grade Security',
    desc: 'We adhere to stringent security protocols including HIPAA guidelines for medical data, end-to-end audit logs, and encryption at rest & transit.',
    bgLight: 'bg-emerald-100/80 border-emerald-200',
    cardStyle: 'bg-gradient-to-br from-emerald-50/75 to-white border-emerald-200/80 hover:border-emerald-300 hover:shadow-emerald-500/10'
  },
  {
    icon: <Cloud className="w-6 h-6 text-blue-600" />,
    title: 'Scalable Cloud Solutions',
    desc: 'Our architectures are cloud-native, running containerized microservices on AWS and Azure that auto-scale based on computational load.',
    bgLight: 'bg-blue-100/80 border-blue-200',
    cardStyle: 'bg-gradient-to-br from-blue-50/75 to-white border-blue-200/80 hover:border-blue-300 hover:shadow-blue-500/10'
  },
  {
    icon: <Sparkles className="w-6 h-6 text-indigo-600" />,
    title: 'AI-Powered Innovation',
    desc: 'We integrate cognitive services, fine-tuned LLM agents, and smart heuristics to automate repetitive manual entry and audit tasks.',
    bgLight: 'bg-indigo-100/80 border-indigo-200',
    cardStyle: 'bg-gradient-to-br from-indigo-50/75 to-white border-indigo-200/80 hover:border-indigo-300 hover:shadow-indigo-500/10'
  },
  {
    icon: <IterationCcw className="w-6 h-6 text-purple-600" />,
    title: 'Agile Development',
    desc: 'Fast, iterative sprint cycles that keep product iterations high, ensuring feedback is incorporated and changes are deployed securely.',
    bgLight: 'bg-purple-100/80 border-purple-200',
    cardStyle: 'bg-gradient-to-br from-purple-50/75 to-white border-purple-200/80 hover:border-purple-300 hover:shadow-purple-500/10'
  },
  {
    icon: <Headphones className="w-6 h-6 text-cyan-700" />,
    title: 'Dedicated Support',
    desc: 'Comprehensive B2B SLA agreements offering responsive troubleshooting support, active cluster monitoring, and scheduled backups.',
    bgLight: 'bg-cyan-100/80 border-cyan-200',
    cardStyle: 'bg-gradient-to-br from-cyan-50/75 to-white border-cyan-200/80 hover:border-cyan-300 hover:shadow-cyan-500/10'
  },
  {
    icon: <Layers className="w-6 h-6 text-amber-600" />,
    title: 'Modern Technology Stack',
    desc: 'Built using React, Next.js, Python, Node.js, and Docker to guarantee lightning-fast load times, semantic structure, and modern codebases.',
    bgLight: 'bg-amber-100/80 border-amber-200',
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
          {reasons.map((item, idx) => (
            <div 
              key={idx}
              className={`group p-8 rounded-2xl border transition-all duration-300 hover:shadow-xl flex flex-col justify-between hover:-translate-y-1 ${item.cardStyle}`}
            >
              <div className="space-y-5">
                <div className={`p-3 w-fit rounded-xl border ${item.bgLight} transition-all duration-300 group-hover:scale-110`}>
                  {item.icon}
                </div>
                
                <h3 className="text-lg font-bold text-slate-900 font-sans">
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
