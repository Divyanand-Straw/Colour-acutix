'use client';

import React from 'react';
import Link from 'next/link';
import { 
   HeartPulse, 
   Activity, 
   PlusCircle, 
   Beaker, 
   Cpu, 
   Check, 
   ArrowRight,
   Zap
} from 'lucide-react';

const products = [
  {
    id: 'hospital-management',
    name: 'MedCare HMS',
    category: 'Healthcare Enterprise',
    desc: 'An all-in-one clinic and hospital management system designed to streamline patient care, doctor scheduling, and billing operations.',
    icon: <HeartPulse className="w-6 h-6 text-rose-500" />,
    features: ['Outpatient Queue Management', 'Couple-Based EMR Intake', 'Integrated Billing & Invoicing', 'Smart WhatsApp Notifications'],
    accentColor: 'rose',
    link: '/products#hospital-management',
    mockup: (
      <div className="w-full h-full bg-slate-900 rounded-lg p-3 text-[10px] text-slate-300 font-mono flex flex-col justify-between border border-slate-800">
        <div className="flex justify-between items-center border-b border-slate-800 pb-1.5">
          <span className="font-semibold text-rose-400">MEDCARE OPD</span>
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
        </div>
        <div className="space-y-1.5 my-2">
          <div className="flex justify-between bg-slate-950 p-1 rounded border border-slate-800">
            <span>Dr. Shalini (Gyn)</span>
            <span className="text-emerald-400">4 Active</span>
          </div>
          <div className="flex justify-between bg-slate-950 p-1 rounded border border-slate-800">
            <span>Dr. Anand (Ped)</span>
            <span className="text-amber-400">2 Waiting</span>
          </div>
        </div>
        <div className="h-6 bg-rose-500/10 rounded flex items-center justify-center border border-rose-500/20 text-rose-400 font-bold">
          + PATIENT INTAKE ACTIVE
        </div>
      </div>
    )
  },
  {
    id: 'gym-pad',
    name: 'GymPad Ecosystem',
    category: 'Fitness Management SaaS',
    desc: 'A complete gym management platform coordinating member portals, trainer scheduling, diet plans, and subscription sales.',
    icon: <Activity className="w-6 h-6 text-blue-500" />,
    features: ['Goal-Aligned Subscriptions', 'Trainer Slot Booking', 'Direct In-App Trainer Chat', 'Member Attendance Dashboard'],
    accentColor: 'blue',
    link: '/products#gym-pad',
    mockup: (
      <div className="w-full h-full bg-slate-900 rounded-lg p-3 text-[10px] text-slate-300 font-mono flex flex-col justify-between border border-slate-800">
        <div className="flex justify-between items-center border-b border-slate-800 pb-1.5">
          <span className="font-semibold text-blue-400">GYMPAD LIVE</span>
          <span className="text-sky-400">1.2k active</span>
        </div>
        <div className="my-2 space-y-1">
          <div className="flex justify-between items-center">
            <span>Active Slots Today</span>
            <span className="font-bold text-white">84 / 120</span>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div className="bg-blue-500 h-full w-[70%]" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-1 text-[8px]">
          <div className="bg-slate-950 p-1 rounded border border-slate-800 text-center">
            <span>Renews</span>
            <span className="block font-bold text-emerald-400">+12%</span>
          </div>
          <div className="bg-slate-950 p-1 rounded border border-slate-800 text-center">
            <span>Classes</span>
            <span className="block font-bold text-blue-400">8 Live</span>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'ferticare',
    name: 'FertiCare Suite',
    category: 'IVF & Fertility SaaS',
    desc: 'Specialized clinic management platform engineered for women\'s health clinics, fertility specialists, and IVF centers.',
    icon: <PlusCircle className="w-6 h-6 text-purple-500" />,
    features: ['IVF/IUI Cycle Monitoring', 'Embryology Lab Data Sheets', 'Semen & DFI Analytics', 'HIPAA-Compliant EMR'],
    accentColor: 'purple',
    link: '/products#ferticare',
    mockup: (
      <div className="w-full h-full bg-slate-900 rounded-lg p-3 text-[10px] text-slate-300 font-mono flex flex-col justify-between border border-slate-800">
        <div className="flex justify-between items-center border-b border-slate-800 pb-1.5">
          <span className="font-semibold text-purple-400">FERTICARE EMR</span>
          <span className="text-slate-500">v2.1</span>
        </div>
        <div className="my-2 space-y-1">
          <div className="p-1 rounded bg-slate-950 border border-slate-800 flex justify-between">
            <span>Cycle Tracking</span>
            <span className="text-purple-400">Day 14 (Trigger)</span>
          </div>
          <div className="p-1 rounded bg-slate-950 border border-slate-800 flex justify-between">
            <span>DFI Score</span>
            <span className="text-emerald-400">14% (Normal)</span>
          </div>
        </div>
        <div className="h-6 bg-purple-500/10 rounded flex items-center justify-center border border-purple-500/20 text-purple-400 font-bold">
          IVF WORKFLOW VALID
        </div>
      </div>
    )
  },
  {
    id: 'laboratory-information',
    name: 'Laboratory LIS',
    category: 'Clinical Diagnostics',
    desc: 'Robust laboratory information system managing diagnostics workflows, automated report generation, and barcode scanning.',
    icon: <Beaker className="w-6 h-6 text-amber-500" />,
    features: ['Device Interface Hooking', 'Automated Report Dispatch', 'Secure Patient Portals', 'Sample Barcode System'],
    accentColor: 'amber',
    link: '/products#laboratory-information',
    mockup: (
      <div className="w-full h-full bg-slate-900 rounded-lg p-3 text-[10px] text-slate-300 font-mono flex flex-col justify-between border border-slate-800">
        <div className="flex justify-between items-center border-b border-slate-800 pb-1.5">
          <span className="font-semibold text-amber-400">ACUTIX LIS</span>
          <span className="text-emerald-400">Online</span>
        </div>
        <div className="my-2 space-y-1.5">
          <div className="flex justify-between items-center text-[9px]">
            <span>Specimens Analyzed</span>
            <span className="font-bold text-white">482 / Day</span>
          </div>
          <div className="flex gap-1">
            <div className="flex-1 bg-emerald-500/20 h-2 rounded border border-emerald-500/30" />
            <div className="flex-1 bg-emerald-500/20 h-2 rounded border border-emerald-500/30" />
            <div className="flex-1 bg-amber-500/20 h-2 rounded border border-amber-500/30 animate-pulse" />
          </div>
        </div>
        <div className="p-1 rounded bg-slate-950 border border-slate-800 flex justify-between text-[8px]">
          <span>CBC Automation Hook</span>
          <span className="text-emerald-400">OK</span>
        </div>
      </div>
    )
  },
  {
    id: 'ai-automation',
    name: 'Acutix AI Platform',
    category: 'AI & Automation Suite',
    desc: 'An AI engine coordinating custom automation, LLM workflows, automated data synthesis, and workflow operations.',
    icon: <Cpu className="w-6 h-6 text-indigo-500" />,
    features: ['LLM Orchestration Hub', 'Cognitive Document Reading', 'Zero-Code Webhook Links', 'Proactive Threat Audits'],
    accentColor: 'indigo',
    link: '/products#ai-automation',
    mockup: (
      <div className="w-full h-full bg-slate-900 rounded-lg p-3 text-[10px] text-slate-300 font-mono flex flex-col justify-between border border-slate-800">
        <div className="flex justify-between items-center border-b border-slate-800 pb-1.5">
          <span className="font-semibold text-indigo-400">ACUTIX COGNITIVE</span>
          <span className="text-indigo-400"><Zap className="w-3.5 h-3.5 inline animate-bounce" /></span>
        </div>
        <div className="my-2 p-1.5 bg-slate-950 rounded border border-slate-800 space-y-1 text-[8px]">
          <span className="text-indigo-400 block font-semibold">Prompt pipeline active:</span>
          <span className="text-slate-400 block truncate">Extracting analytics from SQL...</span>
          <span className="text-emerald-400 block">✓ Match accurate (99.2%)</span>
        </div>
        <div className="h-4 bg-indigo-500/20 rounded flex items-center justify-center border border-indigo-500/30 text-indigo-300 font-bold text-[8px]">
          PIPELINE OPERATIONAL
        </div>
      </div>
    )
  }
];

const productColorStyles: Record<
  string,
  {
    card: string;
    mockupWrap: string;
    badge: string;
    iconBox: string;
    check: string;
  }
> = {
  rose: {
    card: 'bg-gradient-to-b from-rose-50/75 to-white border-rose-200/80 hover:border-rose-300 hover:shadow-rose-500/10',
    mockupWrap: 'bg-rose-100/60 group-hover:bg-rose-100/80',
    badge: 'bg-rose-100/90 text-rose-700 border-rose-200',
    iconBox: 'bg-rose-50 border-rose-200/80',
    check: 'bg-rose-100 text-rose-600 border-rose-200',
  },
  blue: {
    card: 'bg-gradient-to-b from-sky-50/80 to-white border-sky-200/80 hover:border-sky-300 hover:shadow-sky-500/10',
    mockupWrap: 'bg-sky-100/60 group-hover:bg-sky-100/80',
    badge: 'bg-sky-100/90 text-sky-700 border-sky-200',
    iconBox: 'bg-sky-50 border-sky-200/80',
    check: 'bg-sky-100 text-sky-600 border-sky-200',
  },
  purple: {
    card: 'bg-gradient-to-b from-purple-50/75 to-white border-purple-200/80 hover:border-purple-300 hover:shadow-purple-500/10',
    mockupWrap: 'bg-purple-100/60 group-hover:bg-purple-100/80',
    badge: 'bg-purple-100/90 text-purple-700 border-purple-200',
    iconBox: 'bg-purple-50 border-purple-200/80',
    check: 'bg-purple-100 text-purple-600 border-purple-200',
  },
  amber: {
    card: 'bg-gradient-to-b from-amber-50/80 to-white border-amber-200/80 hover:border-amber-300 hover:shadow-amber-500/10',
    mockupWrap: 'bg-amber-100/60 group-hover:bg-amber-100/80',
    badge: 'bg-amber-100/90 text-amber-800 border-amber-200',
    iconBox: 'bg-amber-50 border-amber-200/80',
    check: 'bg-amber-100 text-amber-700 border-amber-200',
  },
  indigo: {
    card: 'bg-gradient-to-b from-indigo-50/75 to-white border-indigo-200/80 hover:border-indigo-300 hover:shadow-indigo-500/10',
    mockupWrap: 'bg-indigo-100/60 group-hover:bg-indigo-100/80',
    badge: 'bg-indigo-100/90 text-indigo-700 border-indigo-200',
    iconBox: 'bg-indigo-50 border-indigo-200/80',
    check: 'bg-indigo-100 text-indigo-600 border-indigo-200',
  },
};

export default function FeaturedProducts() {
  return (
    <section className="py-24 bg-gradient-to-b from-white via-sky-50/35 to-white relative">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-cyan-50 text-[#0E7490] border border-cyan-200">
            Proprietary B2B Products
          </span>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight font-sans">
            Engineered to Solve Complex Industry Problems
          </h3>
          <p className="text-slate-600 text-lg">
            Explore our state-of-the-art enterprise software platforms built with modern architectures for performance, security, and scalability.
          </p>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => {
            const styles = productColorStyles[product.accentColor] ?? productColorStyles.blue;
            return (
              <div
                key={product.id}
                className={`group relative flex flex-col justify-between rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-2 hover:shadow-xl overflow-hidden ${styles.card}`}
              >
                <div>
                  {/* Mockup Display */}
                  <div className={`h-48 w-full rounded-xl mb-6 overflow-hidden flex items-center justify-center p-3 relative transition-colors duration-300 ${styles.mockupWrap}`}>
                    <div className="w-full h-full relative transition-transform duration-500 group-hover:scale-105">
                      {product.mockup}
                    </div>
                  </div>

                  {/* Meta & Info */}
                  <span className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border mb-3 ${styles.badge}`}>
                    {product.category}
                  </span>
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`p-2 rounded-xl shadow-xs border ${styles.iconBox}`}>
                      {product.icon}
                    </div>
                    <h4 className="text-xl font-bold text-slate-900 font-sans">
                      {product.name}
                    </h4>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed mb-6">
                    {product.desc}
                  </p>

                  {/* Features List */}
                  <ul className="space-y-2.5 mb-8">
                    {product.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                        <div className={`mt-0.5 p-0.5 rounded-full border ${styles.check}`}>
                          <Check className="w-3 h-3" />
                        </div>
                        <span className="font-semibold leading-tight">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Button */}
                <Link
                  href={product.link}
                  className="w-full py-3 rounded-xl bg-black hover:bg-neutral-800 text-white border border-black font-semibold text-sm transition-all duration-300 shadow-sm shadow-black/15 flex items-center justify-center gap-1.5"
                >
                  View Product
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>

        {/* View All Products CTA */}
        <div className="mt-16 text-center">
          <Link 
            href="/products"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-black text-white font-semibold hover:bg-neutral-800 transition-all duration-300 shadow-lg shadow-black/15"
          >
            View All Products
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

      </div>
    </section>
  );
}
