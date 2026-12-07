'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { 
  ShieldCheck, 
  Lock, 
  Cloud, 
  Sparkles, 
  ArrowRight, 
  TrendingUp, 
  Users, 
  Activity, 
  Smartphone, 
  MessageSquare, 
  Server,
  Plus
} from 'lucide-react';

export default function HeroSection() {
  const [activeTab, setActiveTab] = useState<'analytics' | 'hospital' | 'gympad'>('analytics');
  const [aiText, setAiText] = useState('Generating enterprise performance reports...');
  
  // Simulate AI Typing / Response updates
  useEffect(() => {
    const messages = [
      'Generating enterprise performance reports...',
      'Optimizing GymPad member retention models...',
      'Analyzing Hospital OPD scheduling efficiency...',
      'Securing HIPAA-compliant cloud database...',
      'AI Assistant: All services operational.'
    ];
    let i = 0;
    const interval = setInterval(() => {
      i = (i + 1) % messages.length;
      setAiText(messages[i]);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-sky-50/80 via-white to-amber-50/60 pt-32 pb-24 md:pt-40 md:pb-32">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:32px_32px] opacity-45 pointer-events-none" />
      <div className="absolute top-1/4 left-0 -translate-x-1/2 w-[40rem] h-[40rem] rounded-full bg-[#5EC6D9]/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 translate-x-1/4 w-[40rem] h-[40rem] rounded-full bg-[#FFD98A]/25 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Side: Headline, description, CTA, trust badges */}
          <div className="lg:col-span-6 flex flex-col space-y-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-950 border border-neutral-800 text-xs font-semibold text-neutral-100 tracking-wide w-fit shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#5EC6D9]" />
              <span>SaaS &amp; Enterprise Product Suite</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-950 leading-[1.15] font-sans">
              We Architect{' '}
              <span className="font-extrabold text-[#0E7490]">
                Scalable SaaS Platforms
              </span>{' '}
              — Engineered for{' '}
              <span className="underline decoration-[#E6A93B] decoration-4 underline-offset-8">
                Enterprise Ambition.
              </span>
            </h1>

            <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-xl font-medium">
              Acutix designs and builds software that businesses run on — from concept to scale, not just software that works.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/products" className="group px-8 py-4 rounded-xl bg-gradient-to-r from-[#0E7490] to-[#0284C7] text-white font-semibold hover:from-[#0C5F76] hover:to-[#0369A1] shadow-lg shadow-cyan-600/25 hover:shadow-cyan-700/35 transition-all duration-300 flex items-center justify-center gap-2">
                Explore Products
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-300" />
              </Link>
              <Link href="/contact" className="px-8 py-4 rounded-xl bg-amber-50 text-amber-950 font-semibold border border-amber-200 hover:border-amber-300 hover:bg-amber-100/80 transition-all duration-300 shadow-sm flex items-center justify-center">
                Contact Us
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="pt-6 border-t border-slate-200/70">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0E7490] mb-4">Enterprise Trust Standards</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
                {[
                  { icon: <ShieldCheck className="w-5 h-5 text-emerald-600" />, label: 'Enterprise Ready', cardStyle: 'bg-emerald-50/80 border-emerald-200/80 hover:border-emerald-300' },
                  { icon: <Lock className="w-5 h-5 text-cyan-700" />, label: 'Secure by Design', cardStyle: 'bg-cyan-50/80 border-cyan-200/80 hover:border-cyan-300' },
                  { icon: <Cloud className="w-5 h-5 text-sky-600" />, label: 'Cloud Native', cardStyle: 'bg-sky-50/80 border-sky-200/80 hover:border-sky-300' },
                  { icon: <Sparkles className="w-5 h-5 text-amber-600" />, label: 'AI Powered', cardStyle: 'bg-amber-50/80 border-amber-200/80 hover:border-amber-300' }
                ].map((badge, idx) => (
                  <div key={idx} className={`flex items-center gap-2.5 p-2.5 border rounded-xl hover:shadow-md transition-all duration-300 ${badge.cardStyle}`}>
                    <div className="p-1.5 rounded-lg bg-white shadow-xs">{badge.icon}</div>
                    <span className="text-xs font-semibold text-slate-800 leading-tight">{badge.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Animated/Interactive Dashboard */}
          <div className="lg:col-span-6 relative flex items-center justify-center min-h-[480px] lg:min-h-[580px]">
            
            {/* Dashboard Outer Container */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="w-full max-w-[540px] bg-slate-900 rounded-2xl shadow-2xl border border-slate-800 overflow-hidden relative"
            >
              {/* Header bar */}
              <div className="h-12 bg-slate-950 border-b border-slate-800 flex items-center justify-between px-6">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                </div>
                <div className="flex gap-4">
                  <button 
                    onClick={() => setActiveTab('analytics')}
                    className={`text-xs font-medium px-2.5 py-1 rounded-md transition-all ${activeTab === 'analytics' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
                  >
                    Analytics
                  </button>
                  <button 
                    onClick={() => setActiveTab('hospital')}
                    className={`text-xs font-medium px-2.5 py-1 rounded-md transition-all ${activeTab === 'hospital' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
                  >
                    HMS
                  </button>
                  <button 
                    onClick={() => setActiveTab('gympad')}
                    className={`text-xs font-medium px-2.5 py-1 rounded-md transition-all ${activeTab === 'gympad' ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}
                  >
                    GymPad
                  </button>
                </div>
              </div>

              {/* Main dashboard content area */}
              <div className="p-6 h-[290px] relative overflow-hidden bg-slate-900/90 text-slate-100 flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  {activeTab === 'analytics' && (
                    <motion.div
                      key="analytics"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-4"
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <h4 className="text-sm font-semibold text-slate-400">Enterprise Operations Overview</h4>
                          <h3 className="text-xl font-bold">Workspace Health Index</h3>
                        </div>
                        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 text-xs font-semibold border border-emerald-500/20">
                          <TrendingUp className="w-3.5 h-3.5" />
                          +18.4%
                        </div>
                      </div>

                      {/* Chart preview */}
                      <div className="h-28 w-full flex items-end justify-between pt-4 gap-2">
                        {[45, 60, 52, 78, 68, 90, 84, 110, 95, 120, 115, 135].map((val, idx) => (
                          <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                            <motion.div 
                              initial={{ height: 0 }}
                              animate={{ height: `${(val / 150) * 100}%` }}
                              transition={{ duration: 1, delay: idx * 0.05 }}
                              className="w-full rounded-t-sm bg-gradient-to-t from-blue-600 to-indigo-500"
                            />
                            <span className="text-[9px] text-slate-500 font-mono">M{idx+1}</span>
                          </div>
                        ))}
                      </div>

                      {/* Grid cards */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                          <span className="text-[10px] text-slate-500 block">Total Active Users</span>
                          <span className="text-sm font-bold">14,284 Clients</span>
                        </div>
                        <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                          <span className="text-[10px] text-slate-500 block">API Response Time</span>
                          <span className="text-sm font-bold text-emerald-400">84ms Avg</span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'hospital' && (
                    <motion.div
                      key="hospital"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-4"
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <h4 className="text-sm font-semibold text-rose-400 flex items-center gap-1.5">
                            <Activity className="w-3.5 h-3.5" /> Clinic Management System
                          </h4>
                          <h3 className="text-xl font-bold">Live Outpatient Queue</h3>
                        </div>
                        <span className="px-2.5 py-1 rounded bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-semibold">
                          Hospital Ready
                        </span>
                      </div>

                      <div className="space-y-2">
                        {[
                          { time: '10:15 AM', patient: 'Ananya Sharma', dept: 'Gynecology / Fertility', status: 'In Session', badgeColor: 'bg-emerald-500' },
                          { time: '10:30 AM', patient: 'Rahul Verma', dept: 'Laboratory / Semi-DFI', status: 'Waiting', badgeColor: 'bg-blue-500' },
                          { time: '10:45 AM', patient: 'Priya Nair', dept: 'IVF Consultation', status: 'Scheduled', badgeColor: 'bg-amber-500' }
                        ].map((item, idx) => (
                          <div key={idx} className="flex items-center justify-between p-2 bg-slate-950/80 rounded-lg border border-slate-800 text-xs">
                            <div className="flex items-center gap-3">
                              <span className="text-slate-500 font-mono">{item.time}</span>
                              <span className="font-semibold">{item.patient}</span>
                              <span className="text-[10px] text-slate-400 bg-slate-900 px-1.5 py-0.5 rounded">{item.dept}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <span className={`w-1.5 h-1.5 rounded-full ${item.badgeColor}`} />
                              <span className="text-[10px] font-medium text-slate-300">{item.status}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'gympad' && (
                    <motion.div
                      key="gympad"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-4"
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <h4 className="text-sm font-semibold text-sky-400 flex items-center gap-1.5">
                            <Users className="w-3.5 h-3.5" /> GymPad Software
                          </h4>
                          <h3 className="text-xl font-bold">Trainer & Slot Attendance</h3>
                        </div>
                        <span className="px-2.5 py-1 rounded bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-semibold">
                          1.2k Active Subs
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-3">
                        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
                          <span className="text-[10px] text-slate-400 block mb-1">Morning Peak</span>
                          <span className="text-lg font-bold text-sky-400">84%</span>
                        </div>
                        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
                          <span className="text-[10px] text-slate-400 block mb-1">Booked Slots</span>
                          <span className="text-lg font-bold">124</span>
                        </div>
                        <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-center">
                          <span className="text-[10px] text-slate-400 block mb-1">Trainers Active</span>
                          <span className="text-lg font-bold text-emerald-400">12 / 12</span>
                        </div>
                      </div>

                      <div className="p-2.5 bg-slate-950/60 border border-slate-800 rounded-lg flex items-center justify-between text-xs">
                        <span className="text-slate-400">Next Scheduled Session:</span>
                        <span className="font-semibold text-slate-200">HIIT Group - 11:30 AM (Coach Vignesh)</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* AI Text output line */}
                <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center gap-2 text-xs">
                  <div className="w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
                  <span className="text-indigo-400 font-semibold font-mono">ACUTIX AI ENGINE:</span>
                  <span className="text-slate-350 truncate">{aiText}</span>
                </div>
              </div>
            </motion.div>

            {/* Sub-widget 1: Floating Mobile App Preview */}
            <motion.div
              animate={{ 
                y: [0, -12, 0],
                rotate: [0, 1.5, 0]
              }}
              transition={{ 
                duration: 5, 
                repeat: Infinity,
                ease: 'easeInOut' 
              }}
              className="absolute -bottom-8 -left-12 hidden md:block w-[150px] bg-slate-900 rounded-2xl shadow-xl border border-slate-800 p-2.5 overflow-hidden z-20 hover:scale-105 transition-all"
            >
              <div className="h-44 w-full bg-slate-950 rounded-xl border border-slate-800 overflow-hidden flex flex-col justify-between p-2">
                <div className="flex justify-between items-center text-[9px] text-slate-500">
                  <span className="font-semibold">App Preview</span>
                  <Smartphone className="w-3 h-3" />
                </div>
                <div className="space-y-1.5 my-2">
                  <div className="h-1.5 w-12 bg-blue-500 rounded" />
                  <div className="h-6 w-full bg-slate-900 rounded border border-slate-800 flex items-center justify-between px-1.5 text-[8px]">
                    <span>Patient Booking</span>
                    <Plus className="w-2.5 h-2.5 text-blue-400" />
                  </div>
                  <div className="h-6 w-full bg-slate-900 rounded border border-slate-800 flex items-center justify-between px-1.5 text-[8px]">
                    <span>GymPad Qr Checkin</span>
                    <Activity className="w-2.5 h-2.5 text-sky-400" />
                  </div>
                </div>
                <div className="h-4 w-full bg-blue-600 rounded-lg flex items-center justify-center text-[8px] text-white font-bold font-mono">
                  LAUNCHED
                </div>
              </div>
            </motion.div>

            {/* Sub-widget 2: Floating AI Assistant bubble */}
            <motion.div
              animate={{ 
                y: [0, 12, 0],
                x: [0, 6, 0]
              }}
              transition={{ 
                duration: 6, 
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 1 
              }}
              className="absolute -top-12 -right-8 hidden md:flex items-center gap-3 bg-white p-3.5 rounded-2xl shadow-xl border border-slate-100 z-20 max-w-[210px] hover:scale-105 transition-all"
            >
              <div className="p-2 bg-indigo-50 rounded-xl">
                <MessageSquare className="w-4 h-4 text-indigo-600 animate-bounce" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">AI Assistant</span>
                <p className="text-xs font-semibold text-slate-800 leading-tight">Optimizing workflow pipelines by 38%...</p>
              </div>
            </motion.div>

            {/* Sub-widget 3: Floating Cloud Monitor widget */}
            <motion.div
              animate={{ 
                y: [0, -10, 0],
                x: [0, -4, 0]
              }}
              transition={{ 
                duration: 5.5, 
                repeat: Infinity,
                ease: 'easeInOut',
                delay: 2
              }}
              className="absolute bottom-12 -right-16 hidden md:flex items-center gap-3.5 bg-slate-900/90 backdrop-blur border border-slate-800 p-3 rounded-2xl shadow-xl z-20 max-w-[190px] hover:scale-105 transition-all"
            >
              <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400">
                <Server className="w-4.5 h-4.5 animate-pulse" />
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-[9px] text-slate-500 font-bold tracking-wider block">CLOUD SYSTEM</span>
                <span className="text-xs font-bold text-slate-200 block truncate">AWS cluster-1-prod</span>
                <span className="text-[9px] text-emerald-400 font-semibold flex items-center gap-1 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-ping" />
                  Uptime 99.99%
                </span>
              </div>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}
