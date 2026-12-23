'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';

const industries = [
  { name: 'Healthcare', image: '/images/industries/healthcare.jpg', color: 'group-hover:text-blue-600' },
  { name: 'Education', image: '/images/industries/education.jpg', color: 'group-hover:text-amber-600' },
  { name: 'Finance', image: '/images/industries/finance.jpg', color: 'group-hover:text-emerald-600' },
  { name: 'Retail', image: '/images/industries/retail.jpg', color: 'group-hover:text-rose-600' },
  { name: 'Manufacturing', image: '/images/industries/manufacturing.jpg', color: 'group-hover:text-orange-600' },
  { name: 'Logistics', image: '/images/industries/logistics.jpg', color: 'group-hover:text-sky-600' },
  { name: 'Real Estate', image: '/images/industries/real-estate.jpg', color: 'group-hover:text-purple-600' },
  { name: 'Government', image: '/images/industries/government.jpg', color: 'group-hover:text-slate-700' }
];

export default function IndustryExpertise() {
  return (
    <section className="py-24 bg-white relative overflow-hidden border-t border-slate-200/80 z-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 uppercase tracking-tight">Industry Expertise</h2>
          <p className="text-slate-500 font-medium max-w-xl mx-auto leading-relaxed">We provide specialized digital solutions tailored to the unique challenges of your industry.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {industries.map((ind, i) => (
            <motion.div
              key={ind.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="p-4 md:p-5 bg-slate-50 border border-slate-200/80 rounded-3xl flex flex-col items-center justify-between gap-4 hover:bg-white hover:border-cyan-300 transition-all group cursor-pointer shadow-sm hover:shadow-md"
            >
              <div className="relative w-full h-36 sm:h-40 rounded-2xl overflow-hidden border border-slate-200/70 bg-white">
                <Image
                  src={ind.image}
                  alt={ind.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <h4 className={`text-slate-800 font-bold text-center transition-colors ${ind.color}`}>{ind.name}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
