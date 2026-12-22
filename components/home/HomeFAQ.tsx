'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: 'What healthcare software products does Acutix Soft LLP offer?',
    answer:
      'Acutix offers specialized healthcare SaaS and mobile platforms including FertiCare for fertility and IVF clinic management, Thai Seyali as a connected patient mobile app for ASCAS Fertility Clinic, AcuLabs for diagnostic laboratory operations, and Acucare for modern clinic workflow and patient administration.',
  },
  {
    question: 'How does FertiCare support fertility clinics and IVF laboratories?',
    answer:
      'FertiCare unifies patient registration, IVF, ICSI, IUI, and ovulation induction workflows, inpatient bed tracking, operation theatre coordination, digital embryology and andrology registers, pharmacy billing, and multi-branch reporting in one centralized platform.',
  },
  {
    question: 'Does Acutix build custom SaaS platforms beyond healthcare?',
    answer:
      'Yes. Beyond healthcare, Acutix engineers commercial SaaS and enterprise solutions including GymPad for fitness centers and trainer scheduling, Box Care for custom corrugated packaging e-commerce, MotorConsult for motor insurance workflow management, plus bespoke web, mobile, and cloud applications tailored to client operations.',
  },
  {
    question: 'What software development and digital growth services do you provide?',
    answer:
      'We deliver Custom Software Development, Website & Next.js Portal Engineering, Flutter & React Native Mobile Apps, AWS & Azure Cloud Infrastructure, AI & Workflow Automation, and Digital Marketing & SEO Solutions to help businesses streamline operations and grow online.',
  },
  {
    question: 'Can Acutix integrate new software or portals with our existing systems?',
    answer:
      'Yes. Our engineering and FDE teams specialize in API integrations, structured data migrations, and legacy workflow modernization so your new portals, billing tools, or reporting dashboards connect cleanly with your existing operational systems.',
  },
  {
    question: 'How do you handle application security, privacy, and post-launch support?',
    answer:
      'We enforce role-based access controls, encrypted data handling, audit trails, and ongoing technical support packages covering monitoring, updates, and continuous improvements after launch.',
  },
  {
    question: 'How does Acutix collaborate with universities and engineering colleges?',
    answer:
      'Through formal Memorandums of Understanding (MoUs) with institutions such as VISTAS – Vels Institute of Science, Technology and Advanced Studies, JIT – Jeppiaar Institute of Technology, SRM Valliammai Engineering College, and S.A. Engineering College, we conduct internships, guest lectures, and Tech Meetups & Events.',
  },
];

/** Light-theme FAQ accordion aligned with AcutixFAQSchema structured data in app/layout.tsx. */
export default function HomeFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faqs"
      className="py-24 bg-gradient-to-b from-white via-sky-50/45 to-amber-50/35 border-t border-slate-200/70 relative overflow-hidden"
    >
      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <div className="text-center mb-14 space-y-4">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-sky-200 shadow-xs text-xs font-bold uppercase tracking-widest text-[#0E7490]">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Frequently Asked Questions</span>
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#06132B] tracking-tight font-sans">
            Common Questions About Acutix
          </h2>
          <p className="text-slate-600 text-base md:text-lg max-w-2xl mx-auto">
            Answers about our healthcare software suite, enterprise SaaS platforms, custom engineering, Digital Marketing &amp; SEO, and academic alliances.
          </p>
        </div>

        <div className="space-y-3.5">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className={`rounded-2xl border overflow-hidden transition-all duration-300 ${
                  isOpen
                    ? 'bg-gradient-to-br from-sky-50/80 via-white to-cyan-50/50 border-sky-300 shadow-md shadow-sky-500/10'
                    : 'bg-white border-slate-200/90 hover:border-slate-300 shadow-2xs'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`px-2.5 py-0.5 rounded-md font-mono text-xs font-bold shrink-0 ${
                        isOpen ? 'bg-[#06132B] text-white' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-[#06132B] leading-snug">
                      {faq.question}
                    </h3>
                  </div>

                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-transform duration-300 ${
                      isOpen
                        ? 'rotate-180 bg-[#06132B] text-white border-[#06132B]'
                        : 'bg-slate-50 text-slate-600 border-slate-200'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 pt-1 sm:pl-16">
                        <div className="rounded-xl bg-white border border-slate-200/80 p-4 text-sm text-slate-700 leading-relaxed font-medium">
                          {faq.answer}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="mt-10 rounded-2xl bg-white border border-slate-200/90 p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
          <p className="text-sm font-semibold text-slate-700 text-center sm:text-left">
            Have a specific technical or product question?
          </p>
          <Link
            href="/contact?subject=General%20Enquiry"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-black hover:bg-[#0B1F3A] text-white text-xs font-bold uppercase tracking-wider transition-colors shrink-0"
          >
            Contact Our Team
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
