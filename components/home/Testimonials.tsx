'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const testimonials = [
  {
    rating: 5,
    feedback: "MedCare HMS completely transformed our outpatient operations. The couple-based records intake and integrated automated WhatsApp notifications reduced our patient scheduling overhead by over 30%. Highly recommended healthcare tech.",
    clientName: "Dr. Karthik Raja",
    role: "Clinical Director",
    company: "Apex Fertility & Gyn Centre",
    initials: "KR"
  },
  {
    rating: 5,
    feedback: "GymPad resolved our membership tracking nightmare. The goal-aligned subscriptions, trainer slot coordination, and direct trainee chat features operate seamlessly. It has significantly improved member retention.",
    clientName: "Sarah Matthews",
    role: "Operations Manager",
    company: "FlexHouse Gyms & Wellness",
    initials: "SM"
  },
  {
    rating: 5,
    feedback: "Acutix Soft LLP built our cloud database infrastructure on AWS with robust REST API integrations. Their enterprise-grade security protocols, fast sprint releases, and support standards are exemplary.",
    clientName: "Vikram Sen",
    role: "Chief Technology Officer",
    company: "Innova Logix Solutions",
    initials: "VS"
  }
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const resetTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  useEffect(() => {
    resetTimeout();
    timeoutRef.current = setTimeout(() => {
      setIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 6000);

    return () => {
      resetTimeout();
    };
  }, [index]);

  const handlePrev = () => {
    setIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="py-24 bg-gradient-to-b from-white via-cyan-50/25 to-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:20px_20px] opacity-35 pointer-events-none" />
      <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-[#5EC6D9]/15 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-72 h-72 rounded-full bg-[#FFD98A]/20 blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 max-w-5xl relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-amber-50 text-amber-800 border border-amber-200">
            Client Reviews
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight font-sans">
            Trusted by Industry Leaders
          </h2>
        </div>

        {/* Carousel Box */}
        <div className="relative bg-gradient-to-br from-sky-50/80 via-white to-amber-50/60 border border-cyan-200/80 rounded-3xl p-8 md:p-14 shadow-xl shadow-cyan-900/5 overflow-hidden">
          <Quote className="w-16 h-16 text-[#0E7490]/15 absolute top-6 left-6 pointer-events-none" />

          {/* Testimonial Content */}
          <div className="relative min-h-[220px] md:min-h-[180px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* Rating stars */}
                <div className="flex gap-1">
                  {[...Array(testimonials[index].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Feedback */}
                <p className="text-lg md:text-xl text-slate-800 font-medium leading-relaxed italic font-sans">
                  &ldquo;{testimonials[index].feedback}&rdquo;
                </p>

                {/* Author Info */}
                <div className="flex items-center gap-4 pt-4 border-t border-cyan-200/50">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0E7490] to-[#0284C7] text-white font-bold flex items-center justify-center text-sm shadow-md shadow-cyan-600/20">
                    {testimonials[index].initials}
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-slate-900 leading-tight">
                      {testimonials[index].clientName}
                    </h4>
                    <span className="text-xs font-semibold text-slate-600">
                      {testimonials[index].role} —{' '}
                      <span className="inline-block bg-cyan-100/80 text-[#0E7490] font-bold px-2 py-0.5 rounded-full border border-cyan-200/80">
                        {testimonials[index].company}
                      </span>
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slider Controls */}
          <div className="flex justify-between items-center mt-10 pt-6 border-t border-cyan-200/50">
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${index === idx ? 'bg-[#0E7490] w-7' : 'bg-slate-300 w-2.5 hover:bg-slate-400'}`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex gap-3">
              <button
                onClick={handlePrev}
                className="p-2.5 rounded-xl bg-white border border-cyan-200 hover:border-[#0E7490] hover:bg-cyan-50 transition-colors shadow-sm text-[#0E7490] cursor-pointer"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="p-2.5 rounded-xl bg-white border border-cyan-200 hover:border-[#0E7490] hover:bg-cyan-50 transition-colors shadow-sm text-[#0E7490] cursor-pointer"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
