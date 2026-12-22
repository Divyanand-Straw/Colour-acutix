
'use client';
import React from 'react';

export default function FAQSection() {
  const faqs = [
    {
      question: "What healthcare software products does Acutix Soft LLP offer?",
      answer: "Acutix offers specialized healthcare SaaS and mobile platforms including FertiCare for fertility and IVF clinic management, Thai Seyali as a connected patient mobile app for ASCAS Fertility Clinic, AcuLabs for diagnostic laboratory operations, and Acucare for modern clinic workflow and patient administration."
    },
    {
      question: "How does FertiCare support fertility clinics and IVF laboratories?",
      answer: "FertiCare unifies patient registration, IVF, ICSI, IUI, and ovulation induction workflows, inpatient bed tracking, operation theatre coordination, digital embryology and andrology registers, pharmacy billing, and multi-branch reporting in one centralized platform."
    },
    {
      question: "Does Acutix build custom SaaS platforms beyond healthcare?",
      answer: "Yes. Beyond healthcare, Acutix engineers commercial SaaS and enterprise solutions including GymPad for fitness centers and trainer scheduling, Box Care for custom corrugated packaging e-commerce, MotorConsult for motor insurance workflow management, plus bespoke web, mobile, and cloud applications tailored to client operations."
    },
    {
      question: "What software development and digital growth services do you provide?",
      answer: "We deliver Custom Software Development, Website & Next.js Portal Engineering, Flutter & React Native Mobile Apps, AWS & Azure Cloud Infrastructure, AI & Workflow Automation, and Digital Marketing & SEO Solutions to help businesses streamline operations and grow online."
    },
    {
      question: "Can Acutix integrate new software or portals with our existing systems?",
      answer: "Yes. Our engineering and FDE teams specialize in API integrations, structured data migrations, and legacy workflow modernization so your new portals, billing tools, or reporting dashboards connect cleanly with your existing operational systems."
    },
    {
      question: "How do you handle application security, privacy, and post-launch support?",
      answer: "We enforce role-based access controls, encrypted data handling, audit trails, and ongoing technical support packages covering monitoring, updates, and continuous improvements after launch."
    },
    {
      question: "How does Acutix collaborate with universities and engineering colleges?",
      answer: "Through formal Memorandums of Understanding (MoUs) with institutions such as VISTAS – Vels Institute of Science, Technology and Advanced Studies, JIT – Jeppiaar Institute of Technology, SRM Valliammai Engineering College, and S.A. Engineering College, we conduct internships, guest lectures, and Tech Meetups & Events."
    }
  ];

  return (
    <section className="py-20 px-6 max-w-4xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl uppercase text-white">
          Frequently <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD98A] via-[#F7B7A3] to-[#5EC6D9]">Asked Questions</span>
        </h2>
        <p className="mt-4 text-base sm:text-lg text-gray-400 font-medium">
          Everything you need to know about our digital systems and incubator workspace.
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <details 
            key={index} 
            className="group border border-white/5 rounded-2xl bg-[#090b10]/60 p-6 shadow-xl hover:border-cyan-500/20 transition-all duration-300 cursor-pointer [&_summary::-webkit-details-marker]:hidden"
          >
            <summary className="flex items-center justify-between font-bold text-gray-200 text-base sm:text-lg hover:text-cyan-400 transition-colors cursor-pointer">
              {faq.question}
              <span className="transition duration-300 group-open:rotate-180 text-gray-500 group-hover:text-cyan-400">
                {/* A simple arrow icon */}
                <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24">
                  <path d="M6 9l6 6 6-6"></path>
                </svg>
              </span>
            </summary>
            <p className="mt-4 text-gray-400 leading-relaxed text-sm sm:text-base">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}