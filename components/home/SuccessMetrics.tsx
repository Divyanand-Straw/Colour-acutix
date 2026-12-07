'use client';

import React, { useState, useEffect, useRef } from 'react';
import { ShieldCheck, BarChart3, Rocket, Activity } from 'lucide-react';

interface CounterProps {
  end: number;
  suffix?: string;
  decimals?: number;
  duration?: number;
}

function CountUp({ end, suffix = '', decimals = 0, duration = 2000 }: CounterProps) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let startTime: number | null = null;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const currentCount = progress * end;
      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animate);
  }, [hasStarted, end, duration]);

  return (
    <span ref={elementRef} className="font-mono">
      {count.toFixed(decimals)}
      {suffix}
    </span>
  );
}

const metrics = [
  {
    icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
    heading: <CountUp end={99.99} decimals={2} suffix="%" />,
    label: 'Uptime Service Level Agreement',
    desc: 'Our enterprise cloud services guarantee high redundancy cluster architectures, backing operations continuously.',
    cardStyle: 'bg-gradient-to-br from-emerald-50/90 to-white border-emerald-200/80 hover:border-emerald-300 hover:shadow-emerald-500/10',
    iconBox: 'bg-emerald-100/80 border-emerald-200',
    numberColor: 'text-emerald-700',
  },
  {
    icon: <Rocket className="w-6 h-6 text-sky-600" />,
    heading: <CountUp end={150} suffix="+" />,
    label: 'Successful Digital Deployments',
    desc: 'We have architected custom cloud instances and web environments for leading organizations across Asia.',
    cardStyle: 'bg-gradient-to-br from-sky-50/90 to-white border-sky-200/80 hover:border-sky-300 hover:shadow-sky-500/10',
    iconBox: 'bg-sky-100/80 border-sky-200',
    numberColor: 'text-sky-700',
  },
  {
    icon: <BarChart3 className="w-6 h-6 text-amber-600" />,
    heading: <CountUp end={40} suffix="%" />,
    label: 'Average Operational Efficiency Gain',
    desc: 'Clients utilizing FertiCare, GymPad, and our customized AI automation integrations report massive workflow boosts.',
    cardStyle: 'bg-gradient-to-br from-amber-50/90 to-white border-amber-200/80 hover:border-amber-300 hover:shadow-amber-500/10',
    iconBox: 'bg-amber-100/80 border-amber-200',
    numberColor: 'text-amber-700',
  },
  {
    icon: <Activity className="w-6 h-6 text-rose-600" />,
    heading: <CountUp end={15} suffix="M+" />,
    label: 'Daily API Transactions Processed',
    desc: 'Secure systems routing heavy clinical diagnostic datasets, CRM logs, and digital payment webhooks.',
    cardStyle: 'bg-gradient-to-br from-rose-50/90 to-white border-rose-200/80 hover:border-rose-300 hover:shadow-rose-500/10',
    iconBox: 'bg-rose-100/80 border-rose-200',
    numberColor: 'text-rose-700',
  }
];

export default function SuccessMetrics() {
  return (
    <section className="py-24 bg-gradient-to-r from-cyan-50/55 via-white to-amber-50/55 relative overflow-hidden border-y border-slate-200/60">
      {/* Decorative Blob */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 rounded-full bg-[#5EC6D9]/15 blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 rounded-full bg-[#FFD98A]/20 blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        
        {/* Title */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-3">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-emerald-50 text-emerald-700 border border-emerald-200">
            Performance Metrics
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight font-sans">
            Measurable Impact for Enterprise Clients
          </h2>
          <p className="text-slate-600 text-lg">
            We deliver state-of-the-art technological infrastructures that scale seamlessly under heavy production operations.
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {metrics.map((metric, idx) => (
            <div 
              key={idx}
              className={`backdrop-blur border rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between hover:scale-[1.02] ${metric.cardStyle}`}
            >
              <div className="space-y-4">
                <div className={`p-3 w-fit rounded-xl border ${metric.iconBox}`}>
                  {metric.icon}
                </div>
                <div>
                  <h3 className={`text-3xl font-extrabold font-sans tracking-tight ${metric.numberColor}`}>
                    {metric.heading}
                  </h3>
                  <span className="text-sm font-bold text-slate-800 block mt-1 leading-snug">
                    {metric.label}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  {metric.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
