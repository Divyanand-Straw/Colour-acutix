'use client';

import React from 'react';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';

const verifiedTestimonials = [
  {
    name: 'Prathab Singh',
    text: `I have worked as freelancer with Acutix soft LLP (formerly Digital Touch IT Solutions), and it has been a fantastic experience. It's a great place to work and make meaningful contributions. Their internship support for students is highly commendable. For small businesses, they are the ideal choice for software solutions.`,
    rating: 5,
    tint: 'from-sky-50/75 to-white border-sky-200/80',
  },
  {
    name: 'Rishi Krishna',
    text: `We had the privilege of collaborating with an expert from Acutix soft LLP (formerly Digital Touch IT Solutions) for an event organized by CIT (HackFusion-24). The panel member carefully assessed all participants' projects and identified the best ones.`,
    rating: 5,
    tint: 'from-amber-50/70 to-white border-amber-200/80',
  },
  {
    name: 'Dinesh Vasudevan',
    text: `I collaborated with Acutix soft LLP (formerly Digital Touch IT Solutions) to develop websites for my cricket coaching center. Their team delivered an impressive website at a reasonable cost. Definitely a reliable company for your software needs!`,
    rating: 5,
    tint: 'from-emerald-50/70 to-white border-emerald-200/80',
  },
  {
    name: 'Suriyakumar CR',
    text: `Skilled software professionals, their expertise and dedication made a significant impact on clients' project. They get into the requirements well and delivering high-quality solutions.`,
    rating: 5,
    tint: 'from-cyan-50/70 to-white border-cyan-200/80',
  },
  {
    name: 'Nithisha J',
    text: `I collaborated with experts from Acutix soft LLP (formerly Digital Touch IT Solutions) to conduct a knowledge-sharing session on IoT and Blockchain. They delivered an insightful and highly valuable session.`,
    rating: 5,
    tint: 'from-purple-50/70 to-white border-purple-200/80',
  },
];

/** Displays the 5 verified testimonials from AboutSection.tsx with original wording and attribution. */
export default function VerifiedTestimonials() {
  return (
    <section
      id="testimonials"
      className="py-24 bg-gradient-to-b from-white via-sky-50/30 to-white border-t border-slate-200/70 relative overflow-hidden"
    >
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-amber-50 text-amber-800 border border-amber-200">
            Client &amp; Partner Feedback
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#06132B] tracking-tight font-sans">
            Client Testimonials
          </h2>
          <p className="text-slate-600 text-lg">
            Verified feedback from clients, collaborators, and academic event partners who have worked with Acutix Soft LLP.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {verifiedTestimonials.map((item) => (
            <div
              key={item.name}
              className={`rounded-2xl bg-gradient-to-b border p-7 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between ${item.tint}`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <FaQuoteLeft className="text-slate-300 w-5 h-5" />
                  <div className="flex items-center gap-1 text-amber-500" aria-label={`${item.rating} out of 5 stars`}>
                    {[...Array(item.rating)].map((_, idx) => (
                      <FaStar key={idx} className="w-3.5 h-3.5" />
                    ))}
                  </div>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed mb-6">
                  &ldquo;{item.text}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200/70 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#06132B] text-white flex items-center justify-center text-xs font-bold shrink-0">
                  {item.name
                    .split(' ')
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join('')}
                </div>
                <span className="text-sm font-bold text-[#06132B]">{item.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
