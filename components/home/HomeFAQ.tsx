'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: 'What digital solutions help businesses improve efficiency and growth?',
    answer:
      'Custom software, web applications, mobile apps, SaaS platforms, and business automation solutions help organizations streamline operations, improve customer experiences, and support long-term growth through technology.',
  },
  {
    question: 'Why do businesses invest in custom software solutions?',
    answer:
      'Custom software is built around specific business needs, helping improve productivity, automate workflows, enhance data management, and provide greater flexibility than generic off-the-shelf solutions.',
  },
  {
    question: 'How can SaaS platforms support modern business operations?',
    answer:
      'Cloud-based SaaS platforms simplify business processes, improve accessibility, reduce infrastructure costs, and enable teams to manage operations, customers, and workflows more efficiently from anywhere.',
  },
  {
    question: 'What makes a successful website, application, or digital product?',
    answer:
      'Successful digital products combine clear business goals, user-focused design, reliable technology, scalability, security, and continuous optimization to deliver long-term value and performance.',
  },
  {
    question: 'What technologies are commonly used to build scalable software solutions?',
    answer:
      'Modern software solutions leverage cloud infrastructure, APIs, databases, web technologies, mobile frameworks, and secure architectures to deliver reliable, high-performance digital experiences.',
  },
  {
    question: 'Why are maintenance, support, and continuous improvements important?',
    answer:
      'Regular updates, security enhancements, performance monitoring, and feature improvements help software remain reliable, secure, and aligned with evolving business and customer requirements.',
  },
  {
    question: 'How do practical training programs and real-world projects benefit students?',
    answer:
      'Hands-on learning through live projects helps students develop technical skills, understand industry workflows, gain professional experience, and improve career readiness in the technology sector.',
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
            Everything you need to know about our custom software, SaaS platforms, development lifecycle, and partnerships.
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
