'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';
import {
  ChevronDown,
  Clock,
  Layers,
  Code2,
  LifeBuoy,
  ShieldCheck,
  HelpCircle,
  ArrowRight,
} from 'lucide-react';

const faqs = [
  {
    q: 'How long does custom software or SaaS development take?',
    a: 'Timelines depend on system scope and integrations. High-performance business websites and SEO portals typically launch in 4–6 weeks, while specialized healthcare platforms like FertiCare or AcuLabs implementations and custom SaaS systems take 8–16 weeks with clear sprint milestones.',
    tag: 'Timeline',
    icon: Clock,
    tint: {
      closed: 'bg-white/95 border-sky-200/80 hover:border-sky-300 hover:bg-sky-50/40',
      open: 'bg-gradient-to-br from-sky-50/95 via-white to-cyan-50/60 border-sky-300 shadow-lg shadow-sky-500/10',
      badge: 'bg-sky-100 text-sky-800 border-sky-200',
      iconBg: 'bg-sky-50 text-sky-700 border-sky-200',
      iconActive: 'bg-[#06132B] text-white border-[#06132B]',
      accentBar: 'from-sky-500 to-cyan-500',
    },
  },
  {
    q: 'Can you integrate with existing clinic EMRs, labs, or business tools?',
    a: 'Yes. Whether connecting patient mobile apps like Thai Seyali, billing gateways, diagnostic instruments in AcuLabs, or third-party ERPs and CRMs, we engineer clean REST APIs and structured data migrations without disrupting ongoing operations.',
    tag: 'Integration',
    icon: Layers,
    tint: {
      closed: 'bg-white/95 border-emerald-200/80 hover:border-emerald-300 hover:bg-emerald-50/40',
      open: 'bg-gradient-to-br from-emerald-50/95 via-white to-teal-50/60 border-emerald-300 shadow-lg shadow-emerald-500/10',
      badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      iconBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      iconActive: 'bg-emerald-700 text-white border-emerald-700',
      accentBar: 'from-emerald-500 to-teal-500',
    },
  },
  {
    q: 'Do you also provide Digital Marketing & SEO Solutions for software and clinics?',
    a: 'Yes. Alongside engineering, our Digital Marketing & SEO Solutions help clinics, healthcare startups, and B2B brands rank for high-intent local and national search terms through technical SEO, schema markup, content strategy, and GA4 conversion tracking.',
    tag: 'Digital Growth',
    icon: Code2,
    tint: {
      closed: 'bg-white/95 border-amber-200/80 hover:border-amber-300 hover:bg-amber-50/40',
      open: 'bg-gradient-to-br from-amber-50/95 via-white to-orange-50/50 border-amber-300 shadow-lg shadow-amber-500/10',
      badge: 'bg-amber-100 text-amber-800 border-amber-200',
      iconBg: 'bg-amber-50 text-amber-700 border-amber-200',
      iconActive: 'bg-amber-700 text-white border-amber-700',
      accentBar: 'from-amber-500 to-orange-500',
    },
  },
  {
    q: 'How do you handle rollout, onboarding, and post-launch maintenance?',
    a: 'Our FDE and cloud support teams handle staff onboarding, role configuration, uptime monitoring, security updates, and SLA-backed technical maintenance so platforms like FertiCare, GymPad, Acucare, and Box Care stay fast and dependable.',
    tag: 'Support',
    icon: LifeBuoy,
    tint: {
      closed: 'bg-white/95 border-purple-200/80 hover:border-purple-300 hover:bg-purple-50/40',
      open: 'bg-gradient-to-br from-purple-50/95 via-white to-indigo-50/60 border-purple-300 shadow-lg shadow-purple-500/10',
      badge: 'bg-purple-100 text-purple-800 border-purple-200',
      iconBg: 'bg-purple-50 text-purple-700 border-purple-200',
      iconActive: 'bg-purple-700 text-white border-purple-700',
      accentBar: 'from-purple-500 to-indigo-500',
    },
  },
  {
    q: 'How secure are Acutix healthcare and enterprise applications?',
    a: 'Every application is engineered with encrypted transport, role-based access permissions, audit logging, and controlled API boundaries designed for sensitive fertility records, laboratory reports, financial workflows, and multi-branch teams.',
    tag: 'Security',
    icon: ShieldCheck,
    tint: {
      closed: 'bg-white/95 border-cyan-200/80 hover:border-cyan-300 hover:bg-cyan-50/40',
      open: 'bg-gradient-to-br from-cyan-50/95 via-white to-sky-50/60 border-cyan-300 shadow-lg shadow-cyan-500/10',
      badge: 'bg-cyan-100 text-[#0E7490] border-cyan-200',
      iconBg: 'bg-cyan-50 text-[#0E7490] border-cyan-200',
      iconActive: 'bg-[#0E7490] text-white border-[#0E7490]',
      accentBar: 'from-cyan-600 to-blue-600',
    },
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-24 bg-gradient-to-b from-sky-50/60 via-white to-amber-50/45 relative border-t border-slate-200/80 overflow-hidden z-10">
      {/* Subtle Light-Theme Dot Grid & Ambient Pastel Glows */}
      <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:28px_28px] opacity-45 pointer-events-none" />
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#5EC6D9]/20 blur-[110px] pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#FFD98A]/25 blur-[110px] pointer-events-none"
      />

      <div className="mx-auto max-w-4xl px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14 space-y-4"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-sky-200 shadow-xs text-xs font-bold uppercase tracking-widest text-[#0E7490]">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Answers &amp; Process Clarity</span>
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#06132B] uppercase tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 font-medium text-base md:text-lg max-w-2xl mx-auto">
            Everything you need to know about our services and processes.
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            const Icon = faq.icon;
            return (
              <motion.div
                key={faq.q}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ y: -2 }}
                className={`relative border rounded-2xl overflow-hidden transition-all duration-300 ${
                  isOpen ? faq.tint.open : faq.tint.closed
                }`}
              >
                {/* Animated Top/Left Accent Bar on Open */}
                <motion.div
                  initial={false}
                  animate={{ scaleX: isOpen ? 1 : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className={`origin-left h-1 w-full bg-gradient-to-r ${faq.tint.accentBar}`}
                />

                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left focus:outline-none cursor-pointer"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen ? faq.tint.iconActive : faq.tint.iconBg
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 space-y-1">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${faq.tint.badge}`}
                      >
                        0{i + 1} · {faq.tag}
                      </span>
                      <h3
                        className={`block font-bold text-base sm:text-lg transition-colors ${
                          isOpen ? 'text-[#06132B]' : 'text-slate-800'
                        }`}
                      >
                        {faq.q}
                      </h3>
                    </div>
                  </div>

                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                      isOpen
                        ? 'bg-[#06132B] text-white border-[#06132B]'
                        : 'bg-slate-50 text-slate-600 border-slate-200'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <motion.div
                        initial={{ y: -6 }}
                        animate={{ y: 0 }}
                        exit={{ y: -6 }}
                        transition={{ duration: 0.25 }}
                        className="px-6 pb-6 pt-1 sm:pl-[5.25rem]"
                      >
                        <div className="rounded-xl bg-white/90 border border-slate-200/80 p-4 text-slate-700 leading-relaxed text-sm sm:text-base font-medium shadow-2xs">
                          {faq.a}
                        </div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Light-Theme Bottom Prompt */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="mt-10 rounded-2xl bg-gradient-to-r from-sky-50 via-white to-amber-50 border border-slate-200/90 p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm"
        >
          <p className="text-sm font-semibold text-slate-700 text-center sm:text-left">
            Need a custom project timeline or architecture walkthrough?
          </p>
          <Link
            href="/contact?subject=Services%20FAQ%20Enquiry"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-black hover:bg-[#06132B] text-white text-xs font-bold uppercase tracking-wider transition-colors shrink-0 shadow-sm"
          >
            Ask Our Team
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
