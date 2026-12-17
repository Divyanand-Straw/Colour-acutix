'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Calendar, MessageSquare, Sparkles, Database, Shield } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section className="py-24 bg-gradient-to-b from-sky-50/40 via-white to-slate-50 relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* Banner box */}
        <div className="relative rounded-3xl bg-black border border-white/10 p-10 md:p-20 text-center text-white shadow-2xl shadow-black/25 overflow-hidden">
          
          {/* Decorative Grid Pattern Overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.2)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none z-0" />
          
          {/* Animated Background Blobs */}
          <motion.div 
            animate={{ 
              x: [0, 40, 0],
              y: [0, -30, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#5EC6D9]/15 blur-[90px] pointer-events-none z-0" 
          />
          <motion.div 
            animate={{ 
              x: [0, -30, 0],
              y: [0, 40, 0],
              scale: [1, 1.05, 1]
            }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#FFD98A]/15 blur-[90px] pointer-events-none z-0" 
          />

          {/* Floating Illustrations (Left Side) */}
          <motion.div
            animate={{ 
              y: [0, -12, 0],
              rotate: [0, 5, 0]
            }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute left-10 top-1/4 hidden xl:flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 p-3 rounded-2xl z-10"
          >
            <Database className="w-5 h-5 text-blue-200" />
            <span className="text-[10px] font-mono font-semibold text-blue-100">Scale database...</span>
          </motion.div>

          {/* Floating Illustrations (Right Side) */}
          <motion.div
            animate={{ 
              y: [0, 12, 0],
              rotate: [0, -5, 0]
            }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="absolute right-10 bottom-1/4 hidden xl:flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 p-3 rounded-2xl z-10"
          >
            <Shield className="w-5 h-5 text-emerald-300" />
            <span className="text-[10px] font-mono font-semibold text-emerald-100">Security-First</span>
          </motion.div>

          {/* Content */}
          <div className="relative z-10 max-w-3xl mx-auto space-y-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur border border-white/20 text-xs font-semibold tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-[#5EC6D9]" />
              <span>Available for New Projects</span>
            </div>

            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-[1.15] font-sans">
              Ready to Build Your Next Digital Solution?
            </h2>

            <p className="text-base md:text-lg text-neutral-300 max-w-2xl mx-auto leading-relaxed">
              Partner with Acutix Soft LLP to develop secure, scalable, and innovative software products that accelerate growth and workflow efficiency.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link 
                href="/contact?subject=Schedule%20a%20Demo" 
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white hover:bg-neutral-100 text-black font-bold transition-all duration-300 shadow-lg shadow-black/25 flex items-center justify-center gap-2 group cursor-pointer"
              >
                <Calendar className="w-5 h-5 text-black group-hover:scale-110 transition-transform" />
                Book a Demo
              </Link>
              
              <Link 
                href="/contact" 
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-transparent hover:bg-white/10 text-white border border-white/30 hover:border-white font-bold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageSquare className="w-5 h-5 text-neutral-200" />
                Contact Our Experts
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
