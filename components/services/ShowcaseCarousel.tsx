'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const projects = [
  { id: 1, title: 'Hospital Management Dashboard', image: '/images/services/healthcare.png', category: 'Healthcare' },
  { id: 2, title: 'Corporate Website Redesign', image: '/images/services/website_development.png', category: 'Web Development' },
  { id: 3, title: 'E-commerce Mobile App', image: '/images/services/mobile_development.png', category: 'Mobile App' },
  { id: 4, title: 'Cloud Data Platform', image: '/images/services/cloud_solutions.png', category: 'Cloud Infrastructure' },
  { id: 5, title: 'Business Analytics Dashboard', image: '/images/services/data_analytics.png', category: 'Data & AI' },
];

export default function ShowcaseCarousel() {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => (i + 1) % projects.length);
  const prev = () => setIndex((i) => (i - 1 + projects.length) % projects.length);

  useEffect(() => {
    const timer = setInterval(() => {
      next();
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-white relative border-t border-slate-200/80 z-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 uppercase tracking-tight">Project Showcase</h2>
            <p className="text-slate-500 font-medium max-w-xl">A glimpse into the digital solutions we&apos;ve crafted for our enterprise clients.</p>
          </div>
          <div className="flex gap-4 mt-6 md:mt-0">
            <button onClick={prev} className="w-12 h-12 rounded-full border border-slate-300 bg-white flex items-center justify-center text-slate-700 hover:bg-blue-600 hover:border-blue-600 hover:text-white transition-all cursor-pointer shadow-3xs focus:outline-none focus:ring-2 focus:ring-blue-500">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={next} className="w-12 h-12 rounded-full border border-slate-300 bg-white flex items-center justify-center text-slate-700 hover:bg-blue-600 hover:border-blue-600 hover:text-white transition-all cursor-pointer shadow-3xs focus:outline-none focus:ring-2 focus:ring-blue-500">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-3xl aspect-[4/3] md:aspect-[21/9] bg-slate-100 border border-slate-200 shadow-lg group">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 flex items-center justify-center bg-slate-50"
            >
              <Image
                src={projects[index].image}
                alt={projects[index].title}
                fill
                sizes="(max-width: 768px) 100vw, 1200px"
                className="object-cover"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent z-10"></div>
              
              <div className="absolute bottom-0 left-0 p-8 md:p-12 z-20 w-full flex flex-col md:flex-row md:items-end justify-between">
                <div>
                  <span className="inline-block px-3 py-1.5 bg-blue-500/20 text-blue-200 text-[10px] font-bold tracking-widest uppercase rounded-full mb-4 border border-blue-500/30 backdrop-blur-xs">
                    {projects[index].category}
                  </span>
                  <h3 className="text-2xl md:text-4xl font-extrabold text-white mb-2 uppercase tracking-tight">{projects[index].title}</h3>
                </div>
                <Link
                  href={`/contact?subject=${encodeURIComponent(projects[index].title)}`}
                  className="mt-6 md:mt-0 px-6 py-3 bg-white text-slate-900 hover:bg-slate-100 font-bold rounded-xl transition-all shadow-md w-fit cursor-pointer"
                >
                  Request Details
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
          
          {/* Progress Indicators */}
          <div className="absolute bottom-6 right-12 z-30 flex gap-2 hidden md:flex">
            {projects.map((_, idx) => (
              <button 
                key={idx}
                onClick={() => setIndex(idx)}
                className={`w-12 h-1 rounded-full transition-all duration-300 cursor-pointer ${idx === index ? 'bg-blue-600' : 'bg-slate-300/60 hover:bg-slate-400'}`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
