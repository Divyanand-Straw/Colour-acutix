'use client';

import React from 'react';

export default function TrustedBy() {
  const partners = [
    { name: 'VISTAS – Vels Institute of Science, Technology and Advanced Studies', logo: 'VISTAS' },
    { name: 'JIT – Jeppiaar Institute of Technology', logo: 'JIT' },
    { name: 'SRM Valliammai Engineering College', logo: 'SRM VALLIAMMAI' },
    { name: 'S.A. Engineering College', logo: 'SAEC' },
    { name: 'AcuLabs', logo: 'ACULABS' },
    { name: 'Acucare', logo: 'ACUCARE' },
    { name: 'FertiLife IVF', logo: 'FERTILIFE' },
    { name: 'Apex Fitness', logo: 'APEX' },
  ];

  return (
    <section className="bg-slate-50 py-12 border-y border-slate-100 overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        <h3 className="text-center text-xs font-bold uppercase tracking-widest text-slate-400 mb-8">
          Trusted by Businesses & Institutions
        </h3>
        
        {/* Marquee Wrapper */}
        <div className="relative w-full flex items-center justify-center">
          {/* Faders */}
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none" />

          {/* Marquee Container */}
          <div className="flex gap-16 w-full overflow-hidden select-none group">
            {/* List 1 */}
            <div className="flex shrink-0 justify-around min-w-full gap-16 animate-marquee group-hover:[animation-play-state:paused]">
              {partners.map((partner, index) => (
                <div 
                  key={index} 
                  className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors duration-300 cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 shadow-sm flex items-center justify-center font-bold text-sm text-blue-600">
                    {partner.logo[0]}
                  </div>
                  <span className="font-mono text-sm font-semibold tracking-wider">{partner.name}</span>
                </div>
              ))}
            </div>

            {/* List 2 (Duplicate for continuous looping) */}
            <div className="flex shrink-0 justify-around min-w-full gap-16 animate-marquee group-hover:[animation-play-state:paused]">
              {partners.map((partner, index) => (
                <div 
                  key={`dup-${index}`} 
                  className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors duration-300 cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 shadow-sm flex items-center justify-center font-bold text-sm text-blue-600">
                    {partner.logo[0]}
                  </div>
                  <span className="font-mono text-sm font-semibold tracking-wider">{partner.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
