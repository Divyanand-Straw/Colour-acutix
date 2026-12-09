'use client';

import Image from 'next/image';

export interface DeviceShowcaseProps {
  image: string;
  name: string;
  variant: 'laptop' | 'tablet';
  techStack?: string[];
  className?: string;
  fit?: 'cover' | 'contain';
  wideScreen?: boolean;
}

/** Renders a product screenshot inside a sleek laptop or tablet frame. */
export default function DeviceShowcase({
  image,
  name,
  variant,
  techStack,
  className = '',
  fit = 'cover',
  wideScreen = false,
}: DeviceShowcaseProps) {
  const aspectClass = wideScreen ? 'aspect-[21/10]' : 'aspect-[16/10]';
  const fitClass = fit === 'contain' ? 'object-contain bg-white' : 'object-cover';
  const screenBg = fit === 'contain' ? 'bg-white' : 'bg-slate-950';

  return (
    <div
      className={`rounded-[2.25rem] bg-gradient-to-br from-slate-100 via-white to-sky-50/70 p-5 sm:p-8 border border-slate-200/90 shadow-lg hover:border-cyan-200 hover:shadow-xl transition-all duration-300 ${className}`}
    >
      {variant === 'laptop' ? (
        <div className="mx-auto w-full">
          {/* Laptop Screen Lid */}
          <div className="rounded-t-2xl bg-[#0B1220] pt-3 px-2.5 pb-2.5 sm:pt-3.5 sm:px-3.5 sm:pb-3 border-2 border-slate-700/90 shadow-2xl relative">
            <div className="w-1.5 h-1.5 rounded-full bg-slate-600 mx-auto mb-2" />
            <div className={`relative ${aspectClass} w-full rounded-lg overflow-hidden ${screenBg} border border-white/10`}>
              <Image
                src={image}
                alt={name}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className={`${fitClass} group-hover:scale-[1.02] transition-transform duration-700 ease-out`}
              />
            </div>
          </div>
          {/* Laptop Aluminum Base */}
          <div className="mx-auto w-[106%] -ml-[3%] h-3.5 sm:h-4 rounded-b-xl bg-gradient-to-b from-slate-300 via-slate-200 to-slate-400 border-t border-slate-400/60 shadow-md flex justify-center">
            <div className="w-14 h-1 rounded-b-full bg-slate-500/70" />
          </div>
        </div>
      ) : (
        <div className="mx-auto w-full max-w-[94%]">
          {/* Landscape Tablet Bezel */}
          <div className="rounded-[1.6rem] bg-[#0B1220] p-3 sm:p-4 border-[3px] border-slate-700/90 shadow-2xl relative">
            <div className={`relative ${aspectClass} w-full rounded-[1rem] overflow-hidden ${screenBg} border border-white/10`}>
              <Image
                src={image}
                alt={name}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className={`${fitClass} group-hover:scale-[1.02] transition-transform duration-700 ease-out`}
              />
            </div>
            <div className="w-14 h-1 rounded-full bg-white/30 mx-auto mt-2.5" />
          </div>
        </div>
      )}

      {techStack && techStack.length > 0 && (
        <div className="mt-5 flex flex-wrap justify-center gap-2.5">
          {techStack.map((tech) => (
            <div
              key={tech}
              className="px-3 py-1 bg-white rounded-lg text-[10px] font-bold uppercase tracking-wider text-slate-700 border border-slate-200 shadow-2xs"
            >
              {tech}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
