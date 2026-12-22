'use client';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Lobster } from 'next/font/google';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

const cursiveFont = Lobster({
  subsets: ['latin'],
  weight: '400',
});

const options = [
  { label: 'Build a Website', id: 'website' },
  { label: 'Build Mobile App', id: 'mobile' },
  { label: 'Hospital Software', id: 'healthcare' },
  { label: 'Cloud Infrastructure', id: 'cloud' },
  { label: 'AI Automation', id: 'ai' },
  { label: 'Improve Security', id: 'security' },
  { label: 'Business Dashboard', id: 'analytics' },
  { label: 'API Integration', id: 'api' },
  { label: 'SaaS Platform', id: 'saas' },
  { label: 'Digital Marketing & SEO', id: 'digital-marketing-seo' }
];

export default function HeroSection() {
  const [selectedService, setSelectedService] = useState('');

  const handleSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setSelectedService(val);
    if (val) {
      const el = document.getElementById(`service-${val}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.classList.add('ring-4', 'ring-teal-500', 'ring-opacity-40', 'transition-all', 'duration-500');
        setTimeout(() => {
          el.classList.remove('ring-4', 'ring-teal-500', 'ring-opacity-40');
        }, 1500);
      }
    }
  };

  const scrollToServices = () => {
    const el = document.getElementById('services-bento');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative flex flex-col justify-center overflow-hidden bg-gradient-to-br from-[#FAF7F0] via-[#F5F8FC] to-[#E3EFFA] pt-24 md:pt-28 pb-14">
      {/* Soft pastel corner wave accents matching design */}
      <div className="absolute -bottom-24 -left-20 w-[420px] h-[220px] rounded-[100%] bg-[#C8E6EA]/55 blur-2xl pointer-events-none" />
      <div className="absolute -bottom-28 right-0 w-[520px] h-[260px] rounded-[100%] bg-[#C9DCF2]/65 blur-2xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10 w-full flex-grow flex flex-col justify-center">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">

          {/* Left Side: Copy matching uploaded layout */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-widest text-black">
                Our Services
              </span>
              <span className="h-px w-24 bg-gradient-to-r from-black/40 to-transparent" />
            </div>

            <h1 className={`${cursiveFont.className} text-4xl md:text-5xl lg:text-[3.5rem] text-black tracking-normal leading-[1.15]`}>
              We Build Digital Solutions That Power Modern Businesses
            </h1>

            <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-xl font-normal">
              From scalable enterprise software and AI solutions to cloud infrastructure and stunning mobile apps, we engineer the future of your business.
            </p>

            <div className="flex flex-wrap items-center gap-7 pt-2">
              <Link
                href="/contact?subject=Free%20Consultation"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0B1F3A] hover:bg-[#132E52] text-white font-semibold text-sm shadow-lg shadow-[#0B1F3A]/25 transition-all duration-200"
              >
                Get Free Consultation
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <button
                type="button"
                onClick={scrollToServices}
                className="font-bold text-sm text-[#132238] hover:text-[#0F8B8D] border-b-2 border-[#0F8B8D] pb-1 transition-colors cursor-pointer"
              >
                Explore Services
              </button>
            </div>
          </motion.div>

          {/* Right Side: Uploaded Team Engineering Image */}
          <div className="lg:col-span-6 relative flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="relative w-full max-w-[350px] sm:max-w-[370px] aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl shadow-slate-900/15 border border-slate-200/80 bg-slate-100"
            >
              <Image
                src="/images/services-hero-team.jpg"
                alt="Team collaborating on enterprise digital solutions around a laptop"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 370px"
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>

        {/* Service Finder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 max-w-xl mx-auto bg-white/85 backdrop-blur-sm border border-slate-200/80 p-6 rounded-2xl flex flex-col md:flex-row items-center gap-6 shadow-sm"
        >
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-xl font-bold text-slate-900">Not sure what service you need?</h3>
            <p className="text-slate-500 text-sm">Select your goal and we&apos;ll point you to the right solution.</p>
          </div>
          <div className="w-full md:w-auto relative">
            <select
              className="w-full appearance-none bg-white border border-slate-200 text-slate-800 px-6 py-3 rounded-xl pr-12 focus:outline-none focus:ring-2 focus:ring-[#0F8B8D] cursor-pointer shadow-2xs"
              value={selectedService}
              onChange={handleSelect}
            >
              <option value="" disabled>I want to...</option>
              {options.map(opt => (
                <option key={opt.id} value={opt.id}>{opt.label}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /></svg>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
