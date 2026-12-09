'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Box, ArrowRight, RotateCcw } from 'lucide-react';

/** Lightweight interactive 3D-style box dimension preview for Box Care. */
export default function BoxBuilderPreview() {
  const [length, setLength] = useState(30);
  const [width, setWidth] = useState(22);
  const [height, setHeight] = useState(14);

  const scale = 3.2;
  const pxW = Math.min(Math.max(length * scale, 90), 210);
  const pxD = Math.min(Math.max(width * scale, 70), 170);
  const pxH = Math.min(Math.max(height * scale, 55), 145);

  const resetDimensions = () => {
    setLength(30);
    setWidth(22);
    setHeight(14);
  };

  return (
    <section
      id="box-builder"
      className="py-20 bg-gradient-to-br from-purple-50/60 via-white to-amber-50/40 border-y border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-purple-200/80 shadow-xl shadow-purple-900/5 p-8 md:p-12">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            {/* Controls */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-bold uppercase tracking-wider">
                <Box className="w-3.5 h-3.5" />
                <span>Interactive 3D Box Builder Preview</span>
              </div>

              <h2 className="text-2xl md:text-3xl font-extrabold text-[#06132B] tracking-tight">
                Configure Custom Box Dimensions in 3D
              </h2>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                Enter length, width and height to preview your packaging structure before contacting Box Care to review pricing, sample availability and production requirements.
              </p>

              <div className="space-y-4 pt-2">
                {[
                  { label: 'Length (cm)', value: length, setValue: setLength, min: 15, max: 60 },
                  { label: 'Width (cm)', value: width, setValue: setWidth, min: 15, max: 50 },
                  { label: 'Height (cm)', value: height, setValue: setHeight, min: 10, max: 45 },
                ].map((dim) => (
                  <div key={dim.label} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold text-slate-700">
                      <span>{dim.label}</span>
                      <span className="font-mono text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                        {dim.value} cm
                      </span>
                    </div>
                    <input
                      type="range"
                      min={dim.min}
                      max={dim.max}
                      value={dim.value}
                      onChange={(e) => dim.setValue(Number(e.target.value))}
                      className="w-full accent-purple-700 cursor-pointer"
                      aria-label={dim.label}
                    />
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href={`/contact?subject=${encodeURIComponent(
                    `Box Care Custom Box (${length}x${width}x${height} cm)`
                  )}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-black hover:bg-[#0B1F3A] text-white font-semibold text-sm transition-colors shadow-md"
                >
                  Request Custom Box Quote
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={resetDimensions}
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
              </div>
            </div>

            {/* 3D Isometric Box Preview */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center min-h-[300px] rounded-2xl bg-gradient-to-br from-slate-50 via-purple-50/40 to-amber-50/40 border border-slate-200/80 p-8 relative overflow-hidden">
              <div
                className="relative flex items-center justify-center"
                style={{ perspective: '900px', height: 220 }}
              >
                <div
                  className="relative transition-all duration-300"
                  style={{
                    width: pxW,
                    height: pxH,
                    transformStyle: 'preserve-3d',
                    transform: 'rotateX(-24deg) rotateY(-34deg)',
                  }}
                >
                  {/* Front face */}
                  <div
                    className="absolute inset-0 bg-[#E6C28F] border border-[#C69C63] flex items-center justify-center shadow-inner"
                    style={{ transform: `translateZ(${pxD / 2}px)` }}
                  >
                    <span className="text-[11px] font-mono font-bold text-[#5C3D18] bg-white/60 px-2 py-0.5 rounded">
                      {length} × {height} cm
                    </span>
                  </div>
                  {/* Top lid */}
                  <div
                    className="absolute left-0 right-0 bg-[#F2D5A9] border border-[#C69C63]"
                    style={{
                      height: pxD,
                      top: '50%',
                      marginTop: -pxD / 2,
                      transform: `rotateX(90deg) translateZ(${pxH / 2}px)`,
                    }}
                  />
                  {/* Right side */}
                  <div
                    className="absolute top-0 bottom-0 bg-[#D1A872] border border-[#B0844D] flex items-center justify-center"
                    style={{
                      width: pxD,
                      left: '50%',
                      marginLeft: -pxD / 2,
                      transform: `rotateY(90deg) translateZ(${pxW / 2}px)`,
                    }}
                  >
                    <span className="text-[10px] font-mono font-bold text-[#4A2F0F]">
                      {width} cm
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-xs text-xs font-semibold text-slate-700">
                <span>Configured Dimensions:</span>
                <span className="font-mono font-bold text-purple-700">
                  {length}L × {width}W × {height}H cm
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
