'use client';

import React from 'react';

const row1 = [
  { name: 'React', type: 'Frontend', color: 'text-sky-600', badgeBg: 'bg-sky-100 text-sky-700', cardBg: 'bg-sky-50/75 border-sky-200/80 hover:border-sky-300' },
  { name: 'Node.js', type: 'Backend', color: 'text-emerald-600', badgeBg: 'bg-emerald-100 text-emerald-700', cardBg: 'bg-emerald-50/75 border-emerald-200/80 hover:border-emerald-300' },
  { name: 'PostgreSQL', type: 'Database', color: 'text-blue-600', badgeBg: 'bg-blue-100 text-blue-700', cardBg: 'bg-blue-50/75 border-blue-200/80 hover:border-blue-300' },
  { name: 'AWS', type: 'Cloud', color: 'text-orange-600', badgeBg: 'bg-orange-100 text-orange-700', cardBg: 'bg-orange-50/75 border-orange-200/80 hover:border-orange-300' },
  { name: 'Python', type: 'Backend', color: 'text-amber-600', badgeBg: 'bg-amber-100 text-amber-800', cardBg: 'bg-amber-50/75 border-amber-200/80 hover:border-amber-300' },
  { name: 'Docker', type: 'DevOps', color: 'text-cyan-600', badgeBg: 'bg-cyan-100 text-cyan-700', cardBg: 'bg-cyan-50/75 border-cyan-200/80 hover:border-cyan-300' },
  { name: 'Angular', type: 'Frontend', color: 'text-rose-600', badgeBg: 'bg-rose-100 text-rose-700', cardBg: 'bg-rose-50/75 border-rose-200/80 hover:border-rose-300' },
  { name: 'Java', type: 'Backend', color: 'text-red-600', badgeBg: 'bg-red-100 text-red-700', cardBg: 'bg-red-50/75 border-red-200/80 hover:border-red-300' }
];

const row2 = [
  { name: '.NET Core', type: 'Backend', color: 'text-purple-600', badgeBg: 'bg-purple-100 text-purple-700', cardBg: 'bg-purple-50/75 border-purple-200/80 hover:border-purple-300' },
  { name: 'MySQL', type: 'Database', color: 'text-blue-600', badgeBg: 'bg-blue-100 text-blue-700', cardBg: 'bg-blue-50/75 border-blue-200/80 hover:border-blue-300' },
  { name: 'MongoDB', type: 'Database', color: 'text-emerald-600', badgeBg: 'bg-emerald-100 text-emerald-700', cardBg: 'bg-emerald-50/75 border-emerald-200/80 hover:border-emerald-300' },
  { name: 'Azure', type: 'Cloud', color: 'text-sky-600', badgeBg: 'bg-sky-100 text-sky-700', cardBg: 'bg-sky-50/75 border-sky-200/80 hover:border-sky-300' },
  { name: 'Kubernetes', type: 'DevOps', color: 'text-indigo-600', badgeBg: 'bg-indigo-100 text-indigo-700', cardBg: 'bg-indigo-50/75 border-indigo-200/80 hover:border-indigo-300' },
  { name: 'Next.js', type: 'Frontend', color: 'text-neutral-900', badgeBg: 'bg-neutral-200 text-neutral-800', cardBg: 'bg-slate-100/80 border-slate-300/80 hover:border-slate-400' },
  { name: 'Flutter', type: 'Mobile', color: 'text-cyan-600', badgeBg: 'bg-cyan-100 text-cyan-700', cardBg: 'bg-cyan-50/75 border-cyan-200/80 hover:border-cyan-300' },
  { name: 'React Native', type: 'Mobile', color: 'text-teal-600', badgeBg: 'bg-teal-100 text-teal-700', cardBg: 'bg-teal-50/75 border-teal-200/80 hover:border-teal-300' }
];

type TechItem = (typeof row1)[number];

function TechCard({ tech }: { tech: TechItem }) {
  return (
    <div
      className={`flex items-center gap-3 px-5 py-3.5 border rounded-2xl hover:shadow-lg transition-all duration-300 cursor-pointer min-w-[180px] ${tech.cardBg}`}
    >
      <div className={`w-9 h-9 rounded-xl bg-white border border-white flex items-center justify-center font-black text-sm ${tech.color} shadow-xs`}>
        {tech.name[0]}
      </div>
      <div>
        <span className="text-sm font-bold text-slate-900 block leading-tight">{tech.name}</span>
        <span className={`inline-block mt-0.5 text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded ${tech.badgeBg}`}>
          {tech.type}
        </span>
      </div>
    </div>
  );
}

export default function TechStack() {
  return (
    <section className="py-20 bg-gradient-to-r from-sky-50/45 via-white to-amber-50/45 border-y border-slate-200/70 overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl mb-12 text-center">
        <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-sky-50 text-sky-700 border border-sky-200 mb-3">
          Enterprise Infrastructure
        </span>
        <h4 className="text-center text-2xl md:text-3xl font-extrabold text-slate-900 font-sans">
          Our Technology Stack
        </h4>
      </div>

      <div className="space-y-6 relative">
        {/* Soft edge faders */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-sky-50/70 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-amber-50/70 to-transparent z-10 pointer-events-none" />

        {/* Row 1 (Scrolling Left) */}
        <div className="flex gap-6 w-full overflow-hidden select-none group">
          <div className="flex shrink-0 justify-around min-w-full gap-6 animate-marquee group-hover:[animation-play-state:paused]">
            {row1.map((tech, idx) => (
              <TechCard key={idx} tech={tech} />
            ))}
          </div>

          <div className="flex shrink-0 justify-around min-w-full gap-6 animate-marquee group-hover:[animation-play-state:paused]">
            {row1.map((tech, idx) => (
              <TechCard key={`dup-${idx}`} tech={tech} />
            ))}
          </div>
        </div>

        {/* Row 2 (Scrolling Right - using marquee2) */}
        <div className="flex gap-6 w-full overflow-hidden select-none group">
          <div className="flex shrink-0 justify-around min-w-full gap-6 animate-marquee2 group-hover:[animation-play-state:paused]">
            {row2.map((tech, idx) => (
              <TechCard key={idx} tech={tech} />
            ))}
          </div>

          <div className="flex shrink-0 justify-around min-w-full gap-6 animate-marquee2 group-hover:[animation-play-state:paused]">
            {row2.map((tech, idx) => (
              <TechCard key={`dup-${idx}`} tech={tech} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
